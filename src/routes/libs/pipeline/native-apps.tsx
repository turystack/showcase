import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/pipeline/native-apps')({
	component: Page,
})

/** Read from `pipeline/README.md`, "Native apps". */
const stageIdentifiers = [
	{
		identifier: 'com.acme.customer.dev',
		stage: 'dev',
	},
	{
		identifier: 'com.acme.customer.stg',
		stage: 'stg',
	},
	{
		identifier: 'com.acme.customer',
		stage: 'prd',
	},
]

/** Read from `pipeline/README.md`, "Native apps", the jobs table. */
const nativeJobs = [
	{
		job: 'Static Checks · <app>',
		runs: 'Contract Sync (native-molda generate, no diff allowed), then lint',
		workflow: 'Pull Request, Main',
	},
	{
		job: 'Unit Tests · <app>',
		runs: "The app's test script; none when unitTests: false",
		workflow: 'Pull Request, Main, Nightly (every app)',
	},
	{
		job: 'App Build · <app>',
		runs: 'The dev release, sent to TestFlight or the Play internal track',
		workflow: 'Main',
	},
	{
		job: 'Staging App Build · <app>',
		runs: 'The stg release, stored, not published; Promote waits for it',
		workflow: 'Release',
	},
	{
		job: 'Production App Build · <app>',
		runs: 'After Promote, the prd release: App Store review, Play draft',
		workflow: 'Release',
	},
]

/** Read from `pipeline/README.md`, "Native apps", the release job. */
const releaseSteps = [
	{
		job: 'turystack-infra env',
		runs: "The stage's API_URL, from SSM",
	},
	{
		job: 'turystack-infra mobile signing',
		runs: "Installs the stage's signing",
	},
	{
		job: 'build:release',
		runs: "With STAGE, APP_IDENTIFIER (the stage's) and BUILD_NUMBER (the run's)",
	},
	{
		job: 'turystack-infra mobile upload',
		runs: 'release/ into the mobile artifacts bucket, each file once',
	},
	{
		job: 'turystack-infra mobile publish',
		runs: "dev and prd only: fastlane with the stage's store credentials",
	},
]

/** Read from `infra/README.md`, "Signing and publishing a native app". */
const storeTargets = [
	{
		android: 'Play internal track: supply --track internal',
		ios: 'TestFlight: pilot upload',
		stage: 'dev',
	},
	{
		android: 'Stored only',
		ios: 'Stored only',
		stage: 'stg',
	},
	{
		android: 'Play production draft: supply --track production',
		ios: 'App Store review: deliver --submit_for_review true',
		stage: 'prd',
	},
]

/** Read from `pipeline/README.md`, "Native apps", the scripts table. */
const scripts = [
	{
		android: './gradlew lint, warnings as errors',
		ios: 'The build with warnings as errors',
		script: 'lint',
	},
	{
		android: './gradlew test, the Compose tests on Robolectric',
		ios: 'swift test, the UI tests on a simulator',
		script: 'test',
	},
	{
		android: "bundleRelease: a signed .aab, the stage's flavor",
		ios: "xcodebuild archive: a signed .ipa, the stage's xcconfig",
		script: 'build:release',
	},
]

/** Read from `pipeline/README.md`, "Native apps", the check paragraph. */
const checkRules = [
	'A script its jobs run missing from package.json: no --if-present',
	'A test script while declared unitTests: false',
	'No native-molda.config.ts',
	'A version that is not <major>.<minor>.<patch>',
	'A native app without an identifier, or one on any other kind',
	'e2eTests: true: a native app has no E2E suite yet',
]

function JobList({
	jobs,
}: {
	jobs: {
		job: string
		runs: string
	}[]
}) {
	return (
		<div className="overflow-hidden rounded-lg border border-border">
			{jobs.map((stage, index) => (
				<div
					className={`flex flex-col gap-1 px-4 py-3 text-sm lg:flex-row lg:gap-6 ${
						index < jobs.length - 1 ? 'border-border border-b' : ''
					}`}
					key={stage.job}
				>
					<code className="shrink-0 text-lib lg:w-[16rem]">{stage.job}</code>
					<span className="text-muted-foreground">{stage.runs}</span>
				</div>
			))}
		</div>
	)
}

