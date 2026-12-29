import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-notifications/')({
	component: Page,
})

const entryPoints = [
	{
		default: 'API · workers',
		description:
			'defineTopic, defineNotificationRecipients, assertTopicCategories, assertTopicPermissions, NotificationService, RealtimeService, NotificationsModule, NotificationsSenderModule, NotificationHandler, defineNotificationAlert, defineNotificationAlertSource, the ports and their tokens, notificationsEnvironmentSchema.',
		name: '@turystack/nestjs-notifications',
		required: false,
		type: 'core',
	},
	{
		default: 'domains',
		description: 'defineEmail, the layout blocks, EmailOutbox, EMAIL_HEADERS.',
		name: '/email',
		required: false,
		type: 'e-mail',
	},
	{
		default: 'domains',
		description:
			'defineWhatsApp, defineWhatsAppAuthentication, WhatsAppOutbox, WHATSAPP_METADATA.',
		name: '/whatsapp',
		required: false,
		type: 'WhatsApp',
	},
	{
		default: 'workers',
		description:
			'ApnsPushSender, FcmPushSender, PlatformPushSender, createPushSender.',
		name: '/push',
		required: false,
		type: 'push',
	},
	{
		default: 'API · workers',
		description:
			'AppSyncRealtimePublisher, createRealtimeAuthorizer, createRealtimeAuthorizerHandler, RealtimeService, the channel helpers.',
		name: '/realtime',
		required: false,
		type: 'realtime',
	},
	{
		default: 'database',
		description:
			'notificationTables, the PostgreSQL stores and alert query runner, NotificationsPostgresqlModule.',
		name: '/postgresql',
		required: false,
		type: 'stores',
	},
	{
		default: 'contract',
		description: 'notificationRoutes and the routes’ schemas.',
		name: '/contract',
		required: false,
		type: 'routes',
	},
	{
		default: 'API',
		description: 'NotificationRoutesModule: the controllers of those routes.',
		name: '/routes',
		required: false,
		type: 'routes',
	},
	{
		default: 'tests',
		description:
			'createNotificationsTestingModule and the in-memory store or outbox of every channel.',
		name: '/testing',
		required: false,
		type: 'test',
	},
	{
		default: 'tools',
		description:
			'Topics, e-mail and WhatsApp templates and alerts, as plain data.',
		name: '/architecture',
		required: false,
		type: 'document',
	},
]

