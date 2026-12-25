---
name: database-migrations
description: Design and run safe database schema migrations — expand-contract (parallel change), backfills, index creation, column renames/type changes, zero-downtime deploys, and rollback planning for Postgres/MySQL/SQLite. Use when adding/renaming/dropping columns or tables, changing types or constraints, backfilling data, writing a migration file, or reviewing one for lock/downtime risk. Do not use for one-off data fixes on a throwaway dev database, ORM query tuning, or initial schema design of a brand-new app with no production data.
license: MIT
---

# Database Migrations

A migration is production code that runs once, against data you cannot recreate, while old and new app versions may both be live. Optimize for reversibility and short locks, not fewest steps.

## Core rule: expand → migrate → contract

Never rename, retype, or drop in one step while old code is running. Split
every breaking change into phases, each deployable and rollback-safe alone:

1. **Expand.** Add the new column/table/index as nullable, no destructive
   change. New code writes to both old and new (dual-write) or a trigger does.
2. **Backfill.** Copy existing data in small batches (see below). Verify counts.
3. **Switch reads.** Deploy code that reads the new shape; keep dual-write
   until reads are proven in production.
4. **Contract.** In a later deploy, after old code is gone: drop the old
   column, add `NOT NULL`/constraints, remove dual-write. This is the only
   irreversible step — schedule it deliberately, never bundle it with expand.

Example — rename `users.name` → `users.full_name`:

```sql
-- Phase 1 (expand): add, dual-write in app or trigger
ALTER TABLE users ADD COLUMN full_name text;
-- Phase 2 (backfill, batched)
UPDATE users SET full_name = name WHERE id BETWEEN $1 AND $2 AND full_name IS NULL;
-- Phase 3: app reads full_name, still writes both
-- Phase 4 (contract, separate deploy): ALTER TABLE users DROP COLUMN name;
```

## Workflow

1. **Inspect first.** Current schema, row counts, table size, existing indexes,
   FKs, triggers, and which app versions are live. A 200-row table and a
   200M-row table need different plans.
2. **Classify the change.** Additive (safe), backfill (batched), constraint
   (validate separately), destructive (contract phase only). Write the plan
   with lock behavior per statement before writing the migration.
3. **Check lock risk (Postgres).** `ADD COLUMN` with a constant default is
   metadata-only in PG 11+; volatile defaults rewrite the table.
   `CREATE INDEX` → always `CREATE INDEX CONCURRENTLY` (cannot run in a
   transaction — split it into its own migration). `ADD CONSTRAINT` → add
   `NOT VALID`, then `VALIDATE CONSTRAINT` (takes only a weak lock).
   Set `lock_timeout` (e.g. 2–5s) and retry rather than queue behind a long
   transaction and block every query behind you.
4. **Write up + down.** Down must actually restore the prior schema; if data
   loss makes that impossible, say so in the migration and rely on backup +
   forward-fix instead of a fake rollback.
5. **Test on production-like data.** Restore a snapshot or seed realistic
   volume; time each statement; run app tests against both old-schema/new-code
   and new-schema/old-code combinations that will exist during deploy.
6. **Deploy in order.** Migration that old code tolerates → new code →
   backfill → verification queries → contract migration in a later release.
7. **Verify, then clean up.** Row counts, null counts, checksum/sample
   comparison old vs new, app error rates, replication lag. Remove dual-write
   and dead columns only after verification passes.

## Backfill rules

- Batch by primary-key range (1k–10k rows), commit per batch, sleep briefly
  between batches to bound replication lag and lock time. Make it idempotent
  (`WHERE new_col IS NULL`) so a crashed run resumes safely.
- Never one giant `UPDATE` on a large table: it holds locks, bloats WAL/undo,
  and cannot be paused.
- Log progress (last id processed) so the job is resumable and observable.

```sql
-- one batch; loop in app/script until 0 rows affected
UPDATE orders SET total_cents = round(total * 100)
WHERE id IN (SELECT id FROM orders WHERE total_cents IS NULL LIMIT 5000);
```

## Checklist

- [ ] Old app version runs correctly against the new schema (and vice versa
      for the overlap window).
- [ ] No statement rewrites a large table or holds an exclusive lock long;
      `lock_timeout` set; indexes built `CONCURRENTLY`.
- [ ] New columns nullable or with a safe default; `NOT NULL` added only
      after backfill, via a validated check constraint first.
- [ ] Backfill batched, idempotent, resumable, with progress logging.
- [ ] Down migration written and tested — or irreversibility documented with
      a backup taken immediately before the destructive step.
- [ ] Migration is versioned, immutable once merged/deployed (never edit a
      shipped migration; add a new one), and runs exactly once per environment.
- [ ] Secrets/PII: backfills and logs don't dump sensitive column values.

## Anti-patterns

- Renaming or dropping a column in the same deploy that stops using it.
- `ALTER TABLE … ADD COLUMN x int NOT NULL DEFAULT random()` on a big table
  (full rewrite under exclusive lock).
- Adding a FK/`CHECK` constraint without `NOT VALID` + `VALIDATE`.
- Editing an already-applied migration to "fix" it — environments diverge.
- Manual DDL in production with no migration file; schema drift follows.
- Trusting the ORM's auto-generated migration without reading its SQL —
  check for table rewrites, dropped indexes, and cascade changes.
- Rollback plan = "restore last night's backup" for a change that took writes.

## Verification / proof

Show, don't assert:

1. The exact SQL that will run (from the migration tool's dry-run/`--sql`
   output), with expected lock type and duration per statement.
2. Timing on production-scale data: rows, table size, seconds per phase.
3. Before/after verification queries with results: counts match, zero
   unexpected NULLs, sample rows equal between old and new columns.
4. Compatibility evidence: test run of old code on new schema (or explicit
   statement of which combinations were tested).
5. Rollback rehearsal: down migration executed on the test copy and schema
   diff shown empty — or the documented point of no return and backup taken.

If you cannot test against realistic volume, state that plainly and keep the plan conservative (smaller batches, longer expand phase).
