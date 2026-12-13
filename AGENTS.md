# Design Consistency Rules

1. Always follow the existing design system.
2. Never introduce new colors, fonts or typography scales without approval.
3. Reuse existing UI components whenever possible.
4. Follow the established spacing and container system.
5. Maintain consistent button, card and form styling.
6. Keep border radii and shadows consistent.
7. Follow existing responsive design conventions.
8. Reuse established animation patterns and timing.
9. Do not redesign existing components when implementing unrelated sections.
10. Before creating a new component, inspect whether an equivalent component already exists.

## Frontend Code Simplicity Rules

### 1. Keep Tailwind Classes Minimal
- Use only the Tailwind classes necessary to achieve the intended design.
- Avoid unnecessary utility classes and excessive class combinations.
- Do not add accessibility, animation, or interaction utilities unless they serve a specific requirement.
- Prefer readable, short className strings.

### 2. Avoid Unnecessary Classes
Do not automatically add:
- `focus-visible:*`
- `motion-reduce:*`
- `active:*`
- `group-focus:*`
- `focus-within:*`
- `outline-*`
- `ring-*`
- `transition-all`
- `will-change-*`
- Excessive opacity and hover combinations.

Only use these when explicitly needed for the component's functionality or accessibility.

### 3. Accessibility
- Keep semantic HTML elements.
- Use appropriate `aria-label` when necessary.
- Do not sacrifice essential keyboard accessibility.
- Avoid redundant ARIA attributes.

### 4. Styling Philosophy
- Prioritize clean, minimal, maintainable code.
- Avoid overengineering simple components.
- Use existing project design tokens and color variables.
- Do not introduce unnecessary design patterns.
- Prefer simple hover effects over complicated interaction styling.

### 5. Code Quality
- Write code as an experienced frontend developer would.
- Keep components readable and straightforward.
- Do not add code just to make components appear more sophisticated.
- Every Tailwind class must have a clear purpose.

## Before Implementation

- Inspect the existing design tokens.
- Review relevant reusable components.
- Understand the page's existing visual hierarchy.
- Identify the design patterns to reuse.
- Make only the changes required by the task.

## After Implementation

- Check typography consistency.
- Check spacing consistency.
- Check color consistency.
- Check responsive behavior.
- Check that existing components have not been unnecessarily modified.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
