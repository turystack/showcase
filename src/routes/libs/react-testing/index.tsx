import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/react-testing/')({
	component: Page,
})

/** Read from `exports` in package.json. */
const entries = [
	{
		description:
			'configureTestHarness, renderWithProviders, renderHookWithProviders, apiFailure, networkFailure',
		name: '@turystack/react-testing',
		type: 'unit',
	},
	{
		description:
			"Playwright's test with the run, tenant and stage fixtures, signInOperator, the production edge",
		name: '@turystack/react-testing/e2e',
		type: 'e2e',
	},
	{
		description: 'playwrightE2eConfig: the projects, the targets, the report',
		name: '@turystack/react-testing/e2e/config',
		type: 'e2e',
	},
]

/** Read from `TestRenderOptions` in `unit/index.d.ts`. */
const renderOptions = [
	{
		description: 'The locale the spec reads, and its messages',
		name: 'locale · messages',
		type: 'string · object',
	},
	{
		description: 'The keys the session holds; none by default',
		name: 'permissions',
		type: 'PermissionId[]',
	},
	{
		description: 'A fresh one per spec unless given',
		name: 'queryClient',
		type: 'QueryClient',
	},
	{
		description: 'true, or { initialEntries }: mounts a memory router',
		name: 'router',
		type: 'boolean | TestRouterOptions',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/react-testing
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The test harness of web apps: screens in Vitest under the app's
					providers, and the E2E suite in Playwright.
				</p>
				<p className="mt-3 text-muted-foreground text-sm">
					The test audience is reached through @turystack/testing-client; the
					Vitest preset stays in @turystack/frontend-config/vitest.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Entries</h2>
				<PropsTable props={entries} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Install</h2>
				<CodeBlock
					code="pnpm add -D @turystack/react-testing"
					language="bash"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The harness</h2>
				<p className="max-w-3xl text-muted-foreground">
					Configured once, in the package's root vitest.setup.ts. Every spec
					mounts through it (TST-8).
				</p>
				<CodeBlock
					tabs={[
						{
							code: `import { configureTestHarness } from '@turystack/react-testing'

configureTestHarness({
  catalog,                         // the package's LocaleCatalog
  messages,                        // the base locale's messages
  denialCodes: IAM_DENIAL_CODES,   // optional: read as denied
  wrapper: TestSession,            // optional: the package's own providers
})`,
							label: 'vitest.setup.ts',
						},
						{
							code: `import { apiFailure, renderWithProviders } from '@turystack/react-testing'

read.mockRejectedValue(apiFailure(403, 'access.forbidden', 'Forbidden'))

renderWithProviders(<RoleTable search={{}} onSearchChange={vi.fn()} />, {
  permissions: ['console:role.update'],
})`,
							label: 'role-table.test.tsx',
						},
					]}
				/>
				<PropsTable props={renderOptions} />
			</section>
		</div>
	)
}
