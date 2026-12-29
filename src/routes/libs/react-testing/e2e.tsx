import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/react-testing/e2e')({
	component: Page,
})

/** Read from `E2E_PROJECTS` in `e2e/config.js` and the README table. */
const projects = [
	{
		default: '0',
		description: 'test:e2e:smoke: the local target, every pull request',
		name: 'local-smoke',
		type: 'the @smoke cases',
	},
	{
		default: '0',
		description: "test:e2e: the API's local target and the built sites",
		name: 'local',
		type: 'every case',
	},
	{
		default: '0',
		description: 'test:smoke: the stage of API_URL',
		name: 'stage-smoke',
		type: 'the @smoke cases',
	},
	{
		default: '1',
		description: 'test:e2e:full: the stage of API_URL',
		name: 'stage-full',
		type: 'every case',
	},
]

/** Read from `PlaywrightE2eConfigOptions` in `e2e/config.d.ts`. */
const options = [
	{
		description: 'The app whose site the browser opens',
		name: 'app',
		required: true,
		type: 'string',
	},
	{
		description: 'The base locale: the tests read its messages',
		name: 'locale',
		required: true,
		type: 'string',
	},
	{
		description: "The API's folder and script, and each site's folder",
		name: 'localTarget',
		required: true,
		type: '{ api, sites }',
	},
	{
		description: 'The only writes the browser may send in prd',
		name: 'productionWriteRoutes',
		required: true,
		type: 'readonly string[]',
	},
	{
		description: "The app's folder, or the config's import.meta.url",
		name: 'root',
		required: true,
		type: 'string',
	},
	{
		description: '.env files read under the shell, relative to root',
		name: 'environmentFiles',
		type: 'readonly string[]',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Testing</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					E2E suite
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					A web app's E2E suite in Playwright, over the same test audience as
					the API's. One file per page route, two targets.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Config</h2>
				<CodeBlock
					code={`// playwright.config.ts
import { playwrightE2eConfig } from '@turystack/react-testing/e2e/config'

import { PRODUCTION_WRITE_ROUTES } from '@acme/oauth-clients/e2e'

export default playwrightE2eConfig({
  app: 'console',                 // the site the browser opens: CONSOLE_ORIGIN (AUTH_APP_URL for auth)
  environmentFiles: ['../../.env'],
  locale: 'en-US',                // the base locale: the tests read its messages
  localTarget: {
    api: { folder: '../api', script: 'e2e:serve' },   // the API's own local target
    sites: { auth: '../auth', console: '.' },          // each built dist/, behind vite preview
  },
  productionWriteRoutes: PRODUCTION_WRITE_ROUTES,
  root: import.meta.url,
})`}
					filename="playwright.config.ts"
					language="ts"
				/>
				<PropsTable props={options} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					@playwright/test is an optional peer: install it in the app, at
					1.65.0.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Projects</h2>
				<p className="max-w-3xl text-muted-foreground">
					The default column is the retry count. A run with both targets, or
					none, fails before anything starts.
				</p>
				<PropsTable props={projects} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">@smoke</h2>
				<p className="max-w-3xl text-muted-foreground">
					Only the most critical cases carry the Playwright tag @smoke, on the
					case itself. local-smoke and stage-smoke run only those.
				</p>
				<CodeBlock
					code={`// e2e/settings/profile.e2e.test.ts, for routes/_app/settings/profile.tsx
import { expect, test } from '@turystack/react-testing/e2e'

test('signs in, and lands on their profile', { tag: '@smoke' }, async ({ page, tenant }) => { /* … */ })
test('saves a new name', async ({ page, tenant }) => { /* … */ })`}
					filename="e2e/settings/profile.e2e.test.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					tenant is the file's own organization and owner, named by its path. In
					prd a case that writes is runIf(outsideProduction()).
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The run on the page
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Every request the page sends to the API carries x-test-run-id and
					x-api-key: what it creates is the run's.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Only toward the API's origin, never a site's. The stage's CORS and
					edge must let both headers through.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Operators</h2>
				<p className="max-w-3xl text-muted-foreground">
					signInOperator has the test audience hand the run a platform operator
					who completes the page's sign-in. On every target.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					With keys, they hold only those: a screen proves it refuses who lacks
					one. Another key set needs another label.
				</p>
				<CodeBlock
					code={`test('lists every organization', async ({ page, run }) => {
  await page.goto('/')
  await signInOperator(page, { run })   // POST /test/runs/{run_id}/operators
})

test('hides the users to who cannot read them', async ({ page, run }) => {
  await page.goto('/')
  await signInOperator(page, {
    keys: ['backoffice:organization.read'], // and no other
    label: 'no-user-read',
    run,
  })
})`}
					filename="e2e/organizations/index.e2e.test.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The targets</h2>
				<p className="max-w-3xl text-muted-foreground">
					local starts the API's e2e:serve and vite preview of each built site,
					on free ports. Build the sites first.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A stage reads API_URL, TEST_API_KEY, STAGE and each site's address:
					the shell first, then environmentFiles.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The setup reads the app's /config.json and refuses a site that calls
					another API or sits in another stage.
				</p>
			</section>
		</div>
	)
}
