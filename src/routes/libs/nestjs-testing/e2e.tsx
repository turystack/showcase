import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-testing/e2e')({
	component: Page,
})

/** Read from `src/e2e/execution.ts`, `api-client.ts`, `smoke.ts`, `eventually.ts` and `use-tenant.ts`. */
const helpers = [
	{
		description: 'The API of the target; names the run on product routes',
		name: 'apiClient()',
		type: 'ApiClient',
	},
	{
		description:
			"A generated SDK's config: the target, returns result, the bearer, testFetch",
		name: 'e2eSdk(session?)',
		type: 'E2eSdkConfig',
	},
	{
		description: "fetch with the run's headers on product routes",
		name: 'testFetch(input, init?)',
		type: 'Promise<Response>',
	},
	{
		description:
			'A copy with fields changed or omitted by dotted path, typed T',
		name: 'invalid(valid, change)',
		type: 'T',
	},
	{
		description:
			'The typed body of a success with that status; otherwise fails showing the error the API answered',
		name: 'expectSuccess(result, status)',
		type: 'the body',
	},
	{
		description:
			'Fails unless the SDK result is that declared failure; answers it narrowed',
		name: 'expectFailure(result, status, code?)',
		type: 'the failure',
	},
	{
		description: 'The run the global setup opened for this execution',
		name: 'testRun()',
		type: 'TestRunClient',
	},
	{
		description: "The file's own tenant, made once before its tests",
		name: 'useTenant(() => testRun())',
		type: 'TestTenant',
	},
	{
		description: 'One of the most critical cases: an it tagged smoke',
		name: 'smoke(name, test)',
		type: 'void',
	},
	{
		description: 'A case only the local database can prove',
		name: 'localOnly(name, test)',
		type: 'void',
	},
	{
		description: 'Reads an effect until it shows; never a sleep',
		name: 'eventually(read, until, options?)',
		type: 'Promise<T>',
	},
	{
		description: 'Whether the target is not prd',
		name: 'outsideProduction()',
		type: 'boolean',
	},
	{
		description: "The target's API address, key, stage and sites",
		name: 'testTarget()',
		type: 'StageTarget',
	},
]

/** Read from `TestRunClient` in `src/e2e/test-audience.client.ts`. */
const methods = [
	{
		description: 'e2e+<stage>-<run_id>-<label>@<domain>',
		name: 'address(label)',
		type: 'string',
	},
	{
		description:
			'A number of the run nobody holds, handed once per execution: +1 <area> 555-01XX, reserved for fiction',
		name: 'phone()',
		type: 'string',
	},
	{
		description: "The index-th number of the run's range (0 to 999)",
		name: 'phoneAt(index)',
		type: 'string',
	},
	{
		description: "The country of the run's numbers, as a form asks it: us",
		name: 'phoneCountry',
		type: 'string',
	},
	{
		description: 'The last message sent to the address, of one template',
		name: 'lastMessage(to, template?)',
		type: 'TestMessage | undefined',
	},
	{
		description: 'Every message sent to the address, oldest first',
		name: 'messagesTo(to)',
		type: 'TestMessage[]',
	},
	{
		description: 'Rows the run may see, by column',
		name: 'findRows(table, where)',
		type: 'TRow[]',
	},
	{
		description: 'One row of the run, read, changed or removed',
		name: 'readRow · changeRow · removeRow',
		type: 'TRow · void',
	},
	{
		description: 'Rows through the real repository, in the run',
		name: 'seed(table, rows)',
		type: 'TRow[]',
	},
	{
		description: 'A tenant of the run, through the product',
		name: 'createTenant(label)',
		type: 'TestTenant',
	},
	{
		description: 'A platform operator; keys narrows what they hold',
		name: 'createOperator(label, { keys?, transactionId? })',
		type: 'TestOperator',
	},
	{
		description: 'Rows a job wrote, so the cleanup finds them',
		name: 'track(entries)',
		type: 'void',
	},
	{
		description: 'Removes everything; a second call removes nothing',
		name: 'cleanup()',
		type: 'TestRunCleanupReport',
	},
]

