---
name: testing
description: Use when writing or fixing tests, deciding what to test, choosing unit vs integration vs e2e, dealing with flaky tests, or adding tests to a legacy codebase. Behavior-focused, deterministic, and proportionate — tests that catch real regressions without brittle implementation coupling.
---

# Testing

Write tests that would fail if the behavior broke, and stay green when only the implementation changes. If a test cannot fail for a real reason, delete it.

## Choose the level

- **Unit** — pure logic, calculations, parsing, validation, state transitions. Fast and numerous; this is the default.
- **Integration** — boundaries you own: database queries, file I/O, serialization, API handlers with a real (or containerized) dependency. Fewer, slower, high value.
- **End-to-end** — a handful of critical user journeys only (sign in, checkout, the one flow that must never break). Expensive and flaky-prone; never use e2e to cover what a unit test can.

Push each assertion to the lowest level that can prove it.

## Test doubles

- Prefer real objects and fakes you control over mocks of your own code.
- Mock only at boundaries you do not own (network, clock, randomness, third-party SDKs), and assert on observable outcomes, not on internal call counts.
- If a test needs five mocks to run, the design is telling you something — extract a pure function and test that instead.

## Determinism and flaky tests

- No real time, randomness, network, or shared mutable state in tests. Inject clocks and seeds; use fixed fixtures.
- A flaky test is a bug, not weather: quarantine it with an issue link, find the nondeterminism (timing, ordering, parallelism, leftover state), fix it, then un-quarantine. Never retry-until-green as a permanent strategy.
- Tests must pass alone, in any order, and in parallel.

## Legacy codebases

- Do not chase coverage percentages. First add characterization tests around the behavior you are about to change, then refactor behind them.
- Prioritize money, auth, data-loss, and the code paths that page you at night.
- Every bug fix ships with a regression test that fails before the fix and passes after.

## Worked example

Bug: a discount of 100% produced a negative total. The regression test states the behavior, not the implementation:

```text
test("total never goes below zero at 100% discount", () => {
  expect(total({ price: 50, discountPercent: 100 })).toBe(0);
});
```

It fails on the buggy code, passes after the clamp, and keeps passing if the pricing internals are rewritten.

## Checklist

- [ ] Each test names the behavior it protects
- [ ] Lowest sufficient level (unit before integration before e2e)
- [ ] Deterministic: no real clock, network, or randomness
- [ ] Assertions on outcomes, not implementation details
- [ ] Bug fixes include a failing-first regression test
