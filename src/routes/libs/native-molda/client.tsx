import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { moldaSamples } from '@/data/molda-samples'

export const Route = createFileRoute('/libs/native-molda/client')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Use</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Client and server state
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The samples use the client of fixtures/edge-cases.yaml. The e2e gates
					compile and run each one, word for word.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Calling</h2>
				<p className="max-w-3xl text-muted-foreground">
					Middlewares sign, localise and retry requests. None is there by
					default; each attempt has a 10 s timeout.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `${moldaSamples.swiftClient}\n\n${moldaSamples.swiftCall}`,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: `${moldaSamples.kotlinClient}\n\n${moldaSamples.kotlinCall}`,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Errors and their codes
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					An error answer carries status, the catalogue code, message,
					fieldErrors, metadata and retryAfter.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					An operation that declares its codes gets &lt;Operation&gt;ErrorCode,
					an open enum of them.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftErrors,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinErrors,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Open enums</h2>
				<p className="max-w-3xl text-muted-foreground">
					A value this build does not know decodes as unknown(raw) and is
					written back unchanged. x-fallback gives resolved.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftOpenEnum,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinOpenEnum,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					PATCH: absent, null or a value
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					An optional nullable property of a sent body is a Field: absent (never
					written), null, or a value.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftPatch,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinPatch,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Server state</h2>
				<p className="max-w-3xl text-muted-foreground">
					The app makes one QueryClient. Each GET gets a query helper, a paged
					one an infinite query, each write a mutation.
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftServerState,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinServerState,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground">
					A write refetches its tag's reads unless invalidates names others. Two
					screens asking the same thing share one request.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The profile screen of the example app, native-molda/examples/customer,
					reads and saves through it:
				</p>
				<CodeBlock
					tabs={[
						{
							code: moldaSamples.swiftProfileScreen,
							label: 'iOS · ProfileScreen.swift',
							language: 'swift',
						},
						{
							code: moldaSamples.kotlinProfileScreen,
							label: 'Android · ProfileScreen.kt',
							language: 'kotlin',
						},
					]}
				/>
			</section>
		</div>
	)
}
