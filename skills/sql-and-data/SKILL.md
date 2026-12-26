---
name: sql-and-data
description: Model databases and write and optimize SQL queries safely. Use when the user asks for a table, query, report, migration, or index, or when a query is slow or returning wrong data.
license: MIT
---

# SQL and data without the pain

Modeling that doesn't turn into patchwork, queries that return the right number, and migrations that don't take production down.

## Modeling

- One table per entity, one row per fact. Repeating data across several tables for no reason creates divergence; normalizing until it hurts creates impossible queries. The balance is: data that changes together lives together.
- Always a primary key, a real foreign key with a constraint in the database, not just in the application. A database that accepts anything stores anything.
- Money in integer cents or an exact decimal type, never floating point. Date and time with a time zone, always, and store in UTC.
- Owner and creation columns on user tables from day one. Adding them later, with data already in there, is a painful migration.
- Status as a closed set of values checked in the database, not free text that every screen writes differently.

## The right query

1. Before writing, say in one sentence what each row of the result represents. A query that duplicates rows in a join almost always got that sentence wrong.
2. `COUNT` with a join counts joined rows, not entities. To count entities, count distinct or aggregate before joining.
3. Filtering on a column with a function applied can prevent index use. Compare the raw column to the processed value, not the other way around.
4. A financial report checks out against a known sum. A number nobody checks is wrong in silence.
5. `SELECT *` in production code brings in new columns without warning and weighs more than necessary. List the columns.

## Performance

- Measure with `EXPLAIN ANALYZE` before creating an index. The right index comes from the execution plan, not from guesswork.
- Index columns used frequently for filtering and joining. Too many indexes make writes slow and take up disk.
- A slow query on a large table is usually a full scan, a join without an index, or too much data coming back to the application. Real pagination, not `LIMIT` after fetching everything.

## Safe migration

- A migration runs in a transaction when the database allows it, and has a way back thought through beforehand.
- Add the column with a default, backfill, then tighten the rule. Tightening a rule on a full table without preparing breaks the live application.
- Never drop a column or table in production without confirming nothing reads it and without a verified backup. Deleting user data requires their explicit confirmation.
- Production SQL is read twice before it runs once. Check the `WHERE` on `UPDATE` and `DELETE` as if it were the last line of defense, because it is.

## Final checklist

- [ ] Each row of the result has a clear meaning
- [ ] Totals checked against a known sum
- [ ] Execution plan reviewed on the heavy queries
- [ ] Migration with a way back thought through and a verified backup
