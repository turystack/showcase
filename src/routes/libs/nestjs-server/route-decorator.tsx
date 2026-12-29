import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-server/route-decorator')({
	component: Page,
})

const routeOptionsProps = [
	{
		description: 'HTTP method for the route.',
		name: 'method',
		required: true,
		type: "'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'",
	},
	{
		description: 'Route path appended to the controller prefix.',
		name: 'path',
		required: false,
		type: 'string',
	},
	{
		description: 'Swagger operation summary.',
		name: 'summary',
		required: true,
		type: 'string',
	},
	{
		description: 'Swagger operation description.',
		name: 'description',
		required: true,
		type: 'string',
	},
	{
		description: 'API version number.',
		name: 'version',
		required: false,
		type: 'number (default 1)',
	},
	{
		description: 'Request validation schemas (RouteParameters).',
		name: 'parameters',
		required: false,
		type: 'RouteParameters',
	},
	{
		description: 'Response schemas by HTTP status code (RouteResponses).',
		name: 'responses',
		required: false,
		type: 'RouteResponses',
	},
]

const routeParametersProps = [
	{
		description: 'Zod schema for URL path parameters.',
		name: 'pathParameters',
		required: false,
		type: 'ZodObject',
	},
	{
		description: 'Zod schema for query string. Supports intersections.',
		name: 'query',
		required: false,
		type: 'ZodObject | ZodIntersection',
	},
	{
		description: 'Zod schema for the request body.',
		name: 'body',
		required: false,
		type: 'ZodSchema',
	},
	{
		description: 'Zod schema for request headers.',
		name: 'headers',
		required: false,
		type: 'ZodObject',
	},
]

const routeResponsesProps = [
	{
		description: 'Success response schema.',
		name: '200',
		required: false,
		type: 'ZodSchema',
	},
	{
		description: 'Created response schema.',
		name: '201',
		required: false,
		type: 'ZodSchema',
	},
	{
		description: 'No Content response.',
		name: '204',
		required: false,
		type: '{ description: string }',
	},
	{
		description: 'Exception classes it may return; OpenAPI derives from them.',
		name: 'exceptions',
		required: false,
		type: 'RouteExceptionClass[]',
	},
]

