---
name: systematic-debugging
description: Debugs a bug methodically, reproducing it, isolating the cause, and fixing it without breaking everything else. Use when something does not work, fails intermittently, used to work and stopped, or the user pastes a stack trace and asks for help finding the cause.
license: MIT
---

# Systematic debugging

Find the real cause before fixing anything. A guesswork fix solves today's symptom and creates tomorrow's bug.

## Process

1. **Reproduce it.** Run the failing case and watch it fail with your own eyes. Note the exact input, environment, and full message. A bug you cannot reproduce is not debugged, it is hidden.
2. **Read the whole error.** Stack trace, exit code, and the surrounding log. The cause is usually written down; skipping the reading is the most expensive shortcut in programming.
3. **Isolate it.** Cut the problem in half: is it front end or back end, new code or old, data or logic, local environment or deployed? Test each half with the smallest possible experiment.
4. **Form one hypothesis at a time** and test it. Changed three things and it worked? You do not know what fixed it, and the bug will come back.
5. **Check what changed.** Last commit, deploy, dependency update, environment variable, new data. "It worked yesterday" almost always has a diff responsible.
6. **Fix the cause**, not the symptom. If the fix is a workaround, document why the main path was not fixed.
7. **Prove the fix.** Run the case that was failing, then the neighboring cases that could break because of the fix. If there is a test suite, run it.
8. **Record it.** A test that covers the bug or a short comment at the cause. A bug with no record comes back wearing different clothes.

## Tools by problem type

- **Error in production:** server log first, with timestamp and request. Reproducing locally without the real data usually fails.
- **Intermittent:** look for concurrency, execution order, caching, time zones, and rate limits. Record more context instead of trying more times.
- **Only on the user's machine:** version, operating system, install path, antivirus, network. Ask for the exact information instead of guessing.
- **Performance:** measure before optimizing. A profile or per-step timing shows where the time goes; optimizing by eye usually aims at the wrong place.

## Pitfalls

- **Fixing without reproducing.** Without seeing it fail, there is no way to know whether you fixed it.
- **Changing several things at once.** It works and nobody knows why; it breaks and nobody knows what.
- **Blaming the cache, the network, or the user without proof.** Sometimes it is, but prove it with a test, not with conviction.
- **Deleting state to "solve" it.** Deleting a session, database, or folder can hide the cause and destroy the evidence. Before deleting anything of the user's, confirm with them.

## Final checklist

- [ ] Bug reproduced before the fix
- [ ] Cause identified and explained in one sentence
- [ ] Original and neighboring cases tested afterward
- [ ] Test or record left behind so it does not come back
