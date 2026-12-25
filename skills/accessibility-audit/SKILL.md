---
name: accessibility-audit
description: Audit and fix web accessibility against WCAG 2.2 AA — keyboard navigation, focus management, semantic HTML, ARIA, color contrast, forms, images, modals, and screen-reader behavior. Use when asked to make a site/app accessible, fix a11y issues, run axe/Lighthouse accessibility checks, review a UI for WCAG compliance, or before shipping a public-facing page. Do not use for native mobile accessibility APIs, PDF/document remediation, or legal compliance certification — this finds and fixes code-level barriers, it does not certify conformance.
license: MIT
---

# Accessibility Audit

Find barriers that block real users, fix them at the source, and prove the fix.
Automated tools catch roughly a third of issues; the rest needs keyboard and
screen-reader passes. Never report "accessible" from a tool score alone.

## Workflow

1. **Scope.** List the pages/flows to audit (entry, auth, checkout, settings —
   prioritize task completion over marketing pages). Note the target: WCAG 2.2 AA
   unless told otherwise. Record browser, viewport, and assistive tech used.
2. **Automated pass.** Run axe-core (or Lighthouse a11y) on each page in its
   real states: empty, loaded, error, modal open, menu expanded. A closed modal
   audits nothing. Save the raw report before changing code.
3. **Keyboard pass.** Unplug the mouse mentally: Tab through the whole flow.
   Check visible focus at every stop, logical order (DOM order, not visual
   hacks), no keyboard traps, Esc closes overlays, Enter/Space activate
   controls, arrow keys work in menus/tabs/listboxes. Skip link reaches main.
4. **Screen-reader pass.** With NVDA/JAWS (Windows) or VoiceOver (macOS):
   navigate by headings, landmarks, and links; submit forms with errors;
   trigger toasts/alerts. Every control must announce name, role, and state.
5. **Visual pass.** 200% zoom and 320px width without horizontal scroll or
   clipped content (1.4.10 Reflow). Text contrast ≥ 4.5:1 (≥ 3:1 large text,
   UI components, focus indicators). Nothing conveyed by color alone.
6. **Fix in priority order.** Blockers first (cannot complete task), then
   major (wrong/missing announcements), then minor (redundant ARIA, verbosity).
   Prefer native elements over ARIA retrofits: `<button>` beats
   `<div role="button" tabindex="0">` plus key handlers.
7. **Re-verify each fix** in the state where it failed, then re-run the
   automated pass to confirm zero new violations.

## Checklist (WCAG 2.2 AA, code-level)

- [ ] Images: meaningful `alt`; decorative `alt=""`; icon-only buttons have
      `aria-label`; complex charts have a text summary or data table.
- [ ] Structure: one `<h1>`, headings nested without skipping for styling,
      landmarks (`header/nav/main/footer`), lists marked up as lists.
- [ ] Forms: every input has a persistent visible `<label>` (placeholder is
      not a label); errors identified in text, linked via `aria-describedby`,
      and summarized with focus moved to the summary on submit (3.3.1, 3.3.3);
      `autocomplete` on name/email/address fields (1.3.5); no redundant
      re-entry of known data (3.3.7).
- [ ] Focus: visible indicator never removed without replacement (2.4.7);
      focus not obscured by sticky headers/footers (2.4.11); modals trap
      focus, return it to the opener on close, and set `aria-modal` or use
      native `<dialog>`; route changes move focus to the new heading.
- [ ] Targets: interactive targets ≥ 24×24 CSS px or adequately spaced (2.5.8).
- [ ] Motion/media: `prefers-reduced-motion` respected; no autoplay audio;
      captions for video, transcripts for audio-only; nothing flashes > 3/s.
- [ ] Dynamic content: toasts/status use `role="status"` or `aria-live="polite"`;
      urgent errors `role="alert"`; loading states announced, not just spinners.
- [ ] Language: `<html lang>` set and correct; page `<title>` unique/descriptive.
- [ ] Authentication: no cognitive-function test without an alternative
      (paste allowed in password fields, 3.3.8).

## Concrete examples

Icon button — before/after:

```html
<!-- ✗ no accessible name, not focusable, no keyboard handler -->
<div class="icon-btn" onclick="save()"><svg>…</svg></div>
<!-- ✓ native button, named, focusable, Enter/Space free -->
<button type="button" aria-label="Save draft"><svg aria-hidden="true">…</svg></button>
```

Form error wiring:

```html
<label for="email">Email</label>
<input id="email" type="email" autocomplete="email"
       aria-invalid="true" aria-describedby="email-err">
<p id="email-err">Enter an email like name@example.com</p>
```

Contrast check: `#777` on white = 4.48:1 → fails AA for body text; `#767676`
= 4.54:1 → passes. Measure the actual rendered colors, including opacity and
hover/disabled states (disabled is exempt; hover is not).

## Anti-patterns

- `outline: none` with no replacement focus style.
- ARIA first: `role="button"` on a div, `aria-label` overriding visible text
  (breaks voice control, 2.5.3), redundant roles (`<button role="button">`).
- Positive `tabindex` values to "fix" order — fix the DOM instead.
- `aria-hidden="true"` on focusable elements or their ancestors.
- Click-only handlers (`onClick` on div/span), hover-only menus/tooltips.
- Placeholder-as-label; errors shown only as a red border.
- Accessibility overlays/widgets as a substitute for fixing markup.
- Fixing the axe report but never tabbing through the page.

## Verification / proof

Report evidence, not adjectives. For each audited flow include:

1. Tool output: axe/Lighthouse violations before → after (counts + rule IDs),
   run against the built/deployed page, not just source.
2. Keyboard trace: the task completed with keyboard only, focus visible at
   each step; note any trap or illogical jump found and fixed.
3. Screen-reader notes: browser + SR + version, and what key controls
   announced (name/role/state) for the main task and one error path.
4. Contrast numbers for text/UI pairs changed, with the ratio computed.
5. Remaining known issues with severity and WCAG criterion, explicitly —
   an honest "2 major issues left" beats a false "fully accessible".

If no screen reader is available in the environment, say so and limit claims
to automated + keyboard + code inspection.
