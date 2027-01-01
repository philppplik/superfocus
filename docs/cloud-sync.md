# Cloud sync: free-tier research and concept

Status: research and concept, not built. Decision needed from Philipp
before any account is created or code is deployed. Checked 2027-01-02.

Requirement: a server plus database that stays free consistently for
months, no trial, no surprise bill, no pause trap. Only then is cloud
sync worth building.

## Options checked

### Cloudflare Workers + D1 (recommended)

- Workers Free: 100,000 requests per day, 10 ms CPU per request,
  resets 00:00 UTC. Over the limit requests fail, nothing is billed.
- D1 Free: 5 GB total storage, 500 MB per database, 5 million rows
  read and 100,000 rows written per day, 10 databases.
- No inactivity pause. Idle costs nothing, data stays.
- Hard caps instead of overage billing on the free plan, so the worst
  case is a failed sync until midnight UTC, never a bill.
- A Superfocus document is a few KB of JSON. One user syncing every
  few minutes uses a tiny fraction of the daily quota. Even hundreds
  of users fit.
- Caveat: 10 ms CPU per request is tight for heavy auth crypto.
  Design around it: token check plus one D1 read/write per sync,
  password hashing on the client, not the Worker.

### Neon (Postgres)

- Free plan permanent, no card: 100 projects, 1 GB storage and
  100 CU-hours compute per project per month, 5 GB egress.
- Scales to zero after 5 idle minutes, wakes in a few hundred ms.
  No project pause, data is not deleted at quota, compute suspends
  until next month.
- Needs a separate API layer in front (for example a Cloudflare
  Worker), which makes it two vendors instead of one.

### Supabase

- Free: 2 active projects, 500 MB database, auth included.
- Catch: free projects pause after about a week of low activity and
  need a manual resume in the dashboard. That breaks the
  "consistently free and just works" requirement for a personal
  planner that may sit unused over a holiday.

### Turso (SQLite)

- Free: 100 databases, 5 GB, 500M rows read and 10M written per
  month, no card.
- Catch: free databases are archived after 10 days of inactivity
  and must be unarchived via CLI/API. Same class of trap as
  Supabase. Turso also joined Supabase in October 2026, terms may
  change.

### Already owned: netcup VPS

Philipp already pays for a netcup VPS. Running sync there costs
nothing extra, but it is not free, it is maintenance, and the
requirement was a genuinely free resource. Listed for completeness.

## Recommended architecture (Cloudflare)

- One Worker, three endpoints: `POST /sync/push`, `GET /sync/pull`,
  `POST /sync/register`. Nothing else.
- D1 table `docs`: `user_id`, `version`, `updated_at`, `ciphertext`.
  One row per user, the whole Superfocus JSON document, encrypted
  on the client before upload. The server never sees tasks or goals.
- Accountless by design: the client generates a sync code
  (high-entropy secret). `user_id` is a hash of it, the encryption
  key is derived from it on the client (WebCrypto PBKDF2/AES-GCM in
  the web shell, same bridge pattern as localStorage). Entering the
  code on a second device connects it. No email, no password reset,
  no user database to leak. Losing the code means losing sync
  access, local data stays untouched.
- Conflict rule: document version counter plus last-write-wins with
  a visible notice when a newer remote version replaces local
  changes. Fine for one person on a few devices; no CRDT needed.
- Local-first stays the default. Sync is opt-in in Settings, off
  until a code is created or entered. Privacy page gets a sync
  section before launch: what leaves the device (ciphertext only),
  where it is stored (Cloudflare D1), how to delete it.
- Cost guardrails: free plan hard caps, no card on the account, a
  quota check in the Worker that returns a calm error instead of
  retry storms.

## What Philipp must decide

1. Cloudflare account: create one (free, no card) or use an
   existing one. Fin cannot create accounts in his name.
2. Sync code model (accountless, recommended) versus email login.
3. Whether sync ships for everyone on the public Pages app or
   starts as his personal instance.
