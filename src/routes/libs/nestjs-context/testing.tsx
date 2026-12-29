import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-context/testing')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">
					@turystack/nestjs-context/testing
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Testing
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Helpers for a spec. The root entry carries none of them.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">fixedClock</h2>
				<p className="text-muted-foreground">
					A ClockService stopped at one instant: now(), timestamp() and in() all
					read it, on every call.
				</p>
				<CodeBlock
					code={`import { fixedClock } from '@turystack/nestjs-context/testing'

const now = new Date('2026-09-07T09:41:33.000Z')
const signIn = new SignIn(userRepository, fixedClock(now))

expect(session.createdAt).toEqual(now) // toEqual: now() returns a copy`}
					filename="sign-in.use-case.test.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					A subclass of the real clock, so a method added later is answered too.
					An invalid date throws a RangeError.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">runInTest</h2>
				<p className="text-muted-foreground">
					Marks an operation as part of a test. It comes from the root entry:
					the app itself opens it for a proven request.
				</p>
				<CodeBlock
					code={`import { currentTest, isInTest, runInTest } from '@turystack/nestjs-context'

await runInTest({ runId }, async () => {
  isInTest()     // true
  currentTest()  // { runId }
})`}
					filename="test-run.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Rows written inside it are is_test, unseen outside. An event carries
					the mark to the worker.
				</p>
			</div>
		</div>
	)
}
