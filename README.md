# Skillforge

[![Skills](https://img.shields.io/badge/skills-28-blue)](https://github.com/Sal-zinho/skillforge)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Compatible agents](https://img.shields.io/badge/agents-Muse%20%7C%20Claude%20Code%20%7C%20Codex%20%7C%20Cursor%20%7C%20Copilot%20%7C%20Gemini%20CLI-purple)](https://agentskills.io/specification)

```bash
npx skills add Sal-zinho/skillforge
```

If Skillforge prevented a bug or saved you tokens today, leave a ⭐ at the top so other developers can find it. [Share on X](https://twitter.com/intent/tweet?text=Skillforge%3A%2027%20universal%20agent%20skills%2C%20including%20a%20subagent%20team%20with%20a%20Lead%20Reviewer%20that%20rejects%20AI%20slop.&url=https%3A%2F%2Fgithub.com%2FSal-zinho%2Fskillforge)

Universal, battle-tested skills for Muse, [Claude Code](https://claude.com/claude-code) and other coding agents: git safety, performance profiling, accessibility, database migrations, debugging, tests, agents, hooks, rules, project memory and configuration safety. English is the primary language of this project, and the universal skills work anywhere, in any stack.

Portuguese is the additional language: further down you will find a bonus section with Brazil-specific skills nobody else covers, such as WhatsApp bots, Pix payments and Brazilian online stores. Everything is original, tested, and open for the community to contribute.

[Versão em português](README.pt-BR.md)

## Before and after

Illustrative example, with two common requests to a coding agent:

**Request:** "clean up this branch and add a column to the users table"

| | Without the skill | With the skill |
|---|---|---|
| Git | `git reset --hard` and a force-push from memory, uncommitted work gone, no backup branch | Inspect first, precise staging, secret scan, `--force-with-lease`, backup branch and reflog recovery path, as `git-workflow-safety` prescribes |
| Database | One big migration that locks the table and cannot roll back | Expand-contract, batched idempotent backfill, concurrent index and a rehearsed rollback, as `database-migrations` prescribes |

The difference is not the model getting smarter: it is the model stopping improvising where a real standard exists and following a tested procedure instead.

## Install

### As a plugin, everything at once

```
/plugin marketplace add Sal-zinho/skillforge
/plugin install skillforge@skills-br
```

Installs skills, agents and the destructive-command protection hook.

### With the skills installer

```bash
npx skills add Sal-zinho/skillforge
```

### Manual, only what you want

```bash
git clone https://github.com/Sal-zinho/skillforge.git
cd skillforge
node scripts/install.js --list
node scripts/install.js whatsapp-baileys-bot pix-checkout
node scripts/install.js --agents
node scripts/install.js --rules
node scripts/install.js --all --agents --rules
```

Picking a skill installs only that skill. `--all` selects every skill; add `--agents` and `--rules` if you want those categories too. Both flags also work on their own.

Use `--project` to install into `./.claude` instead of `~/.claude`. Skills, agents and rules that already exist at the destination are skipped by default. Use `--overwrite` only when you want to update selected items. Then restart your agent (Muse, Claude Code, Codex, Cursor, Copilot or Gemini CLI) and just ask normally: the right skill triggers from its description.

The skills use the open [Agent Skills](https://agentskills.io/specification) format, so they are compatible with Muse, Claude Code, Codex, Cursor, Copilot and Gemini CLI: install the folders you want wherever that agent documents its skills directory.

## Skills

### Universal, in English

| Skill | What it does |
|---|---|
| [git-workflow-safety](skills/git-workflow-safety/SKILL.md) | Safe git for agents: never lose work, check before destructive commands, clean branches and history |
| [performance-profiling](skills/performance-profiling/SKILL.md) | Measure first, profile the hot path, fix the real bottleneck and prove the gain |
| [accessibility-audit](skills/accessibility-audit/SKILL.md) | WCAG audit that catches real barriers: keyboard, focus, contrast, labels and screen readers |
| [database-migrations](skills/database-migrations/SKILL.md) | Zero-downtime migrations: expand-contract, backfills, locks and a rollback that actually works |
| [subagent-team](skills/subagent-team/SKILL.md) | Subagent team with 10 personalities (Thinker, Researcher, Anti-Sycophant, Futurist, The Adversary, Builder, Skeptic) and a demanding Lead Reviewer who rejects AI slop and sends work back until it clears the bar |

### Build and fix

| Skill | What it does |
|---|---|
| [design-without-ai-look](skills/design-without-ai-look/SKILL.md) | Interfaces without the AI-template look |
| [systematic-debugging](skills/systematic-debugging/SKILL.md) | Find the root cause before fixing |
| [tests-that-matter](skills/tests-that-matter/SKILL.md) | Tests that catch real bugs |
| [supabase-rls](skills/supabase-rls/SKILL.md) | Supabase Row Level Security done right |
| [sql-and-data](skills/sql-and-data/SKILL.md) | Data modeling, queries and migrations without pain |
| [deploy-vercel](skills/deploy-vercel/SKILL.md) | Vercel deploys without the traps |
| [debug-windows](skills/debug-windows/SKILL.md) | PowerShell, encoding, PATH and the Windows classics |

### Validation, integrations and release

| Skill | What it does |
|---|---|
| [integration-contract](skills/integration-contract/SKILL.md) | Connect an API or webhook with a contract, failure scenarios and duplicate-effect protection |
| [diagnose-ci](skills/diagnose-ci/SKILL.md) | Find the first causal error in the pipeline and verify the fix on the right commit |
| [no-surprise-release](skills/no-surprise-release/SKILL.md) | Plan launch criteria, monitoring and rollback |
| [validate-real-flow](skills/validate-real-flow/SKILL.md) | Verify what the user actually does and confirm the result after reload or reopen |

These four are standalone and use the open [Agent Skills](https://agentskills.io/specification) format. In another compatible agent, install only the folders you want in its documented skills location. See the [evaluation scenarios](docs/avaliacao-skills-dev.md) for when each one should or should not trigger.

### Write, research and produce

| Skill | What it does |
|---|---|
| [human-writing](skills/human-writing/SKILL.md) | Remove the AI smell from text, keeping your voice |
| [web-research](skills/web-research/SKILL.md) | Research with verified sources and exact numbers |

### Meta

| Skill | What it does |
|---|---|
| [create-skill](skills/create-skill/SKILL.md) | Create a new skill to the official standard, with a description that triggers right |
| [context-economy](skills/context-economy/SKILL.md) | Spend less context and tokens without losing quality |

### Bonus: Brazil and Portuguese

Bonus skills written in Portuguese for Brazilian workflows. They are additional to the universal English core above, not a prerequisite for it.

| Skill | What it does |
|---|---|
| [whatsapp-baileys-bot](skills/whatsapp-baileys-bot/SKILL.md) | WhatsApp bot with Baileys: pairing, session, commands, stickers and reconnect |
| [pix-checkout](skills/pix-checkout/SKILL.md) | Direct Pix checkout, with payload generator included |
| [brazil-online-store](skills/brazil-online-store/SKILL.md) | Brazilian online store with catalog, checkout and digital delivery |
| [copy-that-sells](skills/copy-that-sells/SKILL.md) | Sales copy for pages, ads, stores and WhatsApp |
| [video-tiktok](skills/video-tiktok/SKILL.md) | Vertical video with Portuguese narration and captions |
| [commit-messages](skills/commit-messages/SKILL.md) | Commits and PRs in Portuguese |
| [readme-writing](skills/readme-writing/SKILL.md) | READMEs that work and attract contributors |
| [escrita-segura-banco](skills/escrita-segura-banco/SKILL.md) | Safe SQL writes and tuning that proves the same result: declared scope and authorization, target keys validated in the same transaction, rollback on divergence, full row-set equivalence before measuring performance |

Illustrative bonus example: with `pix-checkout`, a Pix payload follows the EMV/BR Code standard with CRC16 from the bundled generator instead of invented fields a bank rejects; with `whatsapp-baileys-bot`, the Baileys session persists to disk and reconnects with backoff instead of asking for a QR code after every restart.

## Agents

| Agent | What it does |
|---|---|
| [planner](agents/planner.md) | Executable plan before a big task |
| [code-reviewer](agents/code-reviewer.md) | Review focused on real bugs |
| [security-reviewer](agents/security-reviewer.md) | Secret leaks, auth and RLS before publishing |

## System

- **Rules** in [`rules/`](rules/comum.md): always-on standards, common plus TypeScript and Python. Install only what you use.
- **Project memory** in [`memory/`](memory/README.md): decisions, lessons and state in versioned Markdown, so the next session does not start from zero.
- **Hooks** in [`hooks/`](hooks/README.md): destructive-command protection, lint on edit, done notification.
- **Security** in [`security/`](security/README.md): scans your configuration for exposed secrets and dangerous hooks.
- **Templates** in [`templates/`](templates/SKILL.template.md): new skill and project `CLAUDE.md` ready to copy.

The cycle the system encourages: plan, test, implement, review, verify, remember, improve. Each piece works alone; together they become the default way of working.

## Examples and guides

- [Subagent-team rejection log](examples/subagent-team-rejection-log.md) — illustrative example of the Lead Reviewer rejecting AI slop and the corrected second round.
- [Pix webhook example](examples/pix-webhook-example.md) — illustrative Brazil bonus example: verify, deduplicate and confirm a Pix payment webhook.
- [Avoid destructive database migrations](docs/avoid-destructive-migrations.md) — expand-contract instead of dropping your way into downtime.
- [Baileys reconnect without a new QR code](docs/baileys-reconnect-without-qr.md) — Brazil bonus guide: persist the session and reconnect with backoff.

## Contributing

This repo grows with the community. If you solved a problem other developers also have, turn it into a skill and send a PR. The [create-skill](skills/create-skill/SKILL.md) skill walks you through this repo's standard. Universal skills in English are the priority; Portuguese Brazil-specific skills are welcome as a bonus.

Step by step in [CONTRIBUTING.md](CONTRIBUTING.md). Issues labeled `good first issue` are the best starting point.

Short rules: original content, actually tested, no secrets anywhere.

## License

[MIT](LICENSE). Use, copy and adapt.
