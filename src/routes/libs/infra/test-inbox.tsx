import { createFileRoute, Link } from '@tanstack/react-router'

import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/infra/test-inbox')({
	component: Page,
})

/** Read from `infra/README.md`, "The test inbox". */
const pieces = [
	{
		description: 'SES identity verified by DKIM; MX to SES inbound',
		name: 'e2e.<stage identity>',
		type: 'domain',
	},
	{
		description: 'Private; every object expired after 7 days',
		name: '<stage>-<project>-test-inbox-<hash>',
		type: 'bucket',
	},
	{
		description: 'Files a message by recipient, under inbox/',
		name: '<project>-test-inbox-indexer-<stage>',
		type: 'function',
	},
	{
		description: 'Scanned, TLS required, written raw, then indexed',
		name: '<stage>-<project>-test-inbox',
		type: 'receipt rule',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Stage</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Test inbox
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					One mailbox per stage, whichever API task answers. bootstrap creates
					it, with email() and a zone.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What it creates</h2>
				<PropsTable props={pieces} />
				<p className="max-w-3xl text-muted-foreground">
					The suite reads it through GET /test/runs/{'{run_id}'}/messages, the{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/nestjs-testing/test-inbox"
					>
						TestInbox
					</Link>{' '}
					of @turystack/nestjs-testing.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What is filed</h2>
				<p className="max-w-3xl text-muted-foreground">
					Only mail the stage itself sent: the From names one address at the
					stage's sending identity, and SES authenticated it.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A forged X-Turystack-Test-Message stays under raw/, which no running
					code reads.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Why bootstrap</h2>
				<p className="max-w-3xl text-muted-foreground">
					SES receipt rule actions take only * in IAM, so no stage's deploy role
					may manage them.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The stage's up writes TEST_EMAIL_DOMAIN, TEST_INBOX_BUCKET and
					EMAIL_FROM. The API's role reads inbox/ only.
				</p>
			</section>
		</div>
	)
}
