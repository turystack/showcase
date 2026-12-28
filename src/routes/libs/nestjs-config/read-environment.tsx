import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-config/read-environment')({
	component: Page,
})

/** Read from `ReadEnvironmentOptions` in `src/config.read.ts`. */
const options = [
	{
		description: 'One zod validator per variable; envSchema spells them.',
		name: 'schema',
		required: true,
		type: 'ConfigSchemaShape',
	},
	{
		default: "'.env'",
		description: 'The env file under process.env; false skips it.',
		name: 'envFilePath',
		required: false,
		type: 'string | false',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					readEnvironment
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					What ConfigModule reads at boot, for a process with no Nest
					application: drizzle.config.ts, a script.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { envSchema, readEnvironment } from '@turystack/nestjs-config/env'

const { DATABASE_URL } = readEnvironment({
  envFilePath: '../../.env',
  schema: envSchema('DATABASE_URL'),
})`}
					filename="drizzle.config.ts"
					language="ts"
				/>
				<PropsTable props={options} />
				<p className="text-muted-foreground text-sm">
					Also exported from @turystack/nestjs-config. The /env entry is
					Nest-free.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Precedence</h2>
				<p className="text-muted-foreground">
					The file fills in only what the process environment does not set: a
					variable a pipeline or container injects wins.
				</p>
				<p className="text-muted-foreground">
					A machine without the file reads the environment alone.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Errors</h2>
				<p className="text-muted-foreground">
					Every missing or invalid variable is listed in one error, each as
					NAME: message.
				</p>
				<CodeBlock
					code="[readEnvironment] Invalid environment configuration — DATABASE_URL: … · REDIS_URL: …"
					filename="Error"
					language="bash"
				/>
			</div>
		</div>
	)
}
