// Superfocus browser storage.
//
// The app runs as Blood/Wasm (surface.wasm) inside the JS host from pkg/ui/web.
// This file starts the host with a custom open() hook that:
//   1. passes the real date into the app (read_surface_superfocus_today),
//   2. restores the saved state from localStorage
//      (read_surface_superfocus_import),
//   3. writes the state back to localStorage regularly and on page leave
//      (read_surface_superfocus_export).
// Everything stays local in this browser. Nothing is sent to a server.

const STORAGE_KEY = 'superfocus.doc.v1'
const BACKUP_KEY = 'superfocus.doc.v1.corrupt'
const encoder = new TextEncoder()
const decoder = new TextDecoder()

let wasm = null
let handle = 0n
let lastSaved = null
let saveTimer = 0
let clockTimer = 0

function hint(text) {
  const el = document.getElementById('storage-hint')
  if (el) el.textContent = text
}

function alloc(bytes) {
  const ptr = wasm.blood_alloc(Math.max(bytes.length, 1), 16) >>> 0
  if (!ptr) throw Error('Wasm memory allocation failed')
  if (bytes.length) new Uint8Array(wasm.memory.buffer, ptr, bytes.length).set(bytes)
  return ptr
}

function withBytes(bytes, fn) {
  const ptr = alloc(bytes)
  try {
    return fn(ptr, bytes.length)
  } finally {
    wasm.blood_free(ptr, Math.max(bytes.length, 1))
  }
}

function exportDoc() {
  let cap = 65536
  for (let attempt = 0; attempt < 4; attempt++) {
    const allocCap = cap
    const ptr = wasm.blood_alloc(allocCap, 16) >>> 0
    if (!ptr) return null
    try {
      const needed = wasm.read_surface_superfocus_export(handle, ptr, allocCap) >>> 0
      if (!needed) return null
      if (needed <= allocCap) {
        return decoder.decode(new Uint8Array(wasm.memory.buffer, ptr, needed).slice())
      }
      cap = needed
    } finally {
      wasm.blood_free(ptr, allocCap)
    }
  }
  return null
}

function saveNow() {
  if (!wasm || !handle) return
  try {
    const json = exportDoc()
    if (!json || json === lastSaved) return
    localStorage.setItem(STORAGE_KEY, json)
    lastSaved = json
    hint('Your data stays stored locally in this browser.')
  } catch {
    hint('Saving is not available in this browser (for example in private mode). Changes last for this session only.')
  }
}

function loadSaved() {
  let json = null
  try {
    json = localStorage.getItem(STORAGE_KEY)
  } catch {
    return false
  }
  if (!json) return false
  try {
    JSON.parse(json)
  } catch {
    // Keep a corrupt state aside instead of discarding it.
    try {
      localStorage.setItem(BACKUP_KEY, json)
      localStorage.removeItem(STORAGE_KEY)
    } catch {}
    return false
  }
  const ok = withBytes(encoder.encode(json), (ptr, len) =>
    !!wasm.read_surface_superfocus_import(handle, ptr, len))
  if (ok) lastSaved = json
  return ok
}

function setToday(hasSavedDoc) {
  const now = new Date()
  const todayIx = (now.getDay() + 6) % 7 // Monday = 0
  const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - todayIx)
  const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6)
  let packed = 0n
  for (let i = 0; i < 7; i++) {
    const day = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i)
    packed |= BigInt(day.getDate()) << BigInt(i * 5)
  }
  const dateLabel = new Intl.DateTimeFormat('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long',
  }).format(now)
  const monthShort = new Intl.DateTimeFormat('en-GB', { month: 'short' })
  const weekLabel = `${monday.getDate()} ${monthShort.format(monday)} to ${sunday.getDate()} ${monthShort.format(sunday)}`
  const nowMin = now.getHours() * 60 + now.getMinutes()
  if (typeof wasm.read_surface_superfocus_calendar === 'function') {
    wasm.read_surface_superfocus_calendar(
      handle, BigInt(now.getFullYear()), BigInt(now.getMonth() + 1), BigInt(now.getDate()))
  }
  withBytes(encoder.encode(dateLabel), (datePtr, dateLen) =>
    withBytes(encoder.encode(weekLabel), (weekPtr, weekLen) =>
      wasm.read_surface_superfocus_today(
        handle, BigInt(todayIx), BigInt(nowMin), packed,
        hasSavedDoc ? 0 : 1, datePtr, dateLen, weekPtr, weekLen,
      )))
}

function setClock() {
  if (!wasm || !handle) return
  if (typeof wasm.read_surface_superfocus_time !== 'function') return
  const now = new Date()
  wasm.read_surface_superfocus_time(handle, BigInt(now.getHours()), BigInt(now.getMinutes()))
}

function openWithStorage(exports, width, height, reducedFlag) {
  wasm = exports
  handle = exports.open_surface(width, height, reducedFlag)
  if (!handle) return handle
  let hasSavedDoc = false
  try {
    hasSavedDoc = !!localStorage.getItem(STORAGE_KEY)
  } catch {}
  try {
    setToday(hasSavedDoc)
    if (hasSavedDoc) loadSaved()
  } catch (err) {
    console.warn('Superfocus: saved state could not be loaded', err)
  }
  setClock()
  clockTimer = setInterval(setClock, 60000)
  // Save regularly (timer seconds included) and when leaving the page.
  saveTimer = setInterval(saveNow, 2000)
  addEventListener('beforeunload', saveNow)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') saveNow()
  })
  return handle
}

const resetButton = document.getElementById('storage-reset')
if (resetButton) {
  resetButton.addEventListener('click', () => {
    if (!confirm('Delete the saved Superfocus data in this browser and restart with the sample data?')) return
    clearInterval(saveTimer)
    clearInterval(clockTimer)
    lastSaved = null
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {}
    location.reload()
  })
}

// host.js starts itself as soon as it sees a #surface element.
// Remove the id briefly, then start with our own open() hook.
const surface = document.getElementById('surface')
surface.removeAttribute('id')
const { start } = await import('./host.js')
surface.id = 'surface'
start({ open: openWithStorage }).catch(err => {
  const errorEl = document.getElementById('error')
  if (errorEl) {
    errorEl.hidden = false
    errorEl.textContent = err?.message ?? String(err)
  }
})