function PlatformTable({
	firstColumn,
	rows,
}: {
	firstColumn: string
	rows: {
		android: string
		first: string
		ios: string
	}[]
}) {
	return (
		<div className="overflow-x-auto rounded-lg border border-border">
			<table className="w-full min-w-[44rem] text-sm">
				<thead>
					<tr className="border-border border-b bg-muted/50 text-left">
						<th className="px-4 py-3 font-medium text-muted-foreground">
							{firstColumn}
						</th>
						<th className="px-4 py-3 font-medium text-muted-foreground">iOS</th>
						<th className="px-4 py-3 font-medium text-muted-foreground">
							Android
						</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row, index) => (
						<tr
							className={
								index < rows.length - 1
									? 'border-border border-b align-top'
									: 'align-top'
							}
							key={row.first}
						>
							<td className="px-4 py-3">
								<code className="text-lib text-xs">{row.first}</code>
							</td>
							<td className="px-4 py-3 text-muted-foreground">{row.ios}</td>
							<td className="px-4 py-3 text-muted-foreground">{row.android}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Workflows</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Native apps
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					An app of kind ios or android is a native one. Its jobs appear once
					pipeline/pipeline.ts declares one.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Declaration</h2>
				<p className="max-w-3xl text-muted-foreground">
					identifier is the bundle id or application id in prd, reverse DNS.
				</p>
				<CodeBlock
					code={`{ identifier: 'com.acme.customer', kind: 'ios', name: 'customer-ios' }`}
					filename="pipeline/pipeline.ts"
					language="typescript"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Each stage's build gets its own identifier:
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50 text-left">
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Stage
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Identifier
								</th>
							</tr>
						</thead>
						<tbody>
							{stageIdentifiers.map((entry, index) => (
								<tr
									className={
										index < stageIdentifiers.length - 1
											? 'border-border border-b'
											: ''
									}
									key={entry.stage}
								>
									<td className="px-4 py-3 font-medium">{entry.stage}</td>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{entry.identifier}</code>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="max-w-3xl text-muted-foreground">
					So the three install side by side, and each store record takes one
					stage's builds.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Jobs</h2>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[44rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50 text-left">
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Job
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Workflow
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Runs
								</th>
							</tr>
						</thead>
						<tbody>
							{nativeJobs.map((job, index) => (
								<tr
									className={
										index < nativeJobs.length - 1
											? 'border-border border-b align-top'
											: 'align-top'
									}
									key={job.job}
								>
									<td className="px-4 py-3">
										<code className="whitespace-nowrap text-lib text-xs">
											{job.job}
										</code>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{job.workflow}
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{job.runs}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="max-w-3xl text-muted-foreground">
					Contract Sync fails on any diff of the app's folder: the generated
					client is committed.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A release job runs under its stage's deploy role and environment, in
					this order:
				</p>
				<JobList jobs={releaseSteps} />
				<p className="max-w-3xl text-muted-foreground text-sm">
					The bucket keys each build under{' '}
					<code className="whitespace-nowrap">
						&lt;stage&gt;/&lt;platform&gt;/&lt;version&gt;+&lt;run number&gt;/
					</code>
					.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Runners</h2>
				<JobList
					jobs={[
						{
							job: 'iOS',
							runs: 'macos-latest',
						},
						{
							job: 'Android',
							runs: "ubuntu-latest with the JDK: Temurin 21, Gradle's cache",
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground">
					In a pull request and in Main they run only when the app or the API
					changed. No web job waits for one.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The API, because its folder holds the OpenAPI documents native-molda
					reads.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Built per stage</h2>
				<p className="max-w-3xl text-muted-foreground">
					A native binary carries its stage's config: the API's base URL and the
					identifier. So each stage builds its own, from the same commit.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Main builds dev; the Release builds stg and prd from the tag's commit.
					The web, the API and the workers are built once and promoted.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">fastlane</h2>
				<p className="max-w-3xl text-muted-foreground">
					Pinned to 2.241.2, published on RubyGems on 2026-10-26: the newest
					release at least two weeks old on 2026-11-24.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Installed with gem install on Ruby 3.3, not from a Gemfile: the
					repository has no Ruby project.
				</p>
				<PlatformTable
					firstColumn="Stage"
					rows={storeTargets.map((target) => ({
						android: target.android,
						first: target.stage,
						ios: target.ios,
					}))}
				/>
				<p className="max-w-3xl text-muted-foreground">
					In prd a person releases the approved App Store build and sends the
					Play draft for review.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The listing is never uploaded: metadata, screenshots and changelogs
					stay what people left in the stores.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Signing and store credentials are in{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/infra/roles"
					>
						@turystack/infra
					</Link>
					.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Scripts</h2>
				<p className="max-w-3xl text-muted-foreground">
					The scripts hold the commands only the app knows: its scheme, its
					module.
				</p>
				<PlatformTable
					firstColumn="Script"
					rows={scripts.map((script) => ({
						android: script.android,
						first: script.script,
						ios: script.ios,
					}))}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Rollback</h2>
				<p className="max-w-3xl text-muted-foreground">
					The Rollback does nothing for a native app. A store build cannot be
					taken back.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					App Store Connect and Play accept only a higher build number, and what
					users installed stays installed.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The fix of a native release is a new tag.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">check</h2>
				<p className="max-w-3xl text-muted-foreground">
					check fails on any of these:
				</p>
				<ul className="space-y-2 text-muted-foreground">
					{checkRules.map((rule) => (
						<li
							className="flex items-start gap-2"
							key={rule}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{rule}</span>
						</li>
					))}
				</ul>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A native app has no entry in infra/infra.ts. turystack create
					generates no native app yet.
				</p>
			</section>
		</div>
	)
}
