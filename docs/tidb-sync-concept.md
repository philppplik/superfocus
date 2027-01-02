# TiDB sync concept

Prepared 2027-01-02. Status: concept only, nothing built, no
accounts created. Philipp decides before any build.

## Why TiDB Cloud Starter

- MySQL-compatible, 5 GiB row storage plus 5 GiB columnar per
  instance, up to 5 instances, 50 million request units per
  instance per month, no card for the free allowance, scales to
  zero, no inactivity pause found in the terms checked.
- One instance can later hold several of Philipp's projects in
  separate databases or tables, each with its own API token scope.
- Catch: usage beyond the free allowance is billed pay-as-you-go.
  Before going live, set a spending limit and usage alerts in the
  TiDB console, and keep the API rate-limited so a bug or abuse
  cannot burn request units. Without a card on file, overage
  cannot be charged; verify this in the console at setup time.
- TiDB is only the database. The browser must never see database
  credentials, so a small API layer sits in front of it.

## Architecture

```
Superfocus web app (GitHub Pages, Wasm)
  |  HTTPS, JSON, bearer token derived from the sync code
  v
Cloudflare Worker "superfocus-sync" (free plan)
  |  @tidbcloud/serverless driver over HTTP
  |  DATABASE_URL as a Worker secret, never in code or git
  v
TiDB Cloud Starter instance, database "superfocus"
  table sync_docs(user_id, version, updated_at, ciphertext)
```

- The Worker is the API layer: about 150 lines, three endpoints,
  token check, one SQL statement per request. Cloudflare's free
  plan covers 100,000 requests per day account-wide.
- TiDB's serverless driver speaks HTTP, which is what Workers
  need, since Workers cannot open raw TCP connections. TiDB
  documents this exact pairing.
- Alternative API hosts if Cloudflare is unwanted: Vercel
  Functions or Deno Deploy, same driver, same code shape.
- Local-first stays the default. Sync is opt-in in Settings.
  Without a sync code the app behaves exactly as today.

## Data model

One row per user, the whole Superfocus document, encrypted on
the client:

```sql
CREATE TABLE sync_docs (
  user_id     CHAR(64) PRIMARY KEY,   -- SHA-256 of the sync code
  version     BIGINT NOT NULL,        -- client counter, starts 1
  updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
              ON UPDATE CURRENT_TIMESTAMP,
  ciphertext  MEDIUMTEXT NOT NULL     -- base64 AES-GCM payload
);
```

- The server never sees tasks, goals or names. It stores an
  opaque blob, a version and a timestamp.
- A document is a few KB. Even 10,000 users stay far below the
  5 GiB free storage, and each sync is one small query, so the
  50 million request units are effectively unreachable for this
  app. The real ceiling is the Worker's 100,000 requests per day.

## Sync code instead of accounts

- On enabling sync, the app generates a random sync code
  (for example 24 characters from a readable alphabet) and shows
  it once with a copy button and a plain warning: whoever has
  the code has the data, losing it loses sync access, local data
  stays.
- Key derivation in the browser via WebCrypto: PBKDF2 with a
  fixed app salt derives two values from the code, the user_id
  hash sent to the server and the AES-GCM key that never leaves
  the device.
- Second device: enter the code in Settings, the app pulls,
  decrypts and continues. No email, no password reset, no
  account database to breach.
- Optional later: email login as a convenience layer that stores
  the sync code encrypted under a password. Not in version 1.

## API

All endpoints require `Authorization: Bearer <user_id>` where
user_id is the hash above. The Worker validates the format,
rate-limits per user_id and per IP, and caps payload size
(for example 512 KB) before touching the database.

- `POST /sync/register` creates the row with version 1 if the
  user_id is new. Idempotent: returns the existing version if
  the row already exists.
- `GET /sync/pull` returns `{version, updated_at, ciphertext}`
  or 404 for an unknown user_id.
- `POST /sync/push` with `{base_version, ciphertext}` updates
  only if `base_version` matches the stored version, then
  increments it. On mismatch it returns 409 with the current
  version, and the client pulls first.

## Conflict handling

- Version counter plus last-write-wins, with a visible notice.
  If a push is rejected, the client pulls the newer document,
  keeps a local backup of the overwritten state under a
  timestamped localStorage key, and tells the user in plain
  words which copy won.
- No CRDT, no field-level merge in version 1. The document is
  small and single-user; two devices editing in the same minute
  is the only real conflict, and the backup makes it recoverable.
- Sync triggers: on app start (pull), after changes with a
  debounce of a few seconds (push), and on visibility change.
  Offline edits queue locally and push on reconnect.

## Client changes needed

- `web/storage.js` gains a sync module beside the localStorage
  bridge: derive keys, encrypt and decrypt, pull and push,
  status line in Settings (off, synced at HH:MM, offline,
  conflict resolved).
- Settings sheet gains a Sync section: enable, show code,
  enter code, disable (keeps local data, optionally deletes the
  server row).
- Native app later: same endpoints from Blood once an HTTP
  client story exists; until then sync is web-only and the docs
  say so.
- Privacy page gains a sync section before launch: what is
  stored (encrypted blob, hash, timestamp), where (TiDB region
  chosen at setup, prefer EU), retention, deletion path.

## Setup steps when Philipp gives the go

1. Philipp creates the TiDB Cloud account and a Starter
   instance in an EU region, creates database `superfocus`,
   runs the table SQL, copies the connection URL.
2. Philipp creates the Cloudflare account if none exists.
3. Fin writes the Worker, Philipp pastes the connection URL as
   a Worker secret himself, so the credential never passes
   through chat or git.
4. Spending limit and usage alerts on in TiDB, rate limits on
   in the Worker, then a test with two browser profiles:
   enable, edit, pull on the second, conflict on purpose,
   offline queue, wrong code, oversized payload.
5. Privacy page update, then ship behind the Settings toggle.

## Risks and open questions

- Free terms can change. TiDB halved nothing so far, but Oracle
  cut its free tier in 2026, so the concept keeps the API layer
  portable: swapping TiDB for Neon or D1 later means changing
  one driver and one secret, not the app.
- The serverless driver is marked beta by TiDB. For three
  simple statements that risk is acceptable, and the fallback
  is any MySQL HTTP proxy or a tiny VPS.
- Sync code UX is the product risk: users lose codes. The
  warning copy and the local backup matter more than the tech.
- Decision needed from Philipp: TiDB plus Worker as above, or
  stay with the Cloudflare-only concept in cloud-sync.md.
  Both are prepared; building starts only on his go.
