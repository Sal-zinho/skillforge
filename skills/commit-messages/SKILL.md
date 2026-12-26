---
name: commit-messages
description: Writes commit messages and pull request descriptions in English, following the Conventional Commits standard. Use when the user asks for a commit, a commit message, a PR description, or to summarize changes for Git.
license: MIT
---

# Commits and PRs in English

A Git history that someone else understands six months from now, in clear English and a consistent standard.

## Format

Conventional Commits with the type in English, as the standard requires, and the description in English:

```
type(scope): short description in the imperative

Optional body explaining why the change was made, what breaks,
and how it was tested.
```

Types: `feat` new feature, `fix` bug fix, `docs` documentation, `refactor` reorganization without changing behavior, `test` tests, `chore` maintenance, `perf` performance.

Examples:

```
feat(checkout): add Pix copia e cola payment
fix(bot): reconnect without wiping the session on error 405
docs(readme): explain installation on Windows
```

## Rules

- Short description, in the imperative, no trailing period, up to about 72 columns. "Add", "fix", "remove", not "added" or "changes".
- One commit, one logical change. A bug fix bundled with a new feature in the same commit makes the history unreadable and a revert impossible.
- The body explains why, it does not repeat the diff. Whoever reads the code sees what changed; the commit needs to say why it had to change.
- A change that breaks compatibility gets a `!` after the type or a `BREAKING CHANGE:` footer explaining the impact.
- No secrets, keys, or personal data in a commit message. If one got in, rotating the key is mandatory; deleting it from history is not enough.

## PR description

A short, complete structure:

1. **What changes**, in two or three sentences.
2. **Why**, the problem that motivated it.
3. **How I tested**, real steps, not "tested locally".
4. **Risk**, what could break and how to roll back.

## Final checklist

- [ ] Correct type and scope, description in the imperative
- [ ] Body explains why when the change is not obvious
- [ ] No secrets in the message or the diff
