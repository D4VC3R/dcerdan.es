# Guidelines for contributors and AI agents

These rules apply to everyone who changes this repository, people and AI agents alike.

## Workflow

1. **Every change starts with an issue** that says what and why. Small fixes too.
2. **One short-lived branch per issue**, created from `main` and named `<type>/<short-description>`, for example `feat/achievement-toast` or `fix/stack-item-name`.
3. **Open a pull request** against `main` that links the issue (`Closes #12`). It must pass CI: formatting, lint, type check, tests and build.
4. **Squash and merge.** Each pull request becomes one commit on `main`, and the branch is deleted.
5. **Never push to `main`.** It is protected and only accepts merged pull requests.

## Commits and pull requests

- Commit messages and pull request titles follow [Conventional Commits](https://www.conventionalcommits.org/): `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `ci:`, with an optional scope, as in `feat(avatar): add a greeting for the stack page`.
- Write them in English, in the imperative, with the subject under 72 characters. The body explains why.
- Work done with an AI agent keeps its `Co-Authored-By` trailer. Being open about how the code was written is part of the project.

## Code

- **Language:** code and identifiers in English. Comments and the notes in `docs/` are in Spanish, like the rest of the codebase.
- **Before opening a pull request,** run `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`.
- **Tests:** pure logic gets a test next to it (`*.test.ts`); components are tested by accessible role (`*.test.tsx`). A bug fix comes with the test that would have caught it.
- **Architecture:** each feature keeps its logic in a pure module and its React glue apart. Layers go `pages → content → layout → ui → art/lib`; a lower layer never imports a higher one.
- **Content-Security-Policy:** if the inline script in `index.html` changes, recalculate its hash with `pnpm csp-hash` and update `docs/content-security-policy.md` and the server.

## Releases and deployment

- Versions follow [Semantic Versioning](https://semver.org/) and are published as GitHub releases.
- Only the owner deploys to the server. Agents never touch the server or production configuration.
