---
name: no-surprise-release
description: Prepare a release with blocking criteria, a staging check, post-publish observation, and a realistic rollback. Use for "can we ship this?", "production checklist", rollout, feature flag, or rollback of a risky change. Does not publish or change configuration without authorization.
license: MIT
---

# No-surprise release

## Put together a launch card

- **What's going in:** version/SHA, affected audience, and critical flows. Identify the environment, affected interfaces, jobs, and data changes. Treat configuration and code as separate components.
- **Blockers:** define what prevents promotion. Example: the previous version can't read records written by the new one; the smoke test can't create and reopen a dummy record in staging; recovery after failure hasn't been rehearsed. Visual approval is not approval to publish.
- **Rollback:** name the previous version, how to turn off the flag, and who decides. If data has changed, explain what rolling back the code won't undo. If there's no safe rollback, make clear whether the strategy is to stabilize with a fix-forward or to block promotion.

## Rehearse without touching production

1. Use the build that will be promoted and staging with dummy data, equivalent permissions, and integrations in test mode. Run a critical flow with an observable success condition; record what couldn't be proven.
2. If there's a schema or contract change, publish the compatible part first, migrate and validate, then remove the old part in a separate step. Verify the old version against the expanded structure and the new version before/after backfilling. Don't assume a backup exists or that a restore has been tested.
3. If there's a gradual rollout, define the initial group, window, minimum volume, and signals to advance or stop. Use the service's own recent baseline for errors, latency, and flow success; without enough volume, pause promotion or inspect manually instead of declaring the version healthy.
4. Only publish or flip the flag when you have authorization for that environment. After promotion, check the version serving traffic, a permitted smoke test, and the observed metrics. If approval, access, or signals are missing, hand over the card ready to go without declaring the release complete.

**Example:** renaming a preferences column. First accept both the new and old columns; backfill the new one with resumable progress; only drop the old one after confirming old clients don't depend on it. Rolling back just the deploy after removing the column is not a sufficient reversal.

Sources: [Google SRE: canary rollout](https://sre.google/workbook/canarying-releases/) and [Prisma: expand-and-contract migration](https://www.prisma.io/docs/guides/database/data-migration).
