# 10 - Expo docs link

Fixed the Expo docs link in `AGENTS.md`, which pointed to v56 while the project uses Expo 58.
AI tools read that link before writing code, so the wrong version could lead to outdated code.

## Prompt

`AGENTS.md` tells AI tools to read the Expo docs for a specific version. Make that version match the one this project uses.

1. Read the major version of `expo` in `package.json`.
2. Compare it with the version in the docs link in `AGENTS.md`, which looks like `https://docs.expo.dev/versions/v56.0.0/`.
3. If they differ, change the link to the project's major version, for example `https://docs.expo.dev/versions/v58.0.0/`. Check that the new page exists.
4. Search `README.md` and `.claude/skills` for other links to the wrong version, and fix those too.

Do not change the Expo version itself. Do not commit. Report the old link and the new link.
