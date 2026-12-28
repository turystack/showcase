import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-ai/ai-service')({
	component: Page,
})

const options = [
	{
		description: 'Who writes.',
		name: 'role',
		required: true,
		type: 'string',
	},
	{
		description: 'The rules. Never a person’s text.',
		name: 'system',
		required: true,
		type: 'string',
	},
	{
		description: 'The data: anything JSON can carry.',
		name: 'input',
		required: true,
		type: 'unknown',
	},
	{
		description: 'The answer. Every field required, or nullable.',
		name: 'schema',
		required: true,
		type: 'ZodType',
	},
	{
		description: 'Problems found by code. Free, runs first.',
		name: 'check',
		required: false,
		type: '(data) => string[]',
	},
	{
		description: 'A second role reads the answer and lists problems.',
		name: 'review',
		required: false,
		type: '{ role, system }',
	},
	{
		default: '1',
		description: 'Rewrites after problems were found.',
		name: 'maxRewrites',
		required: false,
		type: 'number',
	},
	{
		default: 'maxOutputTokens',
		description: 'What to reserve from the daily ceiling.',
		name: 'expectedOutputTokens',
		required: false,
		type: 'number',
	},
	{
		description: 'The answer of a role whose provider is local.',
		name: 'local',
		required: false,
		type: '(input) => answer',
	},
]

const result = [
	{
		description: 'Passed the schema, check and review.',
		name: 'data',
		required: true,
		type: 'z.output<schema>',
	},
	{
		description: 'Tokens of every call, retries included.',
		name: 'usage',
		required: true,
		type: 'AiUsage',
	},
	{
		description: 'How many times it was written again.',
		name: 'rewrites',
		required: true,
		type: 'number',
	},
	{
		description: 'The model that wrote it.',
		name: 'model',
		required: true,
		type: 'string',
	},
]

const errors = [
	{
		description: 'An error status, or the network.',
		name: 'AiProviderError',
		required: false,
		type: '502 · ai.provider_failed',
	},
	{
		description: 'No answer in time.',
		name: 'AiTimeoutError',
		required: false,
		type: '504 · ai.timeout',
	},
	{
		description: 'Not JSON, or off the schema.',
		name: 'AiInvalidOutputError',
		required: false,
		type: '502 · ai.invalid_output',
	},
	{
		description: 'The model declined.',
		name: 'AiRefusedError',
		required: false,
		type: '422 · ai.refused',
	},
	{
		description: 'Cut at maxOutputTokens.',
		name: 'AiOutputTruncatedError',
		required: false,
		type: '502 · ai.output_truncated',
	},
	{
		description: 'Problems left after the last rewrite.',
		name: 'AiReviewRejectedError',
		required: false,
		type: '422 · ai.review_rejected',
	},
	{
		description: 'No room in dailyTokenLimit.',
		name: 'AiTokenLimitError',
		required: false,
		type: '503 · ai.token_limit_exceeded',
	},
	{
		description: 'The role kept failing.',
		name: 'AiCircuitOpenError',
		required: false,
		type: '503 · ai.circuit_open',
	},
	{
		description: 'The role’s provider is none.',
		name: 'AiRoleDisabledError',
		required: false,
		type: '503 · ai.role_disabled',
	},
	{
		description: 'A wrong option, role or schema.',
		name: 'AiConfigError',
		required: false,
		type: '500 · ai.misconfigured',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					AiService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One request, one typed answer.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">generate</h2>
				<CodeBlock
					code={`const { data, usage } = await this.aiService.generate({
  role: 'writer',
  system: 'Write a post about the subject. Use only the facts given.',
  input: { locale, subject, facts },
  schema: PostSchema,
  check: (post) => problemsOf(post),
  review: {
    role: 'reviewer',
    system: 'A claim that is not in "facts" is a problem.',
  },
})`}
					filename="write-post.use-case.ts"
					language="ts"
				/>
				<PropsTable props={options} />
				<p className="text-muted-foreground">
					Without check and review, one call answers. With them, what comes back
					passed both.
				</p>
				<h3 className="font-display font-semibold">Result</h3>
				<PropsTable props={result} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Several languages at once
				</h2>
				<CodeBlock
					code={`const PostTextSchema = z.object({ title: z.string().max(60), body: z.string() })

schema: z.object({ 'pt-br': PostTextSchema, en: PostTextSchema })

data['pt-br'].title // string`}
					filename="post.schema.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					No optional field, record, tuple or recursion: the three providers do
					not share them.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">role</h2>
				<CodeBlock
					code={`const { enabled, model, callTimeBudgetMilliseconds } = this.aiService.role('writer')`}
					filename="translate.use-case.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Skip work for a role that is off, key a cache by model, size a lock.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<PropsTable props={errors} />
				<p className="text-muted-foreground">
					Each is an AiError, with the provider’s words in detail, for the log.
					In a worker, let it throw: the queue delivers again.
				</p>
			</div>
		</div>
	)
}
