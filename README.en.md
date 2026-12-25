# Claude Code Skills BR

```bash
npx skills add Sal-zinho/claude-code-skills-br
```

A complete system for [Claude Code](https://claude.com/claude-code) and other coding agents: skills, agents, hooks, rules, project memory and configuration safety. It started in Brazilian Portuguese, built for how people actually ship software in Brazil, and now includes universal English skills that work anywhere.

Most skill collections are generic. This one mixes battle-tested universal workflows (git safety, performance profiling, accessibility, database migrations, debugging, tests) with the Brazil-specific stuff nobody else covers: WhatsApp bots, Pix payments, Brazilian online stores. Everything original, tested, and open for the community to contribute.

[Versão em português](README.md)

## Before and after

Illustrative example, with two common requests:

**Request:** "generate the Pix copy-and-paste code for my store and build a WhatsApp bot that answers customers"

| | Without the skill | With the skill |
|---|---|---|
| Pix | Payload assembled from memory, invented fields, wrong CRC: the bank rejects the code and you only find out testing with a customer | EMV/BR Code payload with CRC16 computed by the generator bundled in the `pix-checkout` skill, ready to validate in the banking app |
| WhatsApp | Baileys bot that loses its session on every restart and asks for a QR code again, no drop handling | Session persisted to disk, automatic reconnect with backoff, pairing that survives restarts, as the `whatsapp-baileys-bot` skill prescribes |

The difference is not the model getting smarter: it is the model stopping improvising where a real standard exists and following a tested procedure instead.

## Install

### As a plugin, everything at once

```
/plugin marketplace add Sal-zinho/claude-code-skills-br
/plugin install claude-code-skills-br@skills-br
```

Installs skills, agents and the destructive-command protection hook.

### With the skills installer

```bash
npx skills add Sal-zinho/claude-code-skills-br
```

### Manual, only what you want

```bash
git clone https://github.com/Sal-zinho/claude-code-skills-br.git
cd claude-code-skills-br
node scripts/instalar.js --listar
node scripts/instalar.js whatsapp-baileys-bot pix-checkout
node scripts/instalar.js --agentes
node scripts/instalar.js --regras
node scripts/instalar.js --tudo --agentes --regras
```

Picking a skill installs only that skill. `--tudo` selects every skill; add `--agentes` and `--regras` if you want those categories too. Both flags also work on their own.

Use `--projeto` to install into `./.claude` instead of `~/.claude`. Skills, agents and rules that already exist at the destination are skipped by default. Use `--sobrescrever` only when you want to update selected items. Then restart Claude Code and just ask normally: the right skill triggers from its description.

The skills use the open [Agent Skills](https://agentskills.io/specification) format, so they also work in other compatible agents (Codex, Copilot, Cursor and friends): install the folders you want wherever that agent documents its skills directory.

## Skills

### Universal, in English

| Skill | What it does |
|---|---|
| [git-workflow-safety](skills/git-workflow-safety/SKILL.md) | Safe git for agents: never lose work, check before destructive commands, clean branches and history |
| [performance-profiling](skills/performance-profiling/SKILL.md) | Measure first, profile the hot path, fix the real bottleneck and prove the gain |
| [accessibility-audit](skills/accessibility-audit/SKILL.md) | WCAG audit that catches real barriers: keyboard, focus, contrast, labels and screen readers |
| [database-migrations](skills/database-migrations/SKILL.md) | Zero-downtime migrations: expand-contract, backfills, locks and a rollback that actually works |

### Brazil and business

| Skill | What it does |
|---|---|
| [whatsapp-baileys-bot](skills/whatsapp-baileys-bot/SKILL.md) | WhatsApp bot with Baileys: pairing, session, commands, stickers and reconnect |
| [pix-checkout](skills/pix-checkout/SKILL.md) | Direct Pix checkout, with payload generator included |
| [loja-virtual-br](skills/loja-virtual-br/SKILL.md) | Brazilian online store with catalog, checkout and digital delivery |
| [copy-que-vende](skills/copy-que-vende/SKILL.md) | Sales copy for pages, ads, stores and WhatsApp |

### Build and fix

| Skill | What it does |
|---|---|
| [design-sem-cara-de-ia](skills/design-sem-cara-de-ia/SKILL.md) | Interfaces without the AI-template look |
| [depuracao-sistematica](skills/depuracao-sistematica/SKILL.md) | Find the root cause before fixing |
| [testes-que-importam](skills/testes-que-importam/SKILL.md) | Tests that catch real bugs |
| [supabase-rls](skills/supabase-rls/SKILL.md) | Supabase Row Level Security done right |
| [sql-e-dados](skills/sql-e-dados/SKILL.md) | Data modeling, queries and migrations without pain |
| [deploy-vercel](skills/deploy-vercel/SKILL.md) | Vercel deploys without the traps |
| [debug-windows](skills/debug-windows/SKILL.md) | PowerShell, encoding, PATH and the Windows classics |

### Validation, integrations and release

| Skill | What it does |
|---|---|
| [contrato-de-integracao](skills/contrato-de-integracao/SKILL.md) | Connect an API or webhook with a contract, failure scenarios and duplicate-effect protection |
| [diagnosticar-ci](skills/diagnosticar-ci/SKILL.md) | Find the first causal error in the pipeline and verify the fix on the right commit |
| [release-sem-surpresa](skills/release-sem-surpresa/SKILL.md) | Plan launch criteria, monitoring and rollback |
| [validar-fluxo-real](skills/validar-fluxo-real/SKILL.md) | Verify what the user actually does and confirm the result after reload or reopen |

These four are standalone and use the open [Agent Skills](https://agentskills.io/specification) format. In another compatible agent, install only the folders you want in its documented skills location. See the [evaluation scenarios](docs/avaliacao-skills-dev.md) for when each one should or should not trigger.

### Write, research and produce

| Skill | What it does |
|---|---|
| [texto-humano](skills/texto-humano/SKILL.md) | Remove the AI smell from text, keeping your voice |
| [pesquisa-na-internet](skills/pesquisa-na-internet/SKILL.md) | Research with verified sources and exact numbers |
| [video-tiktok](skills/video-tiktok/SKILL.md) | Vertical video with Portuguese narration and captions |
| [commit-ptbr](skills/commit-ptbr/SKILL.md) | Commits and PRs in Portuguese |
| [readme-ptbr](skills/readme-ptbr/SKILL.md) | READMEs that work and attract contributors |

### Meta

| Skill | What it does |
|---|---|
| [criar-skill](skills/criar-skill/SKILL.md) | Create a new skill to the official standard, with a description that triggers right |
| [economia-de-contexto](skills/economia-de-contexto/SKILL.md) | Spend less context and tokens without losing quality |

## Agents

| Agent | What it does |
|---|---|
| [planejador](agents/planejador.md) | Executable plan before a big task |
| [revisor-de-codigo](agents/revisor-de-codigo.md) | Review focused on real bugs |
| [revisor-de-seguranca](agents/revisor-de-seguranca.md) | Secret leaks, auth and RLS before publishing |

## System

- **Rules** in [`rules/`](rules/comum.md): always-on standards, common plus TypeScript and Python. Install only what you use.
- **Project memory** in [`memory/`](memory/README.md): decisions, lessons and state in versioned Markdown, so the next session does not start from zero.
- **Hooks** in [`hooks/`](hooks/README.md): destructive-command protection, lint on edit, done notification.
- **Security** in [`security/`](security/README.md): scans your configuration for exposed secrets and dangerous hooks.
- **Templates** in [`templates/`](templates/SKILL.template.md): new skill and project `CLAUDE.md` ready to copy.

The cycle the system encourages: plan, test, implement, review, verify, remember, improve. Each piece works alone; together they become the default way of working.

## Contributing

This repo grows with the community. If you solved a problem other developers also have, turn it into a skill and send a PR. The [criar-skill](skills/criar-skill/SKILL.md) skill walks you through this repo's standard. English universal skills are welcome too.

Step by step in [CONTRIBUTING.md](CONTRIBUTING.md). Issues labeled `good first issue` are the best starting point.

Short rules: original content, actually tested, no secrets anywhere.

## License

[MIT](LICENSE). Use, copy and adapt.