/** Read from `EventuallyOptions` in `src/e2e/eventually.ts`. */
const eventuallyOptions = [
	{
		default: '15000',
		description: 'How long the effect may take to show',
		name: 'timeoutMilliseconds',
		type: 'number',
	},
	{
		default: '100',
		description: 'The first wait, doubling after each read',
		name: 'intervalMilliseconds',
		type: 'number',
	},
	{
		default: '2000',
		description: 'The longest wait between two reads',
		name: 'maximumIntervalMilliseconds',
		type: 'number',
	},
	{
		description: 'What is awaited, for the failure message',
		name: 'what',
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">E2E</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Writing a suite
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					HTTP only, as a client outside the product sees it. One file per
					controller, under e2e/, through one client.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import {
  apiClient,
  eventually,
  smoke,
  testRun,
  useTenant,
} from '@turystack/nestjs-testing/e2e'

const api = apiClient()
const tenant = useTenant(() => testRun())

smoke('signs the owner of a tenant in, and reads who they are', async () => {
  const read = await api
    .get('/api/v1/console/profile')
    .set('Authorization', \`Bearer \${token}\`)
    .expect(200)
})

it('sends the invitation to the address', async () => {
  const email = testRun().address('invitee') // e2e+<stage>-<run_id>-invitee@<domain>

  await eventually(
    () => testRun().lastMessage(email, 'iam.invitation'),
    (message) => message !== undefined,
  )
})

it('proves the phone of a sign-up', async () => {
  const phone = testRun().phone() // +1 <area> 555-01XX: a number of the run nobody holds

  await api
    .post('/api/v1/auth/sign-up:send-phone-code')
    .send({ phone, phone_country: testRun().phoneCountry, transaction_id })
    .expect(200)
  await eventually(
    () => testRun().lastMessage(phone, 'iam.code'),
    (message) => message !== undefined,
  )
})`}
					filename="e2e/console/iam/member.e2e.test.ts"
					language="ts"
				/>
				<PropsTable props={helpers} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">smoke</h2>
				<p className="max-w-3xl text-muted-foreground">
					An it tagged smoke: the only cases of a pull request and of E2E Smoke,
					after every deploy. Keep it to the most critical.
				</p>
				<CodeBlock
					code={`smoke('signs the owner in and reads who they are', async () => { … })
smoke('creates a role and reads it back', async () => { … })

// a charged card is no row: no test mark holds it
smoke.runIf(outsideProduction())('charges the card of the order', async () => { … })`}
					filename="e2e/console/iam/role.e2e.test.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					The suite writes in prd too: what it writes is is_test, and does not
					exist outside the run. A write that names no run never leaves:
					ProductionEdgeRefusal.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">A generated SDK</h2>
				<p className="max-w-3xl text-muted-foreground">
					An SDK from @turystack/openapi-sdk speaks to the target as apiClient()
					does: the run's headers on product routes, every status as a result.
				</p>
				<CodeBlock
					code={`const member = createMember(e2eSdk(owner))

expectFailure(
  await member.order.create({ body: invalid(order, { 'seller.email': 'x', omit: ['name'] }) }),
  400,
)
expectFailure(await member.order.get({ path: { id } }), 404, 'order_not_found')`}
					filename="e2e/member/order.e2e.test.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">eventually</h2>
				<p className="max-w-3xl text-muted-foreground">
					A handler, a provider, a webhook, a message: read until it shows. A
					read that throws is read again.
				</p>
				<PropsTable props={eventuallyOptions} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					Past the timeout it throws EventuallyTimeout, with the number of reads
					and the last answer.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The run</h2>
				<p className="max-w-3xl text-muted-foreground">
					One run per execution: the global setup opens it, the teardown removes
					everything it created, failures included.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					useTenant fills the tenant in a beforeAll: read it inside a test or a
					hook, never at the top of the file.
				</p>
				<PropsTable props={methods} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The client of a run
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A limit per IP has no exception for tests: the suite simulates many
					people instead. A request of an open run names the client it simulates
					in x-test-client-ip — an IP of a documentation range — and that is its
					request.ip, locally and on a stage, whatever proxy is in front. Any
					other value is ignored.
				</p>
				<CodeBlock
					code={`await apiClient()
  .post('/api/v1/auth/sign-up:send-phone-code')
  .set(TEST_CLIENT_IP_HEADER, testClientIp()) // 2001:db8:…: one simulated person
  .send({ phone, phone_country, transaction_id })`}
					filename="sign-up.e2e.test.ts"
					language="ts"
				/>
			</section>
		</div>
	)
}
