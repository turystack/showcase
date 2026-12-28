import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-config/schema-and-typing')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Schema & Typing
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					defineConfigSchema plus the ConfigSchemaRegistry augmentation type
					get() in every file of the project.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					defineConfigSchema
				</h2>
				<CodeBlock
					code={`import { defineConfigSchema } from '@turystack/nestjs-config'

defineConfigSchema<T extends ConfigSchemaShape>(schema: T): T`}
					filename="config-schema.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					An identity helper: returns the schema unchanged, keeping the exact
					type the registry augmentation needs.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					ConfigSchemaRegistry
				</h2>
				<p className="text-muted-foreground">
					ConfigSchemaRegistry is an empty interface augmented via declare
					module. Augment it once and get() is typed everywhere:
				</p>
				<CodeBlock
					code={`import { defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { z } from 'zod'

export const configSchema = defineConfigSchema({
  // catalogued keys: spelling and validator come from the catalog
  ...envSchema('DATABASE_URL', 'PORT'),
  // a key the project owns keeps its own validator
  SENTRY_DSN: z.string().nullable().default(null),
})

declare module '@turystack/nestjs-config' {
  interface ConfigSchemaRegistry {
    schema: typeof configSchema
  }
}`}
					filename="config.schema.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					With the augmentation, config.get('PORT') is number,
					config.get('SENTRY_DSN') is string | null, and a typo fails to
					compile.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Schema Recipes</h2>
				<p className="text-muted-foreground">
					Environment values arrive as strings — the schema is where they become
					real types:
				</p>
				<CodeBlock
					code={`MAX_UPLOAD_MB: z.coerce.number().default(10) // '25' -> 25

REPORT_FORMAT: z.enum(['csv', 'pdf']).default('csv')

CACHE_ENABLED: z.stringbool().default(false) // 'true'/'1'/'yes'/'on' -> true

SENTRY_DSN: z.string().nullable().default(null) // optional-as-null convention`}
					filename="recipes.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Booleans: z.stringbool() parses 'true'/'false', '1'/'0',
							'yes'/'no', 'on'/'off'. Not z.coerce.boolean(): 'false' is true
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Optionals: .nullable().default(null) — the value is string | null,
							never undefined, and each call site handles its own null
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Defaults live in the schema, not at call sites — every consumer of
							config.get() sees the same value
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					.env.example Discipline
				</h2>
				<p className="text-muted-foreground">
					Every schema variable is documented in .env.example — the schema
					validates, the example guides humans:
				</p>
				<CodeBlock
					code={`# required
DATABASE_URL=postgres://localhost:5432/app

# required
PORT=3000

# optional — defaults to development
NODE_ENV=development

# optional — defaults to false
CACHE_ENABLED=false

# optional — defaults to null (error reporting off)
# SENTRY_DSN=https://key@sentry.io/123`}
					filename=".env.example"
					language="bash"
				/>
			</div>
		</div>
	)
}
