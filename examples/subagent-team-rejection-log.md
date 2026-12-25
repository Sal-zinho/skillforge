# Subagent-team rejection log

> **Illustrative example.** This is a labeled, fictionalized log showing the workflow the [`subagent-team`](../skills/subagent-team/SKILL.md) skill prescribes. It is not a transcript from a real project and the numbers are invented for illustration.

## The request (verbatim, as the brief requires)

> "Add rate limiting to our login endpoint. Max 5 attempts per IP per 15 minutes, return 429 with Retry-After, tests included. Do not change the auth flow itself."

## Round 1 — Builder output

The Builder returned a summary claiming: "Implemented a robust, scalable rate-limiting solution leveraging industry best practices to enhance security posture. Tests described in the PR description."

## Lead Reviewer verdict: REJECTED

Checked against the original request, opening the actual diff instead of trusting the summary:

1. **Off-brief:** the diff also refactored the auth flow into a new service class. The request said do not change the auth flow.
2. **AI slop:** "robust, scalable, industry best practices, security posture" — generic praise, zero specifics. No file, no function, no limit values named.
3. **No evidence:** tests were *described*, not run. No command output, no pass/fail count.
4. **Wrong behavior:** the limiter counted attempts per user, not per IP, and never set `Retry-After`. Two of the three explicit requirements missing.
5. **Placeholder as final:** the store was an in-memory `Map` with a `// TODO: use Redis in prod` comment, shipped without flagging the limitation.

**Redo instructions sent back:** keep the auth flow untouched; limit per IP, 5 per 15 minutes; return 429 with `Retry-After` in seconds; run the tests and paste the real output; state the in-memory limitation explicitly instead of hiding it in a TODO; cut every buzzword and name the files changed.

## Round 2 — Builder output

- Changed 2 files: `src/middleware/rateLimit.ts` (new), `src/routes/login.ts` (middleware mounted, auth logic untouched).
- Sliding window per IP, 5 attempts / 15 min, 6th attempt returns `429` with `Retry-After: <seconds until oldest attempt expires>`.
- Tests run: `npm test -- rateLimit` → 8 passed, 0 failed (output pasted in full).
- Limitation stated up front: in-memory store, resets on restart, single-instance only; Redis swap is a follow-up, not silently assumed.

## Lead Reviewer verdict: ACCEPTED

On-brief (auth flow untouched), specific (files and values named), evidence attached (real test output), complete (all three requirements), honest (limitation declared). That is the bar: the first round was not "mostly fine", it was sent back until it cleared every line of the rubric.

Install the skill that enforces this loop:

```bash
npx skills add Sal-zinho/skillforge
```
