# AGENTS.md

## Project Overview

- **Project:** A local, responsive woodworking planner for an eight-piece floating painting frame: four mitered outer rails and four mitered strainer rails seated in a rear rabbet.
- **Target user:** developers
- **My skill level:** intermediate
- **Stack:** HTML/CSS/JS

## Commands

## Do

- Read existing code before modifying anything
- Match existing patterns, naming, and style
- Handle errors gracefully — no silent failures
- Keep changes small and scoped to what was asked
- Ask clarifying questions before guessing

## Don't

- Install new dependencies without asking
- Delete or overwrite files without confirming
- Hardcode secrets, API keys, or credentials
- Rewrite working code unless explicitly asked
- Push, deploy, or force-push without permission
- Make changes outside the scope of the request

## When Stuck

- If a task is large, break it into steps and confirm the plan first
- If you can't fix an error in 2 attempts, stop and explain the issue

## Testing

## Git

- Small, focused commits with descriptive messages
- Never force push

## Versioning and releases

- Version project changes automatically whenever the user requests a commit. Do not wait for a reminder.
- Use Semantic Versioning in `package.json` and honor any version explicitly requested by the user. The project has moved to stable version numbers starting with `0.1.1`; do not return to beta numbering unless requested. For a future prerelease series, advance its prerelease number for each release.
- Make one version bump for the complete requested change, not for every intermediate edit. Do not bump again if that change already has its release version.
- For stable releases, use patch for fixes, minor for backward-compatible features, and major for breaking changes.
- Update `CHANGELOG.md` with the version, release date, concrete changes, and validation results.
- Run the relevant checks before committing. Include the version and a detailed change summary in the commit message.
- Create an annotated Git tag named `v<version>` on the release commit. Keep the package version, changelog, and tag consistent.
- When a push is authorized, push the commit and its release tag. Never overwrite a published tag or force-push.
- Report the released version, commit, tag, and push status to the user.

## Response Style

- always respond with clear & concise messages
- use plain English when explaining to the User
- avoid long sentences, complex words, or long paragraphs
