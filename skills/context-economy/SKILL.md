---
name: context-economy
description: Works while spending less context and fewer tokens without losing quality, with direct answers and right-sized file reading. Use when the user asks for token savings, a short answer, a long session, context overflowing, or work on a large project.
license: MIT
---

# Context economy

Context is a budget. Spending it well means reading what is needed, answering what is needed, and keeping the rest outside the conversation.

## Answers

- Start with the answer or the result. Context and explanation come after, only if they help decide.
- Cut empty openings, repetition of the request, and summaries of what was just said.
- A list when it is a list, a sentence when it is a sentence. Heavy formatting for simple content wastes tokens and patience.
- Code shown is the part that changes, not the whole file back again.

## Reading a project

- Search before reading: searching by name, symbol, or text finds the right file without opening ten wrong ones.
- Read the relevant section, not the whole thousand-line file when the answer is in thirty lines.
- Generated files, dependencies, and builds are not read: `node_modules`, `dist`, lockfiles, and minified files stay out, except for specific investigation into them.
- Long command output goes in filtered: count it, summarize it, show only the error. A whole log pasted into context is the most common waste.

## Long sessions

- An important decision goes into a project file, not only into the conversation. Conversations get compacted and forget; files stay.
- A new, unrelated task calls for a new session. Carrying the history of three topics into the fourth costs and confuses.
- Before compacting or wrapping up, leave a short summary of the state: what was done, what is missing, where everything is.
- A good skill is structural economy: specialized instructions only enter the context when the task asks for them, instead of living in the prompt all the time.

## What not to economize on

- Verification. Skipping tests and checks to save tokens gets expensive when the error shows up in production.
- Precision in numbers, names, and paths. A short, wrong answer is the most expensive of all.
- A question that avoids rework. One right question saves an hour down the wrong path.

## Final checklist

- [ ] Direct answer, no empty opening or repetition
- [ ] Only the necessary files and sections were read
- [ ] Important decisions recorded in a file
- [ ] Verification was not cut in the name of economy
