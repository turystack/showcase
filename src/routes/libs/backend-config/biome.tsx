import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/backend-config/biome')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Biome preset
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The backend lint + format ruleset — extend it from an app's
					biome.json; NestJS decorators included.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Extending it</h2>
				<CodeBlock
					code={`{
  "extends": ["@turystack/backend-config/biome"]
}`}
					filename="biome.json"
					language="json"
				/>
				<p className="text-muted-foreground text-sm">
					The package exports ./biome to its biome.json and enables{' '}
					<code className="text-lib">
						"unsafeParameterDecoratorsEnabled": true
					</code>{' '}
					so NestJS injection parses.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Import organization
				</h2>
				<p className="text-muted-foreground">
					organizeImports runs with fixed groups, each separated by a blank line
					— external code first, then the app's own layers in dependency order:
				</p>
				<CodeBlock
					code={`"organizeImports": {
  "level": "on",
  "options": {
    "groups": [
      [":NODE:"],
      ":BLANK_LINE:",
      [":PACKAGE:", "!@turystack/**", "!@repo/**"],
      ":BLANK_LINE:",
      ["@turystack/**"],
      ":BLANK_LINE:",
      ["@repo/**"],
      ":BLANK_LINE:",
      ["@/database/**"],
      ":BLANK_LINE:",
      ["@/support/**"],
      ":BLANK_LINE:",
      ["@/adapters/**"],
      ":BLANK_LINE:",
      ["@/domains/**"],
      ":BLANK_LINE:",
      ["@/controllers/**"],
      ":BLANK_LINE:",
      ["@/exceptions", "@/env.schema"],
      ":BLANK_LINE:",
      [":PATH:"]
    ]
  }
}`}
					filename="biome.json (preset)"
					language="json"
				/>
				<p className="text-muted-foreground text-sm">
					Node builtins, then packages, with{' '}
					<code className="text-lib">!@turystack/**</code> and{' '}
					<code className="text-lib">!@repo/**</code> in their own groups, then
					the <code className="text-lib">@/</code> layers in order, relative
					last.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Sorted keys — with exceptions
				</h2>
				<p className="text-muted-foreground">
					<code className="text-lib">useSortedKeys</code> and{' '}
					<code className="text-lib">useSortedProperties</code> are{' '}
					<code className="text-lib">"level": "on"</code> globally, then
					switched off where declaration order carries meaning:
				</p>
				<CodeBlock
					code={`"overrides": [
  {
    "includes": ["**/*.json"],
    "assist": {
      "actions": {
        "source": {
          "useSortedKeys": { "level": "off", "options": {} },
          "useSortedProperties": { "level": "off", "options": {} }
        }
      }
    }
  },
  {
    "includes": [
      "**/*.schema.ts",
      "**/*.schemas.ts",
      "**/*.entity.ts",
      "**/*.types.ts"
    ],
    "assist": {
      "actions": {
        "source": {
          "useSortedKeys": { "level": "off", "options": {} },
          "useSortedProperties": { "level": "off", "options": {} }
        }
      }
    }
  }
]`}
					filename="biome.json (preset)"
					language="json"
				/>
				<p className="text-muted-foreground text-sm">
					Schemas, entities and type files keep declaration order — it carries
					meaning. Everywhere else, sorted keys kill diff noise.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Lint rules</h2>
				<p className="text-muted-foreground">
					Biome's <code className="text-lib">recommended</code> set, tuned for
					NestJS:
				</p>
				<CodeBlock
					code={`"style": {
  "useBlockStatements": "error",
  "noNonNullAssertion": "warn"
},
"complexity": {
  "noStaticOnlyClass": "off",
  "noBannedTypes": "off"
},
"correctness": {
  "noUnusedFunctionParameters": "warn"
}`}
					filename="biome.json (preset)"
					language="json"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="text-lib">noStaticOnlyClass</code> off — the
							DynamicModule register() pattern is a static-only class by design
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="text-lib">noNonNullAssertion</code> and{' '}
							<code className="text-lib">noUnusedFunctionParameters</code>{' '}
							downgraded to warn — visible, not blocking
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="text-lib">useBlockStatements</code> as error — no
							braceless if/else
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What it covers — and skips
				</h2>
				<CodeBlock
					code={`"files": {
  "ignoreUnknown": false,
  "includes": [
    "**/src/**/*",
    "**/scripts/**/*",
    "**/vitest.config.ts",
    "**/vitest.e2e.config.ts",
    "**/drizzle.config.ts",
    "!**/dist",
    "!**/coverage*",
    "!**/drizzle"
  ]
}`}
					filename="biome.json (preset)"
					language="json"
				/>
				<p className="text-muted-foreground text-sm">
					Checks src/, scripts/ and the configs; skips{' '}
					<code className="text-lib">dist</code>, coverage and generated{' '}
					<code className="text-lib">drizzle/</code> migrations.
				</p>
				<p className="text-muted-foreground text-sm">
					As the frontend preset: 2 spaces, width 80, single quotes,{' '}
					<code className="text-lib">"semicolons": "asNeeded"</code>,{' '}
					<code className="text-lib">"trailingCommas": "all"</code>,{' '}
					<code className="text-lib">"expand": "always"</code>.
				</p>
			</div>
		</div>
	)
}
