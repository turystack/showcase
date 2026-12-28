import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-ai/testing')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Testing
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A provider that answers from a script. No test calls a real model.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					scriptedAiProvider
				</h2>
				<CodeBlock
					code={`import { scriptedAiProvider } from '@turystack/nestjs-ai/testing'

const writer = scriptedAiProvider([
  { title: 'Wrong' },
  { title: 'Right' },
])

AiModule.register({ roles: { writer: { provider: writer } } })

expect(writer.requests).toHaveLength(2)`}
					filename="write-post.use-case.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Each call takes the next answer. An Error is thrown; a function
					receives the request.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					On a developer machine
				</h2>
				<CodeBlock
					code={`await this.aiService.generate({
  role: 'writer', // provider: 'local'
  local: ({ subject }) => ({ title: \`[local] \${subject}\` }),
  // …
})`}
					filename="write-post.use-case.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					With provider local, the call answers with this function: no key, no
					network, no cost.
				</p>
			</div>
		</div>
	)
}
