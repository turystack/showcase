import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-database/readers')({
	component: Page,
})

const kinds = [
	{
		description: 'The platform’s own team, in the backoffice.',
		name: 'operator',
		type: '{ kind }',
	},
	{
		description: 'One user, over what is theirs.',
		name: 'person',
		type: '{ kind, user_id }',
	},
	{
		description: 'A surface with no session.',
		name: 'public',
		type: '{ kind }',
	},
	{
		description: 'A consumer, a schedule or a seed.',
		name: 'system',
		type: '{ kind }',
	},
	{
		description: 'A member, over their organization.',
		name: 'team',
		type: '{ kind, organization_id }',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Repositories</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Readers
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A table says once which rows each kind of reader sees. The repository
					applies it to every read and write.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Declare</h2>
				<p className="text-muted-foreground">
					Undefined means no filter. A kind the table does not declare is
					refused.
				</p>
				<CodeBlock
					code={`import type { PrefixedId } from '@turystack/nestjs-database'
import { defineReaders } from '@turystack/nestjs-database'
import { tables } from '@acme/database'

export const billingInvoiceReaders = defineReaders(tables.billing_invoice, {
  operator: () => undefined,
  system: () => undefined,
  team: (fields, reader, { eq }) =>
    eq(fields.organization_id, reader.organization_id as PrefixedId<'org'>),
  person: (fields, reader, { eq }) =>
    eq(fields.user_id, reader.user_id as PrefixedId<'usr'>),
})`}
					filename="domains/billing/src/database.readers.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The five kinds</h2>
				<PropsTable props={kinds} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Use</h2>
				<p className="text-muted-foreground">
					The controller builds the reader from the session; the use-case passes
					it on.
				</p>
				<CodeBlock
					code={`// the controller
const reader = readerFromContext(this.context.get(), 'team')

return this.getInvoice.execute({ invoice_id }, { reader })

// the use-case: another organization's invoice is simply not found
return this.billingInvoiceRepository.findByIdOrThrow(
  input.invoice_id,
  InvoiceNotFound,
  { reader: options.reader },
)`}
					filename="get-invoice.use-case.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					A consumer or a schedule says it out loud: <code>systemReader()</code>
					. It never goes in a controller.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What it guarantees
				</h2>
				<p className="text-muted-foreground">
					Reads, counts, pages, locks and relations are filtered before the row
					leaves the database.
				</p>
				<p className="text-muted-foreground">
					A write the reader could not read back is undone. A call with no
					reader is refused, never run unfiltered.
				</p>
			</div>
		</div>
	)
}
