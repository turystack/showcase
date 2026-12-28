/**
 * What the hero's "Copy onboarding prompt" puts on the clipboard: a guide a
 * person pastes into an AI coding session, so the agent creates the project
 * and hands the session to the harness skill.
 *
 * Every command here is the CLI's own: `create` on the published packages,
 * `--yes` with `--locales` (skills install by default), and the steps `create`
 * prints when it finishes, plus `infra:local`: the API and the seed refuse to
 * boot without the local event bus it creates.
 */
export const ONBOARDING_PROMPT = `You are starting a new Turystack project with me. Follow these steps in order.

1. Check the prerequisites: Node 24 or newer, pnpm, and Docker running. If one is missing, tell me what and stop.

2. Ask me two things in one message, each with your recommended answer:
   - the project name (lowercase, used as the folder and the package scope);
   - the locales the apps ship, the first being the base (en, pt-br, es; default en).

3. Create the project:
   npx @turystack/cli create <name> --yes --locales <locales>
   This also installs the Turystack skills into <name>/.claude/skills.

4. Bring it up and confirm it runs:
   cd <name>
   pnpm docker:up
   pnpm build
   pnpm infra:local
   pnpm database:migrate && pnpm database:seed
   pnpm dev
   Each app answers at http://<app>.<name>.localhost:1356.

5. Open the turystack-harness skill before any other skill, on this and on every request after it. It asks one question, what changes, and its first message says the path it took and why, so I can correct it.

6. A new project has one step before the path: writing the docs in blueprint/content with me, from the words we use to the rules of the first feature. Fill only what we are about to build, and leave what I did not decide marked, never guessed.

7. Then follow the path of the product: docs, contract, mocks and screens change together in our conversation, and I use the screens with pnpm design, with no real API. Write no backend before I validate them and approve the task list.

8. Ask the way the harness asks: in rounds, numbered questions, each with your recommended answer. Never ask me what you can read from the disk.

9. Run pnpm gate before calling any step done and show me the result. On a fresh project it stays red until the docs are written and the board has its tasks; say which checks fail and why.`
