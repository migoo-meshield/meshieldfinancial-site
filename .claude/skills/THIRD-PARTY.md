# Third-party skills installed here

Reviewed with skill-inspector (SkillSpector static scan + manual source read) before install. Verdict for both: CAUTION, install with the rules below.

| Skill folders | Source | Commit | License |
|---|---|---|---|
| hyperframes, hyperframes-cli, hyperframes-registry, media-use | https://github.com/heygen-com/hyperframes (plugin version 0.9.65) | cb2b51525effe2947bf8d3d38d870174a24e05d3 | Apache-2.0 |
| impeccable | https://github.com/pbakaus/impeccable (skill version 4.9.2) | d41d9860b0094dcb68030657da63461212835aaa | Apache-2.0 |
| security-audit | https://github.com/cloudflare/security-audit-skill (skills/security-audit, no test files) | c1c8a8c1471069fb0e188eeaff69b8e8db6564a8 | MIT |
| caveman (core skill only) | https://github.com/JuliusBrussee/caveman (skills/caveman/SKILL.md) | b89752f6bca5a26bfde8b019813554241800ca99 | Apache-2.0 |
| web-design-guidelines | https://github.com/vercel-labs/agent-skills (skills/web-design-guidelines), rules from https://github.com/vercel-labs/web-interface-guidelines | 1a2c79d4e6c4a2283dc2c614b6538cbe1ed5ca62 | MIT |
| cinematic-film (Cinematic Skill 1.0.1) | https://github.com/Moh4696/cinematic-skill (skills/cinematic-film + LICENSE; publisher exploraX) | bf435561c6203f90f971300efe952b68b5ec3417 | MIT |

Not installed on purpose: HyperFrames `reverse-any-video` and `style-sampling` (HyperFrames Pro), `figma`, `slideshow`, `remotion-to-hyperframes`; Impeccable's plugin hooks.

## Rules

- **Telemetry stays off.** `.claude/settings.json` sets `HYPERFRAMES_NO_TELEMETRY=1` and `DO_NOT_TRACK=1`. Do not remove them.
- **Do not sign in to HeyGen** (`~/.hyperframes/credentials`) unless Migoo asks for it.
- **API keys** (ElevenLabs, Gemini) live in the environment only, never in chat, files or commits.
- **No Impeccable hooks.** Do not run `/impeccable hooks on`. The skill's commands (polish, audit, critique, ...) are fine. The first use of `scripts/impeccable` downloads a native engine from GitHub Releases, checked against `engine-checksums.txt`.
- **`npx hyperframes` is not version-pinned** by the skill and fetches from npm on each run. Prefer `npx hyperframes@0.9.65` when you control the command. Needs Node 22+ and FFmpeg.
- Background music may download a ~300 MB model on first use and runs as a detached process. Say so before starting it.
- Nothing is posted or sent from a rendered video without Migoo's approval.
- **web-design-guidelines (Nov 20):** SkillSpector scored it 0/100 (SAFE, no findings); verdict after the manual read: APPROVE with one change. The original skill fetches its rules from a `main` branch URL on every run, which would turn unreviewed future text into instructions, so the installed copy reads a pinned `rules.md` and makes no network request. It reports findings and edits nothing unless asked.
- **security-audit (Nov 20):** SkillSpector --no-llm scored it 100/100 (DO_NOT_INSTALL, partial coverage 75%), but all 14 findings are false positives: 8 are prose in the guides that describe what to look for ("delete memory", `credentials.json`, "keychain", "world-writable"), 3 are `/etc/passwd` path-traversal fixtures in test files (test files were not copied), 3+ are "referenced artifact partial" notes. Manual read: no network, no shell/exec, no env access, no invisible characters; the two `.cjs` validators only use `fs`/`path`/`util`. Verdict: APPROVE. Use guidance mode by default; run the full six-phase audit (many sub-agents, costs tokens) only when Migoo asks for it. Never install with `npx skills add` (pulls latest); update by comparing the new commit first.
- **caveman (Nov 23):** SkillSpector --no-llm scored the skill folder 0/100 (SAFE, 0 findings, 100% coverage); manual read: plain style instructions, no commands, no network. Installed as the one skill only. NOT installed: the Claude Code plugin (its manifest adds SessionStart, SubagentStart and UserPromptSubmit hooks that run Node scripts) and the other skills/commands (compress, stats, learn, proxy, etc.). Never run `claude plugin install caveman@caveman` or `/caveman-compress` on CLAUDE.md. The skill only shortens what Claude writes (output tokens); it does not shrink what Claude reads.
- **cinematic-film (Dec 5):** installed because Migoo asked. Manual source read of every script (no SkillSpector run): MIT, publisher exploraX, 1.0.1, commit bf43556. Network only to commons.wikimedia.org (photos, licence recorded, non-free refused), cdn.jsdelivr.net (map boundaries) and raw.githubusercontent.com/google/fonts (Bebas Neue, Homemade Apple); `subprocess` only runs ffmpeg/ffprobe/espeak-ng/say and the optional `tts_say.py --cmd` the user passes; no telemetry, no keys, no memory stored outside the repo, no invisible characters. Installed as a pinned copy (`.claude/skills/cinematic-film/PINNED.txt`), NOT with `npx skills add` or the plugin marketplace (both pull the latest, unpinned). Update only by reading the new diff first. Python packages live in a venv outside the repos: `python3 -m venv ~/.venvs/cinematic && ~/.venvs/cinematic/bin/pip install -r .claude/skills/cinematic-film/requirements.txt` (skia-python, numpy, pillow, scipy; copy of the list: `.claude/skills/cinematic-film/requirements.txt`). Needs ffmpeg and, for a scratch voice on Linux, `apt-get install espeak-ng libegl1`. Run `scripts/check_setup.py` first.
