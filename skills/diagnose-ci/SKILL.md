---
name: diagnose-ci
description: Diagnoses a CI job or pipeline that breaks, goes red on a PR, fails only on the runner, or passes on rerun. Use to compare local and CI runs, isolate configuration, environment, or flaky-test issues, and confirm the result on the fixed SHA.
license: MIT
---

# Diagnosing a CI failure

1. **Pin the failure to the artifact.** Note the SHA, workflow, run ID, job, matrix, and first step that actually failed. Read the log before the failure, not just the summary. If you have no access, ask for the exact, already-redacted excerpt and the job link. Never print secrets to compare environments.
2. **Classify before editing.** Dependency/lockfile, version or operating system, command/path/time zone, test service, event/runner permission, cache, flaky test, or product. Compare with the last equivalent run that passed: same task, same matrix variant, same event when that changes access.
3. **Reproduce the step, not the whole pipeline.** In an isolated checkout, use the workflow's runtime version, folder, command, and package manager. In npm, when it is the project's package manager and there is a lockfile, use the same `npm ci` as CI; do not regenerate the lockfile just to make the install pass. Reproduce with a clean environment and fake data.
4. **Test one hypothesis at a time.** For a problem that only passes on retry, use the same conditions before/after, vary order, seed, or concurrency in isolation, and record the frequency. One green rerun does not prove a fix. If it is an event without access to secrets, adjust the test to a sandbox/mock or an explicit condition; do not broaden fork permissions to make it pass.
5. **Confirm on the fixed SHA.** Run the focused test and the adjacent step. When authorized CI exists, watch the new run and confirm the SHA and matrix variant. Do not disable tests/checks, do not hide errors with retries, and do not push just to unblock if it has unauthorized effects.

**Delivery:** first causal error, difference between local and CI, minimal change, commands, and state of the new run. If it only reproduced locally, say "passed locally; CI not verified".

**Example:** Linux fails with an import not found, Windows passes. Compare the spelling tracked in Git with the import and prove the difference in a case-sensitive environment before changing the runner.

Sources: [GitHub: troubleshooting workflows](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows) and [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci).
