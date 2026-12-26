---
name: tests-that-matter
description: Writes automated tests that catch real bugs, without decorative coverage. Use when the user asks for tests, TDD, coverage, testing a function or API, or after fixing a bug that must not come back.
license: MIT
---

# Tests that matter

A good test fails when the behavior breaks and passes when it is right, without needing to be rewritten at every refactor.

## What to test first

1. **Business rules and money.** Price calculation, discount, fee, permission, order state. Getting this wrong is expensive.
2. **Bugs already fixed.** Every bug that has already bitten gets a test reproducing the exact case. It is the highest-return test there is.
3. **Boundaries.** Empty list, zero, maximum value, text with accents, date rolling into a new month, user without permission.
4. **Critical integration.** The main path end to end: sign up, pay, deliver. Few, but real.

Do not test trivial getters, someone else's framework, or internal details that change every week. High coverage with weak tests is a pretty number and zero protection.

## How to write them

- One behavior per test, with a name that describes the behavior: `rejects payment with an amount different from the order`, not `test1`.
- Visible structure: arrange, act, assert. If it needs a comment to be understood, the test is too big.
- Test public behavior, not implementation. Refactoring the inside should not break tests.
- Minimal, explicit test data. A giant shared fixture makes every test depend on everything.
- Time, randomness, and network under control: fixed clock, fixed seed, external service replaced. A test that fails sometimes is worse than no test, because it teaches people to ignore failures.

## TDD without religion

Writing the test first helps when the rule is clear and the design does not exist yet: the test becomes the specification. To explore an interface or prototype, prototype first and test what stays. What cannot happen is important rule code being born and growing with no tests at all.

## Pitfalls

- **Mocking everything.** If everything is a mock, the test proves the mock works. Mock only at the boundary: network, clock, paid service.
- **A test that never fails.** Break the code on purpose once and watch the test catch it. A test that passes with broken code is decoration.
- **Weak assertions.** Checking only that "it did not error" or that the return "is not null" lets the bug sail through. Check the exact expected value.
- **A suite that is too slow.** Tests that take minutes do not get run. Separate fast from slow and always run the fast ones.

## Final checklist

- [ ] Important rules and old bugs covered
- [ ] Test name describes the behavior
- [ ] Test fails when the code is broken on purpose
- [ ] Fast suite runs in full with no intermittent failures
