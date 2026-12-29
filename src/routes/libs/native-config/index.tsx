import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/native-config/')({
	component: Page,
})

const options = [
	{
		description: 'The apps, each by its folder in apps/',
		name: 'apps',
		type: 'object',
	},
	{
		description: 'The Swift packages every app links, with their products',
		name: 'ios.packages',
		type: 'object',
	},
	{
		description: 'The root of the Gradle build',
		name: 'android.folder',
		type: 'string',
	},
	{
		description: 'What the build reads from the .env or the shell',
		name: 'variables',
		type: 'array',
	},
	{
		description: 'What the project derives from them, by environment',
		name: 'settings',
		type: 'function',
	},
	{
		description: 'native-molda configs: the clients of the API',
		name: 'clients',
		type: 'array',
	},
	{
		description: 'native-i18n tables: the texts of the apps',
		name: 'texts',
		type: 'object',
	},
	{
		description: 'Files only the project knows how to write',
		name: 'files',
		type: 'function',
	},
	{
		description: 'The APIs a local app may talk to, each with its port',
		name: 'apis',
		type: 'object',
	},
]

const commands = [
	{
		description: 'Writes every generated file',
		name: 'generate',
		type: 'every app',
	},
	{
		description: 'Exits 1 naming what is out of date. For the pipeline',
		name: 'check',
		type: 'every app',
	},
	{
		description: 'Leaves it ready for Xcode or Android Studio',
		name: 'env',
		type: '--app --platform --environment',
	},
	{
		description: 'The .ipa, the .aab, or an apk with --format apk',
		name: 'build',
		type: '--app --platform --environment',
	},
	{
		description: 'Installs and opens the local app, with the gateway',
		name: 'run',
		type: '--app --platform',
	},
	{
		description: 'The unit tests; on iOS, --device names the simulator',
		name: 'test',
		type: '--app --platform',
	},
	{
		description: 'Answers the local apps on its own',
		name: 'gateway',
		type: '--api',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					@turystack/native-config
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					One config file for a project's iPhone and Android apps: it writes
					their projects, icons, clients and texts, and builds and runs them.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Add</h2>
				<CodeBlock
					code={`pnpm add -D @turystack/native-config @turystack/native-molda @turystack/native-i18n`}
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Node 22.18 or later. iOS needs Xcode, Android the Android SDK.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Configure</h2>
				<p className="max-w-3xl text-muted-foreground">
					native.config.ts sits at the root of the project: every path starts
					there.
				</p>
				<CodeBlock
					code={`import { defineNativeConfig } from '@turystack/native-config'

export default defineNativeConfig({
  apps: {
    customer: {                          // apps/customer/ios and /android
      displayName: 'Acme',
      identifier: 'com.acme.customer',   // .local, .stg… outside the stores
      ios: { name: 'CustomerApp' },
      android: { activity: 'com.acme.customer.CustomerActivity' },
      icon: { source: 'packages/brand/mark.svg', background: '#101114' },
    },
  },
  version: '1.0.0',
  languages: ['en', 'pt-BR'],
  settingsPrefix: 'ACME',
  ios: {
    team: 'ABCDE12345',
    packages: { 'packages/mobile-ui/ios/MobileUI': ['MobileUI'] },
  },
  android: { folder: 'packages/mobile-ui/android' },
})`}
					language="ts"
				/>
				<PropsTable props={options} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Commands</h2>
				<CodeBlock
					code={`native-config generate
native-config check
native-config run   --app customer --platform ios
native-config build --app customer --platform android --environment prd`}
					language="bash"
				/>
				<PropsTable props={commands} />
				<p className="max-w-3xl text-muted-foreground">
					No command publishes to a store.
				</p>
			</section>
		</div>
	)
}
