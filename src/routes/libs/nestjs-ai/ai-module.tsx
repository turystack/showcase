import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-ai/ai-module')({
	component: Page,
})

const role = [
	{
		description: 'Who answers. An AiProvider is an adapter of your own.',
		name: 'provider',
		required: true,
		type: "'anthropic' | 'openai' | 'gemini' | 'local' | 'none' | AiProvider",
	},
	{
		description: 'The model id. Required for a provider by name.',
		name: 'model',
		required: false,
		type: 'string',
	},
	{
		description: 'How much it thinks. Leave out if the model takes none.',
		name: 'effort',
		required: false,
		type: "'low' | 'medium' | 'high'",
	},
	{
		default: '16 000',
		description: 'Ceiling of one answer, thinking included.',
		name: 'maxOutputTokens',
		required: false,
		type: 'number',
	},
	{
		description: 'Tokens per UTC day.',
		name: 'dailyTokenLimit',
		required: false,
		type: 'number',
	},
	{
		description: 'Retries, timeout and circuit.',
		name: 'resilience',
		required: false,
		type: 'AiResilienceOptions',
	},
]

const options = [
	{
		description: 'Who answers for each role.',
		name: 'roles',
		required: true,
		type: 'Record<string, AiRoleOptions>',
	},
	{
		description: 'Only the ones in use are required.',
		name: 'apiKeys',
		required: false,
		type: 'Partial<Record<AiProviderName, string>>',
	},
	{
		description: 'Your own: proxy, Bedrock, Azure. No refusal fallback.',
		name: 'clients',
		required: false,
		type: 'AiProviderClients',
	},
	{
		description: 'Counts the daily ceiling across processes.',
		name: 'store',
		required: false,
		type: 'typeof CacheService',
	},
	{
		description: 'Every call: role, step, outcome, tokens, duration.',
		name: 'onMetric',
		required: false,
		type: '(metric: AiMetric) => void',
	},
]

const resilience = [
	{
		default: '3',
		description: 'Per call, the first included.',
		name: 'attempts',
		required: false,
		type: 'number',
	},
	{
		default: '60 000',
		description: 'Per attempt; the request is aborted.',
		name: 'timeoutMilliseconds',
		required: false,
		type: 'number',
	},
	{
		default: '500',
		description: 'First backoff, doubled each time.',
		name: 'baseDelayMilliseconds',
		required: false,
		type: 'number',
	},
	{
		default: '8 000',
		description: 'A longer retry-after is left to the queue.',
		name: 'maxDelayMilliseconds',
		required: false,
		type: 'number',
	},
	{
		default: '5',
		description: 'Failures in a row that open the circuit.',
		name: 'failureThreshold',
		required: false,
		type: 'number',
	},
	{
		default: '30 000',
		description: 'How long an open circuit refuses.',
		name: 'resetAfterMilliseconds',
		required: false,
		type: 'number',
	},
	{
		description: 'The boot fails when one call can pass it.',
		name: 'budgetMilliseconds',
		required: false,
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					AiModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Which provider and model play each role. The use-case never knows.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">register</h2>
				<CodeBlock
					code={`AiModule.register((config) => ({
  apiKeys: {
    anthropic: config.get('ANTHROPIC_API_KEY'),
    openai: config.get('OPENAI_API_KEY'),
  },
  roles: {
    writer: {
      provider: 'anthropic',
      model: config.get('BLOG_WRITER_MODEL'),
      effort: 'medium',
      dailyTokenLimit: 1_500_000,
    },
    reviewer: { provider: 'openai', model: config.get('BLOG_REVIEWER_MODEL') },
  },
  store: CacheService,
}))`}
					filename="workers.module.ts"
					language="ts"
				/>
				<PropsTable props={options} />
				<p className="text-muted-foreground">
					The boot fails, naming the role, on an unknown provider, no model, no
					key or an SDK that is not installed.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Role</h2>
				<PropsTable props={role} />
				<p className="text-muted-foreground">
					There is no temperature: current models refuse it or ignore it.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Resilience</h2>
				<PropsTable props={resilience} />
				<p className="text-muted-foreground">
					One circuit per role. A refusal or a wrong answer never opens it: the
					provider is well.
				</p>
			</div>
		</div>
	)
}