const routeAccessProps = [
	{
		description: '401, 403 and the pending step, when the app has one.',
		name: '@ACL',
		required: false,
		type: "'permission'",
	},
	{
		description: '401 alone, when beside @Public().',
		name: '@Auth',
		required: false,
		type: "'session'",
	},
	{
		description: 'Neither: no guard runs, no token is read.',
		name: '@Public',
		required: false,
		type: "'public'",
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@Route
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Method decorator that merges HTTP method, Swagger docs, and Zod
					validation into one declaration.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { Route, type RouteParameters, type RouteResponses } from '@turystack/nestjs-server'

@Route(options: {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  path?: string
  summary: string
  description: string
  version?: number
  parameters?: RouteParameters
  responses?: RouteResponses
})`}
					filename="route.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { PrefixedIdSchema } from '@turystack/fields'
import { Controller, Route, Request, createRequestSchema, type RequestInput } from '@turystack/nestjs-server'
import { z } from 'zod'

import { exceptions } from './exceptions'

const UserResponse = z.object({
  user_id: PrefixedIdSchema('usr'),
  name: z.string(),
})

const schema = createRequestSchema({
  pathParameters: z.object({ user_id: PrefixedIdSchema('usr') }),
  body: z.object({ name: z.string() }),
})

@Controller({ path: 'users', tag: 'Users' })
class UsersController {
  @Route({
    method: 'PUT',
    path: ':user_id',
    summary: 'Update User',
    description: 'Updates a user by ID',
    parameters: { pathParameters: schema.pathParameters, body: schema.body },
    responses: {
      200: UserResponse,
      exceptions: [exceptions.user.notFound],
    },
  })
  async update(@Request(schema) request: RequestInput<typeof schema>) {
    // request.pathParameters.user_id is a validated usr_… id
    // request.body.name is a validated string
  }
}`}
					filename="users.controller.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Custom methods — actions use ::verb
				</h2>
				<p className="text-muted-foreground">
					A business action is a custom method, always POST. Write{' '}
					<code>::verb</code>; the decorator escapes it for Express 5. The URL
					keeps one colon.
				</p>
				<CodeBlock
					code={`import { exceptions } from './exceptions'

@Route({
  method: 'POST',
  path: ':invoice_id::pay',   // matches POST /invoices/inv_00VcSw3dLl22WLbtStzBfjYI:pay
  summary: 'Pay Invoice',
  description: 'Pays an invoice.',
  parameters: { pathParameters: schema.pathParameters },
  responses: { 200: InvoiceResponse, exceptions: [exceptions.invoice.notFound] },
})
async pay(@Request(schema) request: RequestInput<typeof schema>) {}

@Route({
  method: 'POST',
  path: 'reports::generate',   // collection-level: POST /invoices/reports:generate
  summary: 'Generate Report',
  description: 'Generates a report.',
})
async generate() {}`}
					filename="invoices.controller.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Never <code>path: ':invoice_id/pay'</code> — a verb is not a path
							segment; segments are resources and relationships
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A <code>::verb</code> on anything other than POST throws at boot:
							[Route] custom method path ':invoice_id::pay' requires method POST
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">RouteOptions</h2>
				<PropsTable props={routeOptionsProps} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">RouteParameters</h2>
				<p className="mb-4 text-muted-foreground">
					Zod schemas for request validation, passed via the{' '}
					<code>parameters</code> option.
				</p>
				<PropsTable props={routeParametersProps} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">RouteResponses</h2>
				<p className="mb-4 text-muted-foreground">
					Response schemas keyed by status, via the <code>responses</code>{' '}
					option. Default 400 and 500 responses are always included.
				</p>
				<p className="mb-4 text-muted-foreground text-sm">
					A failed schema answers 400 with code{' '}
					<code>validation.invalid_payload</code> and <code>errors[]</code>,
					each with the issue's stable code.
				</p>
				<PropsTable props={routeResponsesProps} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">401 and 403</h2>
				<p className="mb-4 text-muted-foreground">
					Never listed on the route: both derive from its access decorators,
					with <code>security</code>.
				</p>
				<PropsTable props={routeAccessProps} />
				<p className="text-muted-foreground">
					The contract derives the same from the audiences{' '}
					<code>AccessModule</code> receives.
				</p>
				<CodeBlock
					code={`import { AUDIENCE_ACCESS } from '@acme/iam'
import { defineContract, defineRoute } from '@turystack/nestjs-server/contract'

export const contract = defineContract({
  access: AUDIENCE_ACCESS, // what AccessModule.register({ audiences }) receives
  routes: [...orderRoutes, ...sessionRoutes],
  title: 'Acme',
})

// Only a route unlike its audience says so: @Public() on the console.
defineRoute({ access: 'public', audience: 'console', path: 'session:sign-out', /* … */ })`}
					filename="contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What it does</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Applies the correct HTTP method decorator (@Get, @Post, etc.)
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Generates @ApiParam, @ApiQuery, @ApiHeader, @ApiBody, and
							@ApiResponse from Zod schemas
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Sets @ApiOperation with summary and description</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Adds default 400 and 500 error response schemas</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Applies URI versioning (default v1)</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Optional sign-in</h2>
				<p className="text-muted-foreground">
					A route under @OptionalAuth() publishes x-access: optional and a
					security that admits no credential. The contract declares it too.
				</p>
				<CodeBlock
					code={`defineRoute({
  audience: 'member',
  method: 'GET',
  operationId: 'getEvent',
  optionalAuth: true,
  path: 'events/{event_id}',
  // …
})`}
					filename="event.controller.contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Extending the document
				</h2>
				<p className="text-muted-foreground">
					document has the last word on each audience’s OpenAPI document, for
					what the routes cannot say.
				</p>
				<CodeBlock
					code={`defineContract({
  document: (document, audience) =>
    audience === 'console' ? { ...document, 'x-topics': TOPICS } : document,
  routes,
  title: 'Acme',
})`}
					filename="contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Closed action impacts
				</h2>
				<p className="text-muted-foreground">
					defineActionImpact closes the kinds an action reaches and gives every
					notice a stable code.
				</p>
				<CodeBlock
					code={`export const actionImpact = defineActionImpact({
  kinds: ['invoice', 'membership'],
  notices: {
    getOrderImpact: { cancel: { notice: 'order.cancel_without_refund' } },
  },
})

defineContract({ routes: routes.map(actionImpact.route), title: 'Acme' })
// a controller answers with actionImpact.answer`}
					filename="action-impact.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
