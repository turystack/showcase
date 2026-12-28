import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/native-testing/')({
	component: Page,
})

/** Read from the package: the two native modules and the runner's exports. */
const pieces = [
	{
		description:
			'SwiftPM package: mountWithProviders, StubTransport, apiFailure, networkFailure',
		name: 'ios/NativeTesting',
		type: 'screens',
	},
	{
		description:
			'Gradle module: setContentWithProviders, StubTransport, apiFailure, networkFailure',
		name: 'android/nativetesting',
		type: 'screens',
	},
	{
		description:
			'scenario, runScenarios, withEvidence, the turystack-native-e2e CLI',
		name: '@turystack/native-testing',
		type: 'e2e',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/native-testing
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The test harness of native apps: screens under native-ui's providers,
					and E2E scenarios over Maestro with a video and a screenshot per step.
				</p>
				<p className="mt-3 text-muted-foreground text-sm">
					The E2E runner is an initial base: proven by its own tests, not yet on
					a device.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Pieces</h2>
				<PropsTable props={pieces} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Screens</h2>
				<p className="max-w-3xl text-muted-foreground">
					The same three pieces react-testing gives a web screen, built on
					native-ui and native-molda's runtime. Depend on them by path, from
					tests only.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `.package(path: "<…>/native-testing/ios/NativeTesting")
// product: NativeTesting, from a test target only`,
							label: 'Package.swift',
						},
						{
							code: `include(":nativetesting")
project(":nativetesting").projectDir = file("<…>/native-testing/android/nativetesting")`,
							label: 'settings.gradle.kts',
						},
					]}
				/>
				<CodeBlock
					code={`cd ios/NativeTesting && xcodebuild test -scheme NativeTesting -destination 'platform=iOS Simulator,name=iPhone 17'
cd android && ./gradlew :nativetesting:test
cd android && ./gradlew :nativetesting:connectedDebugAndroidTest`}
					language="bash"
				/>
			</section>
		</div>
	)
}
