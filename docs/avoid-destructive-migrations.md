# How to avoid destructive database migrations

The fastest way to take production down with a coding agent is one confident migration: rename a column, drop the old table, add a `NOT NULL` to a populated table, all in a single deploy. Old code still running during the rollout breaks, the table locks, and there is no way back because the data is gone.

The [`database-migrations`](../skills/database-migrations/SKILL.md) skill replaces that with expand-contract:

## Expand-contract, in four deploys

1. **Expand.** Add the new column/table alongside the old one. Additive only: no drops, no renames, no tightened constraints. Old and new code both work.
2. **Backfill.** Copy data in small, idempotent batches (safe to re-run), watching lock time and replication lag. Build indexes `CONCURRENTLY` where your database supports it.
3. **Switch.** Deploy code that reads and writes the new shape. Verify with real queries and row counts, not vibes.
4. **Contract.** Only after the new code is proven in production, drop the old column/table in a separate, later migration.

## Rules that prevent the 3 a.m. page

- **Every migration ships with its rollback**, and the rollback is rehearsed on a copy, not imagined. Know the point of no return before you cross it.
- **Never rename in place.** A rename is a drop plus an add to every running instance that still uses the old name.
- **Constraints last.** Add `NOT NULL` / unique constraints after the backfill proves the data satisfies them, using `NOT VALID` + `VALIDATE` where available to avoid long locks.
- **One concern per migration.** A schema change, a backfill and a cleanup in one file cannot be reviewed, timed or rolled back independently.
- **Measure lock time on production-sized data.** A migration that is instant on your laptop can lock a 50M-row table for minutes.

## What to ask your agent

> "Add the `email_verified_at` column using expand-contract: additive migration first, batched idempotent backfill, concurrent index, rehearsed rollback. Show me the lock behavior on a production-sized copy before applying anything."

With the skill installed, the agent follows that procedure by default instead of improvising a single destructive step:

```bash
npx skills add Sal-zinho/skillforge
```
