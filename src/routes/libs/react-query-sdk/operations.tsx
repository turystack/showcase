import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/react-query-sdk/operations')({
	component: Page,
})

/** `Read` and `PagedRead` in react-query-sdk/src/runtime/operation.ts. */
const readMembers = [
	{
		description: 'Options for useQuery, prefetchQuery, a route loader…',
		name: 'query(params)',
		type: 'queryOptions',
	},
	{
		description: 'Page by page; only where the document has x-pagination',
		name: 'infinite(params)',
		type: 'infiniteQueryOptions',
	},
	{
		description: 'With no params, or some, matches every read that has them',
		name: 'key(params?)',
		type: 'QueryKey',
	},
	{
		description: 'Asks the API now, outside the cache',
		name: 'fetch(params, options?)',
		type: 'Promise<Data>',
	},
]

/** `Write` in operation.ts, plus what render.ts adds from the document. */
const writeMembers = [
	{
		description: 'Options for useMutation',
		name: 'mutation()',
		type: 'mutationOptions',
	},
	{
		description: 'Sends it now; what it makes stale is marked all the same',
		name: 'fetch(params, options?)',
		type: 'Promise<Data>',
	},
	{
		description: 'What the resource calls this action in its can',
		name: 'can',
		type: 'string',
	},
	{
		description: 'Options of the read that says what the action reaches',
		name: 'impact(params)',
		type: 'queryOptions',
	},
	{
		description: 'Content types, size and image bounds of each context',
		name: 'limits',
		type: 'per context',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Use</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Hooks and operations
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Each operation is two exports: the hook a screen calls, and the
					operation itself, for everything else.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Params</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					One object: path and query side by side, the body in <code>body</code>
					, a header of the route in <code>headers</code>.
				</p>
				<CodeBlock
					code={`const { data } = useListInvoices({ status: 'open' })
const { mutate } = useVoidInvoice()

mutate({ invoice_id, body: { void_reason: 'Duplicate' } })

// waits while a required param is undefined
const { data: invoice } = useGetInvoice({ invoice_id: selected?.id })`}
					filename="example.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The second argument is TanStack's own options, <code>select</code>{' '}
					included. A write takes them as its only argument.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">A read</h2>
				<PropsTable props={readMembers} />
				<CodeBlock
					code={`import { listInvoices } from '@/~sdk/invoice/list-invoices'

const list = useInfiniteQuery(listInvoices.infinite({ status: 'open' }))

await queryClient.ensureQueryData(listInvoices.query({ status: 'open' }))
await queryClient.invalidateQueries({ queryKey: listInvoices.key() })`}
					filename="example.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">A write</h2>
				<PropsTable props={writeMembers} />
				<CodeBlock
					code={`import { useVoidInvoice, voidInvoice } from '@/~sdk/invoice/void-invoice'

const isAllowed = invoice.can[voidInvoice.can]
const impact = useQuery({
  ...voidInvoice.impact({ invoice_id }),
  enabled: isConfirming,
})`}
					filename="void-invoice.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The impact is asked again each time it opens. <code>can</code> and{' '}
					<code>impact</code> exist only where the document declares them.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<CodeBlock
					code={`const { mutate, error } = useVoidInvoice()

error?.code     // completes with 'invoice.already_paid' | …, and accepts any other
error?.status   // 409
error?.metadata // the rest of the error body`}
					filename="example.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Every failure is an <code>ApiError</code>. <code>code</code> is{' '}
					<code>undefined</code> when the failure is not the API's: no answer,
					the deadline, a proxy's page. <code>types/error-code</code> joins
					every declared code, to check the app has words for each.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Schemas, values and limits
				</h2>
				<CodeBlock
					code={`import { voidInvoiceSchema } from '@/~sdk/invoice/void-invoice.schema'
import { signUploadUrl } from '@/~sdk/storage/sign-upload-url'
import { invoiceStatusValues } from '@/~sdk/types/invoice-status'

const form = useForm({ resolver: zodResolver(voidInvoiceSchema) })

const options = invoiceStatusValues.map((value) => ({ label: t(value), value }))

signUploadUrl.limits.avatar.maxSize      // bytes
signUploadUrl.limits.avatar.contentTypes // ['image/png', 'image/webp']`}
					filename="example.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A schema has a file of its own, so a screen that only reads never
					loads zod.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In a test</h2>
				<CodeBlock
					code={`import { getInvoice } from '@/~sdk/invoice/get-invoice'

vi.spyOn(getInvoice, 'fetch').mockResolvedValue(invoice)`}
					filename="invoice-page.test.tsx"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Hooks and options call the operation's <code>fetch</code>, so a test
					replaces one function.
				</p>
			</section>
		</div>
	)
}
