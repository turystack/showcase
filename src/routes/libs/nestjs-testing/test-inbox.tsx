import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-testing/test-inbox')({
	component: Page,
})

/** Read from `TestInboxOptions` in `src/test-audience.types.ts`. */
const inboxOptions = [
	{
		description: 'A stage: the bucket SES receives the test domain into',
		name: '{ bucket, region? }',
		type: 'TEST_INBOX_BUCKET',
	},
	{
		description:
			"A developer machine and the local target: the emulator's SES (Floci), a message answered once it holds it",
		name: '{ emulator }',
		type: 'AWS_ENDPOINT_URL',
	},
	{
		description: 'A folder every process on the machine shares',
		name: '{ directory }',
		type: 'string',
	},
	{
		description: 'Any store',
		name: '{ store }',
		type: 'TestInboxStore',
	},
	{
		description: "This process's memory: a test of the module itself",
		name: 'absent',
		type: 'memory',
	},
]

/** Read from `TestInbox` in `src/inbox/test-inbox.ts`. */
const methods = [
	{
		description: 'Keeps a rendered email once per run address it went to',
		name: 'keepEmail(email)',
		type: 'Promise<number>',
	},
	{
		description: 'Every message for the address, oldest first',
		name: 'messagesTo(to)',
		type: 'Promise<TestSentMessage[]>',
	},
]

/** Read from `testRunEmailHeaders` in `src/inbox/test-inbox.email.ts`. */
const headers = [
	{
		description: 'Sent inside a run: its id',
		name: 'X-Turystack-Test-Run',
		type: 'run_id',
	},
	{
		description: "To a run's address: template and properties",
		name: 'X-Turystack-Test-Message',
		type: 'base64 JSON',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Test audience</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Test inbox
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					One mailbox for every task of the API, read the same way on every
					target. TestInbox is the provider test-inbox.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Setup</h2>
				<CodeBlock
					code={`TestAudienceModule.register((config) => ({
  …,
  // config.get('TEST_INBOX_BUCKET') on a stage; config.get('AWS_ENDPOINT_URL') locally
  inbox: bucket ? { bucket } : emulator ? { emulator } : undefined,
}))`}
					filename="app.module.ts"
					language="ts"
				/>
				<PropsTable props={inboxOptions} />
				<p className="max-w-3xl text-muted-foreground">
					On a stage the infra's indexer files each message by address; the{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/infra/test-inbox"
					>
						bucket
					</Link>{' '}
					expires it after 7 days. Locally the store reads the emulator's SES
					(GET /_aws/ses): Floci keeps the headers a message is sent with, so
					each message the worker delivered carries its own test JSON, as on a
					stage — matched by content, never by count.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The emails</h2>
				<p className="max-w-3xl text-muted-foreground">
					The module provides EMAIL_HEADERS and WHATSAPP_METADATA of
					nestjs-notifications: the domain sends as always, and the run's marks
					come from the context. The inbox answers each channel: an address for
					an e-mail, a number for a WhatsApp message. On the local emulator the
					worker's local WhatsApp inbox files each message on the emulator's
					SES, the e-mail's path: the inbox answers it under its number, in the
					shape it keeps one itself.
				</p>
				<CodeBlock
					code={`notificationService.send(signInCode, {
  identifier: eventIdentifier(challenge.challenge_id),
  payload: { code },
  recipient_contacts: [{ email, locale }, { phone, locale }],
})`}
					filename="the domain, on every target"
					language="ts"
				/>
				<PropsTable props={headers} />
				<p className="max-w-3xl text-muted-foreground">
					A customer's email, outside any run, gets nothing. On a stage SES
					carries the headers into the received message.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Locally (inbox.emulator) the inbox keeps nothing itself: it reads what
					the workers filed on Floci's SES, e-mails and WhatsApp alike.
				</p>
				<PropsTable props={methods} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Cleanup</h2>
				<p className="max-w-3xl text-muted-foreground">
					DELETE test/runs/{'{run_id}'} removes the messages to the run's
					addresses. The Test Sweeper removes those older than its cut.
				</p>
			</section>
		</div>
	)
}
