---
name: git-workflow-safety
description: Use before any git mutation — commit, push, rebase, merge, reset, stash, cherry-pick, branch deletion, history rewrite, or resolving conflicts — and when inspecting repo state, staging files, or recovering lost work. Prevents data loss, accidental secrets, force-push damage, and committing unrelated changes. Do NOT use for read-only history questions needing no action, or non-git version control (Mercurial, SVN, jj) except by analogy.
license: MIT
---

# Git Workflow Safety

Git rarely loses committed work; agents lose *uncommitted* work. Goal: every mutation deliberate,
scoped, and reversible until proven otherwise.

## 1. Inspect before touching anything

Never assume a clean tree, current branch, or upstream:
```bash
git status --porcelain=v1 -b   # branch, upstream, dirty/untracked files
git log --oneline -5           # where HEAD actually is
git diff --stat; git diff --cached --stat   # unstaged / staged scope
```

Changes you did not make belong to the user or another agent: do not stage, stash, revert, or "clean
them up" without explicit instruction. Note them and work around them.

## 2. Stage precisely, never blindly

- Prefer explicit paths: `git add path/to/file.ts`. Use `git add -A`/`.` only after `git status`
  proves every listed file belongs in this commit — one stray `.env`, log, or build artifact ruins
  it.
- Review the exact staged diff before committing: `git diff --cached`. Too large to read = too large
  for one commit; split it. Use `git add -p` when one file mixes two concerns.
- Secret scan before every commit adding new files:
```bash
git diff --cached --name-only | grep -E '\.env|secret|credential|\.pem$|\.key$|id_rsa'
git diff --cached | grep -iE 'api[_-]?key|password|token|BEGIN .*PRIVATE KEY'
```

A hit stops the commit. Removing a secret later means history rewrite plus rotation — prevention is
the only cheap option.

## 3. Commit discipline

- One logical change per commit; message says *why*, not just *what*: `fix(auth): reject expired
  tokens instead of refreshing silently`.
- No `--amend` on pushed commits others may have pulled; amend only your own unpushed tip.
- No `--no-verify` unless the user explicitly asks; a failing hook is information, not an obstacle.
  Fix the cause or report it.

## 4. Destructive commands: the danger list

Each needs a recovery plan *before* running:

| Command | Risk | Safer default |
|---|---|---|
| `git reset --hard` | destroys uncommitted work | `git stash -u` first, or `--soft`/`--mixed` |
| `git clean -fd` | deletes untracked files forever | `git clean -nd` dry run, read the list |
| `git checkout -- .` / `git restore .` | discards all local edits | restore named paths only |
| `git push --force` | rewrites shared history | `git push --force-with-lease` |
| `git branch -D` | deletes unmerged work | `git branch -d` (refuses if unmerged) |
| `git rebase -i` on pushed commits | rewrites others' base | rebase only unpushed local commits |
| `git stash drop`/`clear` | unrecoverable stash loss | `git stash list` + `show -p` first |

Escape hatch before any of them:
```bash
git branch backup/$(date +%Y%m%d-%H%M%S)        # cheap pointer to HEAD
git stash push -u -m "wip before <operation>"   # if tree is dirty
```

Delete the backup only after verification.
## 5. Syncing with remote

- `git fetch` first, then look both ways: `git log --oneline HEAD..@{u}` (incoming) and `git log
  --oneline @{u}..HEAD` (outgoing).
- `git pull --rebase` for your own unpushed commits on a shared branch; merge when history should
  show the integration point. Follow the repo's convention (`git log --graph --oneline -15` reveals
  it).
- Push only the intended branch: `git push origin HEAD` beats bare `git push` when config is
  unknown. Never push directly to `main` if the repo uses PRs — check branch protection /
  merge-commit patterns first.

## 6. Conflicts

1. `git status` lists conflicted files; understand *both* sides (`git log --merge --oneline` shows
  the competing commits).
2. Never blindly take `--ours`/`--theirs` on a whole file unless you can state what the discarded
  side contained.
3. Build + run relevant tests *before* staging resolved files. A conflict resolved into broken code
  is worse than the conflict.
4. Abort rather than guess: `git merge --abort` / `git rebase --abort`.

## 7. Recovery

- Lost commit: `git reflog` → `git cherry-pick <sha>` or `git branch rescue <sha>` (reflog keeps ~90
  days by default).
- Wrong unpushed commit: `git reset --soft HEAD~1`, fix, recommit.
- Pushed mistake: `git revert <sha>` — never rewrite published history.
- Deleted branch: reflog or `git fsck --lost-found` finds the tip.

## Anti-patterns

- `git add -A && git commit -m "update"` — unreviewable, leaks secrets.
- Force-pushing to fix a typo in a shared branch; `reset --hard origin/main` unchecked.
- Resolving conflicts by deleting markers and keeping both sides; stashing and forgetting;
  repeatedly rebasing a shared branch instead of merging main in.

## Checklist

- [ ] `git status` read, pre-existing changes left alone; staged diff reviewed, secret scan clean
- [ ] Backup branch/stash exists before any destructive command
- [ ] Force-push, if any, is `--force-with-lease` on a non-shared branch
- [ ] Tests/build run on the exact tree being committed or pushed

## Verification / proof

Report evidence, not intentions:
```bash
git status -b            # clean, or explicitly listing what remains
git log --oneline -3     # commit(s) created, with SHAs
git show --stat HEAD     # files actually in the commit
git diff HEAD --stat     # nothing unintended left behind
```

State branch, commit SHA(s), files changed, whether/where pushed, and any pre-existing changes left
untouched. If a step was skipped (hooks bypassed, tests not run), say so plainly.
