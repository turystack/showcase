import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import { moldaSamples } from '@/data/molda-samples'

export const Route = createFileRoute('/libs/native-molda/configuration')({
	component: Page,
})

/** Read from native-molda/README.md "Configuration" and ARCHITECTURE.md "Config". */
const configProps = [
	{
		description: 'YAML or JSON, OpenAPI 3.0 or 3.1',
		name: 'input',
		required: true,
		type: '{ path } | { url } | { document }',
	},
	{
		description: 'The folder native-molda writes; what it stops writing goes',
		name: 'output',
		required: true,
		type: '{ path, clean }',
	},
	{
		description: 'pluginSwift, pluginKotlin, or each plugin alone',
		name: 'plugins',
		required: true,
		type: 'Plugin[]',
	},
	{
		description: 'Keeps operations by tags, operationIds, paths, methods',
		name: 'filter',
		type: '{ include, exclude }',
	},
	{
		default: 'none',
		description: 'Formatters run before anything is written',
		name: 'format',
		type: 'Formatter[]',
	},
]

const pluginProps = [
	{
		description: 'pluginSwift: the module, written to <output>/<module>/',
		name: 'module',
		type: 'string',
	},
	{
		description: 'pluginKotlin: the package of the generated files',
		name: 'packageName',
		type: 'string',
	},
	{
		description: "The folder, under the config's output",
		name: 'output',
		type: 'string',
	},
	{
		default: '<Title>Api',
		description: "The client's type name, the same on both platforms",
		name: 'facade',
		type: 'string',
	},
	{
		default: 'true',
		description: 'Query, infinite query and mutation helpers',
		name: 'query',
		type: 'boolean',
	},
	{
		default: 'false',
		description: "Each enum's values as native-ui options",
		name: 'nativeUI',
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Labels and issue messages through native-i18n',
		name: 'nativeI18n',
		type: 'boolean',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Generate</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Configuration
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					native-molda.config.ts sits in the app's folder and names the
					document, the output and the platforms.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">defineConfig</h2>
				<CodeBlock
					code={moldaSamples.configuration}
					language="typescript"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Here it reads apps/api/openapi/customer.json, one audience's document.
					For several audiences, give defineConfig a list.
				</p>
				<PropsTable props={configProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Plugins</h2>
				<p className="max-w-3xl text-muted-foreground">
					pluginSwift and pluginKotlin are presets: types, validation, client
					and query helpers, plus what the flags add.
				</p>
				<PropsTable props={pluginProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Commands</h2>
				<CodeBlock
					code={moldaSamples.commands}
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					A run writes every file again and removes the ones it no longer
					writes. Nothing outside the output is touched.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					After its summary it prints each phase's time: config, parse, model,
					each plugin, each formatter, write.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					format: [swiftFormat(), ktlint()] formats the output. A formatter that
					fails stops the run, and nothing is written.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Adding the runtime
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					Generated code depends only on its platform's runtime. The query
					helpers also need MoldaQuery or molda-query.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftPackage,
							label: 'iOS · Package.swift',
							language: 'swift',
						},
						{
							code: moldaSamples.gradle,
							label: 'Android · Gradle',
							language: 'kotlin',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Swift 6, iOS 17 and macOS 14. Kotlin 2.1 on Java 17, with Ktor client
					core and kotlinx.serialization.
				</p>
			</section>
		</div>
	)
}