const options = [
	{
		description:
			'Every topic the app sends; ids unique. Their templates are registered with them.',
		name: 'topics',
		required: true,
		type: 'AnyTopic[]',
	},
	{
		description:
			'The app’s adapter that turns ids and teams into people: findUsers, findOrganizationTeam and findWorkspaceTeam (only who holds the topic’s permission), findTeamOwners (who gets a mandatory team topic nobody holds the permission of). Looked up by the worker on first use.',
		name: 'recipients',
		required: true,
		type: 'Type<NotificationRecipientsPort>',
	},
	{
		description:
			'The domains’ alert sources. Needs NotificationsPostgresqlModule.',
		name: 'alertSources',
		required: false,
		type: 'NotificationAlertSource[]',
	},
	{
		description: 'The translations token: pass I18nService.',
		name: 'i18n',
		required: false,
		type: 'Type<NotificationI18n>',
	},
	{
		description: 'from, replyTo, layout, transport.',
		name: 'email',
		required: false,
		type: 'EmailChannelOptions',
	},
	{
		default: 'local',
		description: 'delivery, phoneNumberId, accessToken, templates.',
		name: 'whatsapp',
		required: false,
		type: 'WhatsAppChannelOptions',
	},
	{
		default: 'local',
		description: 'delivery, apns, fcm.',
		name: 'push',
		required: false,
		type: 'PushChannelOptions',
	},
	{
		default: 'local outbox',
		description: 'endpoint, namespaces, region, credentials.',
		name: 'realtime',
		required: false,
		type: 'RealtimeChannelOptions',
	},
	{
		default: 'false',
		description:
			'Prints each message kept in memory to stdout. Only on a developer machine.',
		name: 'printInMemoryMessages',
		required: false,
		type: 'boolean',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-notifications
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One lib for everything that tells a person something: the in-app
					inbox, e-mail, WhatsApp, push and realtime.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-notifications',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-notifications',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-notifications',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-notifications',
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					Peers: nestjs-events, nestjs-i18n, nestjs-config, nestjs-http,
					nestjs-logger, react-email and zod. E-mail needs @aws-sdk/client-sesv2
					≥ 3.910 (SES) or nodemailer (SMTP) where a sender is set. The AppSync
					publisher needs @smithy/signature-v4, @smithy/hash-node and
					@aws-sdk/credential-provider-node. APNs and FCM need nothing beyond
					Node.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Entries</h2>
				<PropsTable props={entryPoints} />
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">
					How a notification travels
				</h2>
				<CodeBlock
					code={`use-case ── send(topic, { identifier, payload, … }) ──▶ NotificationRequested (outbox, after the commit)
                                                                          │
worker: NotificationHandler ◀──────────────── queue (maxReceive, DLQ) ◀──┘
  1. recipients — as the topic declares: 'team' (who holds the permission) · a group (the domain's resolver) · 'listed'
                  less the actor when notifyActor: false
  2. preferences — category × channel; a mandatory topic ignores them
  3. per person: inbox row (once per fact) → realtime → e-mail → WhatsApp → push
     each delivery claimed as <channel>:<topic>:<recipient>:<identifier>`}
					filename="flow"
					language="text"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Every delivery is tried; a failed one throws after the others ran,
							and the retry skips what already went.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							An e-mail that went but could not be recorded counts as sent: it
							is logged, never sent twice.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The inbox keeps the payload of the moment of send and never
							rereads the domain.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The topic says who it goes to, never the call. A group’s resolver
							runs in the worker, after the commit; the boot fails when no
							module registers its provider.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">forRoot</h2>
				<p className="text-muted-foreground">
					One call per app, with the same topics in the API (which sends) and
					the workers (which deliver). Put it in a module both import.
				</p>
				<CodeBlock
					code={`import { I18nService } from '@turystack/nestjs-i18n'
import { NotificationsModule } from '@turystack/nestjs-notifications'

export const AcmeNotificationsModule = NotificationsModule.forRoot((config) => ({
  i18n: I18nService,
  recipients: TeamRecipientsAdapter,
  topics: [...shippingTopics, ...chatTopics, ...iamTopics],
  alertSources: [billingAlertSource, shippingAlertSource],
  email: {
    from: config.get('EMAIL_FROM'),
    transport: { ses: { configurationSetName: config.get('SES_CONFIGURATION_SET') } },
  },
  whatsapp: {
    delivery: config.get('WHATSAPP_DELIVERY'), // local (default) | kapso | meta
    phoneNumberId: config.get('WHATSAPP_PHONE_NUMBER_ID'),
    accessToken: config.get('WHATSAPP_ACCESS_TOKEN'), // meta
    kapsoApiKey: config.get('KAPSO_API_KEY'), // kapso
  },
}))`}
					filename="apps/api/src/notifications.module.ts"
					language="ts"
				/>
				<PropsTable props={options} />
				<CodeBlock
					code={`// apps/workers/src/notifications/send-notification.handler.ts
@Handler('eventbridge-sqs', { event: NotificationRequested }, { queue: { maxReceive: 4 } })
class SendNotificationHandler extends NotificationHandler {}`}
					filename="the worker"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The lib ships the handler undecorated: a @Handler in the lib would
					register a lambda in every process that imports it.
				</p>
				<CodeBlock
					code={`// Sends, never delivers: no templates rendered, no stores, no providers.
NotificationsSenderModule.forRoot({ topics: [...shippingTopics, ...chatTopics] })`}
					filename="a worker that only sends"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					It keeps react-dom and tailwind out of that lambda’s bundle. One app
					takes one of the two modules, never both.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					defineNotifications
				</h2>
				<p className="text-muted-foreground">
					The domains that notify and what each app serves, in one declaration.
					The permission of each route follows from the app’s namespace.
				</p>
				<CodeBlock
					code={`import { defineNotifications } from '@turystack/nestjs-notifications/contract'

export const notifications = defineNotifications({
  audiences: {
    backoffice: ['inbox'],
    console: { organization: 'session', serves: ['inbox', 'preferences', 'alerts'] },
    management: { like: 'console', push: true },
    member: { namespace: 'customer', organization: 'query', serves: ['inbox', 'push'] },
  },
  domains: [iamNotifications, billingNotifications], // { topics, alertSources }
  permissions: PERMISSION_KEYS, // a missing key does not compile
})`}
					filename="notifications.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What an app hears, in the document
				</h2>
				<p className="text-muted-foreground">
					notificationDocument lists the keys of each topic, alert and realtime
					event, for a native app to read.
				</p>
				<CodeBlock
					code={`defineContract({
  document: notificationDocument(notifications, {
    audiences: ['member'],
    realtime: { events: [{ channel: CONVERSATION, schema: messageCreated }] },
  }),
  routes: notificationRoutes(notifications),
  title: 'Acme',
})`}
					filename="contract.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
