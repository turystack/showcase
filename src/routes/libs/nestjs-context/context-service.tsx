import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-context/context-service')({
	component: Page,
})

const contextFields = [
	{
		description: "Joins one operation's logs and spans; generated if absent.",
		name: 'correlationId',
		required: true,
		type: 'string',
	},
	{
		description: 'Authenticated principal, set after authentication.',
		name: 'actor',
		required: false,
		type: 'RequestActor',
	},
	{
		description: "Tenant of the operation, when distinct from the actor's.",
		name: 'tenantId',
		required: false,
		type: 'string',
	},
	{
		description: 'traceparent, x-amzn-trace-id or Lambda _X_AMZN_TRACE_ID',
		name: 'traceId',
		required: false,
		type: 'string',
	},
	{
		description: 'Extra low-cardinality labels propagated with the operation.',
		name: 'attributes',
		required: false,
		type: 'Record<string, string>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					ContextService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Reads and opens the context of the operation in flight.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { ContextService } from '@turystack/nestjs-context'

get(): RequestContext | undefined          // undefined outside an operation
require(): RequestContext                  // throws outside an operation
correlationId(): string | undefined
run<T>(context: Partial<RequestContext>, callback: () => T): T
set(patch: Partial<Omit<RequestContext, 'correlationId'>>): void
setActor(actor: RequestActor): void

// Standalone, for entrypoints that are not Nest providers:
runWithContext<T>(context: Partial<RequestContext>, callback: () => T): T
getCurrentContext(): RequestContext | undefined
createCorrelationId(): string
traceIdFromHeaders(headers: TraceHeaders): string | undefined
traceIdFromEnvironment(): string | undefined   // Lambda _X_AMZN_TRACE_ID`}
					filename="context.service.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">RequestContext</h2>
				<PropsTable props={contextFields} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Reading</h2>
				<CodeBlock
					code={`@Injectable()
export class CancelOrderUseCase {
  constructor(private readonly contextService: ContextService) {}

  async execute(input: CancelOrderInput) {
    // require() when the operation must have a context
    const { correlationId, actor } = this.contextService.require()

    // get() when running in both contexts is legitimate
    const tenantId = this.contextService.get()?.tenantId
  }
}`}
					filename="cancel-order.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Filling it in stages
				</h2>
				<p className="text-muted-foreground">
					The entrypoint knows the correlation id; only authentication knows the
					actor. <code>set</code> merges into the context in flight.
				</p>
				<CodeBlock
					code={`// at the edge — correlation id from the header, or generated
context.run({ correlationId: request.headers['x-correlation-id'] }, () => next())

// later, once the token is verified
context.setActor({ id: profile.user_id, organizationId: profile.organization_id })`}
					filename="auth.guard.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					<code>set</code> is a no-op outside an operation, so a code path that
					runs both inside and outside a request does not need a guard.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Who acts</h2>
				<p className="text-muted-foreground">
					For the audit trail, <code>RequestActor</code> also carries{' '}
					<code>kind</code> (<code>operator</code> on an operator audience, else{' '}
					<code>user</code>), <code>sessionId</code> and <code>client</code>.{' '}
					<code>RequestContext</code> carries the request's{' '}
					<code>ipAddress</code> and <code>userAgent</code> (filled by
					@turystack/nestjs-server) and <code>provider</code>, which a webhook
					sets.
				</p>
				<CodeBlock
					code={`// set by authentication (@turystack/nestjs-access)
context.setActor({ id, organizationId, locale, kind: 'operator', sessionId, client: 'backoffice' })

// a webhook: what the operation publishes is the provider's
contextService.set({ provider: 'stripe' })`}
					filename="who-acts.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					@turystack/nestjs-events reads them into the actor block of every
					event it publishes. At boot this package registers its reader into{' '}
					<Link
						className="text-lib underline"
						to="/libs/nestjs-audit/actor"
					>
						@turystack/nestjs-audit
					</Link>{' '}
					(<code>registerAuditContext</code>), so the audit lib never imports
					this one.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Isolation</h2>
				<p className="text-muted-foreground">
					Backed by AsyncLocalStorage: the context survives <code>await</code>{' '}
					and stays isolated between operations running concurrently in the same
					process.
				</p>
			</div>
		</div>
	)
}
