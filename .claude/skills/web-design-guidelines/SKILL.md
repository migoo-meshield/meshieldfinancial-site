---
name: web-design-guidelines
description: Review UI code for Web Interface Guidelines compliance. Use when asked to "review my UI", "check accessibility", "audit design", "review UX", or "check my site against best practices".
metadata:
  author: vercel (local copy, pinned)
  version: "1.0.0-pinned"
  argument-hint: <file-or-pattern>
---

# Web Interface Guidelines (pinned copy)

Review files for compliance with Vercel's Web Interface Guidelines.

## How It Works

1. Read the rules in `rules.md`, next to this file. It is a fixed copy. Do not fetch the rules from the internet.
2. Read the files or pattern the user gave. If none were given, ask which files to review.
3. Check the files against every rule in `rules.md`.
4. Report findings in the terse `file:line` format described in `rules.md`. Report only. Do not edit files unless the user asks for the fixes.

## Notes for ME Shield pages

- The portals are plain HTML/CSS/JS, so ignore the React/Next.js-only rules (`<Link>`, hydration, `useEffect`) and apply the rest.
- Check both light and dark themes, phone width, keyboard focus, form labels and `aria-label`s, and Haitian Creole text (`lang`, `translate="no"` on brand names).

## Provenance

- Original skill: https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines (commit 1a2c79d4e6c4a2283dc2c614b6538cbe1ed5ca62, MIT).
- `rules.md`: https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md, copied on 2026-11-20 (commit not recorded because the GitHub API was not reachable, sha256 d246b026f4f29b58...). MIT, Copyright (c) 2025 Vercel Labs.
- One change from upstream: the original SKILL.md tells the agent to fetch the rules from the `main` branch on every review. That makes whatever is on that branch tomorrow into instructions with no review, so the rules are kept here instead. To update them, compare the new file with `rules.md` first, then replace it.
