---
name: validate-real-flow
description: Validates a delivery through the interface or entry point the person actually uses. Use to prove that a web, mobile, or CLI journey works end to end, that an effect persisted, or that a visual review is ready. Not intended for writing isolated unit tests.
license: MIT
---

# Validate the real flow

## Before running

- Identify the right version, route or command, account, and environment. Prefer local, preview, or sandbox with fake data. Do not create real orders, send messages, or use third-party accounts just to test.
- Write an acceptance criterion that can fail: "After saving a new address and reloading, the same address is still visible for the same account." Define a failure case that also needs to work.
- Pick the smallest regression risk around the flow: access, persistence, duplication, or alternative output. Test at least what the change affects.

## Run it through the right entry point

1. **Reproduce it the way the person uses it.** Open the available browser or simulator, use keyboard/touch, or run the CLI with realistic input. On the web, test the control by the text, role, or label that identifies it. Do not substitute this step with editing state, calling the handler directly, or looking at the build status.
2. **Confirm result and effect.** Observe the visible confirmation; if something was written, reopen or reload through an independent route. In an isolated environment, check that there is a single record/effect when the user repeats an action that should be idempotent.
3. **Test a relevant failure.** Use, as appropriate, an invalid field, simulated network, or an account without access. Check for an actionable message and that data does not disappear. In UI, verify visible focus, keyboard use, and that the control stays reachable at the requested screen width.
4. **Separate the evidence.** A narrow viewport is not a real device. A simulated response does not prove integration. A screenshot proves the visible state, not that the button worked. If there is no access, run the available layer and say exactly what was missing.

## Short output

For each scenario: **environment/version | action | expected | observed | passed, failed, or not run**. Cite a test path, redacted log, or screenshot when useful. Do not merge results from different environments as if they were a single test.

**Example:** "Save address: test preview, 390 px; I saw the confirmation, but the address disappeared after reloading. Persistence failed. Physical Android not tested."

Sources: [Claude Code: verification practices](https://code.claude.com/docs/en/best-practices), [Playwright: test visible behavior](https://playwright.dev/docs/best-practices), and [W3C: form messages](https://www.w3.org/WAI/tutorials/forms/notifications/).
