import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-ai/')({
	component: Page,
})

const features = [
	'A use-case names a role; the config says which provider and model play it',
	'Anthropic, OpenAI and Gemini, each SDK an optional peer',
	'The answer typed by a zod schema, sent as the format and checked on arrival',
	'An optional review: rules in code, a second role, and a rewrite',
	'The input travels as data, apart from the rules',
	'Retries, timeout, a circuit and a daily token ceiling per role',
	'local answers with your own function; none turns a role off',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-ai
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One call to a language model: the provider in the config, the answer
					typed by a schema. No chat, streaming, tools, images or embeddings.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-ai',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-ai',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-ai',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-ai',
							label: 'bun',
						},
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					{features.map((feature) => (
						<li
							className="flex items-start gap-2"
							key={feature}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { AiModule } from '@turystack/nestjs-ai'

@Module({
  imports: [
    AiModule.register((config) => ({
      apiKeys: { anthropic: config.get('ANTHROPIC_API_KEY') },
      roles: {
        writer: { provider: 'anthropic', model: config.get('WRITER_MODEL') },
      },
    })),
  ],
})
export class AppWorkersModule {}`}
					filename="workers.module.ts"
					language="ts"
				/>
				<CodeBlock
					code={`const { data } = await this.aiService.generate({
  role: 'writer',
  system: 'Write a short product description. Use only the facts given.',
  input: { name, facts },
  schema: z.object({ title: z.string().max(60), body: z.string() }),
})

data.title // string`}
					filename="describe-product.use-case.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
