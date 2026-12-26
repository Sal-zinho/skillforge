---
name: create-skill
description: Creates a new skill for Claude Code following the official standard, with a description that triggers correctly and tested content. Use when the user asks to create, improve, or review a skill, turn a repeated workflow into a skill, or contribute to this repository.
license: MIT
---

# Creating a skill that works

A good skill is packaged procedural knowledge: Claude always reads the description, reads the body only when the task matches, and reads supporting files only when needed. Writing with those three layers in mind is what separates a useful skill from text dumped in a folder.

## How Claude understands a skill

1. **Catalog:** the name and description of every installed skill are in context from the start, at low cost. That is all Claude sees before deciding.
2. **Activation:** when a request matches the description, the entire body of `SKILL.md` enters the context. Recommended body size: up to about 500 lines.
3. **Resources:** scripts, references, and templates inside the folder are only opened or run when the body points to them. A script runs outside the context; only its output comes back.

Practical consequence: the description is the search key. A vague description means a skill that never triggers, or that triggers at the wrong time.

## Step by step

1. **Define the job in one sentence:** who asks, in what situation, and what a good result looks like. A skill that solves three different jobs becomes three skills.
2. **Write the description first**, in the third person, saying what it does and when to use it, with the words people actually type, including errors and slang from the topic. Maximum of 1024 characters.
3. **Short name in lowercase with hyphens**, matching the folder name, at most 64 characters.
4. **Direct body:** when to use it, prerequisites, step by step with exact commands, real pitfalls, and a final checklist. Instructions Claude would already follow without the skill are dead weight; the value lies in what is specific, counterintuitive, or easy to get wrong.
5. **Heavy detail goes in `references/`**, ready-made templates in `assets/`, and deterministic, repetitive work becomes `scripts/`. The body points to them at the right time.
6. **Test with real requests:** at least three phrases that should trigger the skill and two that should not. Adjust the description until all five behave correctly.
7. **Use it for real once** before publishing. An untested skill is a hypothesis, and this repo's contribution checklist asks for a report of the test.

## Valid frontmatter

```yaml
---
name: skill-name
description: What it does and when to use it, in the third person, with the terms people type.
license: MIT
---
```

Fields accepted by the standard: `name`, `description`, `license`, `compatibility`, `metadata`, and `allowed-tools`. An invented field can fail validation.

## Pitfalls

- **A description that is just a title.** "Deploy skill" triggers nothing. State the situation, the error, and the typical request.
- **Encyclopedia body.** Everything the model already knows wastes context. Cut until only what changes behavior remains.
- **Copying someone else's skill and swapping words.** Besides being wrong, it is detectable and burns your reputation in the ecosystem. Write from your own experience; structure can inspire, content must not be copied.
- **Unreadable script.** A skill runs with the permissions of whoever installed it. Your script needs to be legible, with no surprises, and whoever installs it should be able to audit it in minutes.

## Final checklist

- [ ] Description with what it does, when to use it, and real search terms
- [ ] Lean body, with pitfalls and a checklist
- [ ] Three requests that trigger it and two that do not, tested
- [ ] Original content, used for real before publishing
