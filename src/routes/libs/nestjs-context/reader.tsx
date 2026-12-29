import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-context/reader')({
	component: Page,
})

/** `Reader` in nestjs-context/src/reader.ts. */
const kinds = [
	{
		description: "The platform's operator, of an operator's session",
		name: 'operator',
		type: '—',
	},
	{
		description: 'No person: a consumer, a scheduler, a CLI',
		name: 'system',
		type: '—',
	},
	{
		description: 'A member acting for an organization',
		name: 'team',
		type: 'organization_id, workspace_id?, workspace_ids?',
	},
	{
		description: 'Someone acting for themselves',
		name: 'person',
		type: 'user_id',
	},
	{
		description: 'Anyone, signed in or not',
		name: 'public',
		type: '—',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Module</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Reader
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Who a read is for. The rows a reader cannot see never come back:{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/nestjs-database/readers"
					>
						nestjs-database
					</Link>{' '}
					filters by it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Kinds</h2>
				<PropsTable props={kinds} />
				<p className="text-muted-foreground text-sm">
					With a workspace_id, a team reads the rows of that workspace and of
					none; with workspace_ids, those of every workspace listed.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					readerFromContext
				</h2>
				<CodeBlock
					code={`import { readerFromContext } from '@turystack/nestjs-context'

const reader = readerFromContext(this.context.get(), 'team')

return this.listInvoices.execute(query, { reader })`}
					filename="list-invoices.controller.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					It never degrades: with no actor on an audience that is not public, a
					team session with no organization, or an operator that is not one, it
					throws.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">systemReader</h2>
				<CodeBlock
					code={`import { systemReader } from '@turystack/nestjs-context'

await this.markOverdue.execute(input, { reader: systemReader() })`}
					filename="mark-overdue.handler.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A job reads as the system by writing it out, never by default.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A reader from outside
				</h2>
				<p className="text-muted-foreground">
					externalReaderSchema parses team, person and public only: nothing
					shaped outside becomes system or operator, which read everything.
				</p>
				<p className="text-muted-foreground">
					readerSchema takes every kind, for a boundary only the platform
					writes. Both need zod.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					openReaderFromContext
				</h2>
				<p className="text-muted-foreground">
					For a route anyone may open: the person when there is a profile,
					public when there is none. A profile with no actor throws.
				</p>
				<CodeBlock
					code={`import { openReaderFromContext } from '@turystack/nestjs-context'

const reader = openReaderFromContext(this.context.get(), profile)

return this.getProduct.execute(input, { reader })`}
					filename="get-product.controller.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
