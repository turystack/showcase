import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-notifications/persistence')({
	component: Page,
})

const tables = [
	{
		description:
			'The inbox: one row per fact and person, with organization_id and actor_user_id (both nullable). Unique key.',
		name: 'notification',
		required: false,
		type: 'notification_id (ntf_…)',
	},
	{
		description:
			'One row per e-mail, WhatsApp message or push, claimed with a 60 s lease. Unique key.',
		name: 'notification_delivery',
		required: false,
		type: 'notification_delivery_id (ntd_…)',
	},
	{
		description:
			'What a person turned off or on again for the topics of one app (audience; null, those of every app), their own (organization_id null) or for one organization. Unique user_id, organization_id, audience, category, channel, NULLS NOT DISTINCT.',
		name: 'notification_preference',
		required: false,
		type: 'notification_preference_id (ntp_…)',
	},
	{
		description:
			'The devices people registered, each with its app (audience) and session. Unique platform, token.',
		name: 'notification_push_device',
		required: false,
		type: 'notification_push_device_id (npd_…)',
	},
]

const routes = [
	{
		description:
			'listNotifications: a page { data, meta }, newest first. ?page&limit&unread_only&include_dismissed&archived_only&category&created_at&search.',
		name: 'GET notifications',
		required: false,
		type: 'inbox',
	},
	{
		description:
			'countNotifications: { total, unread }. ?archived_only&category&created_at&search.',
		name: 'GET notifications/counts',
		required: false,
		type: 'inbox',
	},
	{
		description:
			'markNotificationRead · markNotificationUnread · dismissNotification · unarchiveNotification: the notification.',
		name: 'POST notifications/{notification_id}:mark-read · :mark-unread · :dismiss · :unarchive',
		required: false,
		type: 'inbox',
	},
	{
		description: 'markAllNotificationsRead: { total, unread }.',
		name: 'POST notifications:mark-all-read',
		required: false,
		type: 'inbox',
	},
	{
		description:
			'listNotificationPreferences · updateNotificationPreferences: { preferences, always }, every switch and the topics always sent.',
		name: 'GET · PATCH notification-preferences',
		required: false,
		type: 'preferences',
	},
	{
		description:
			'registerNotificationPushDevice (201) · revokeNotificationPushDevice: the device, never its token.',
		name: 'POST notification-push-devices · {push_device_id}:revoke',
		required: false,
		type: 'push devices',
	},
	{
		description:
			'listNotificationAlerts: a page { data, meta }, critical first.',
		name: 'GET notification-alerts',
		required: false,
		type: 'alerts',
	},
]

const organizationModes = [
	{
		description:
			'The session’s organization (AccessProfile.organization_id). The inbox lists that organization’s rows and those of none; the switches and the alerts are that organization’s. A console’s, a management app’s.',
		name: "'session'",
		required: false,
		type: 'organization',
	},
	{
		description:
			'An optional ?organization_id= on the list, the counts and mark-all-read: a member may filter by one. Switches and alerts are the person’s own.',
		name: "'query'",
		required: false,
		type: 'organization',
	},
	{
		description: 'No organization: every row of the person.',
		name: 'unset',
		required: false,
		type: 'organization',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Persistence &amp; routes
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The inbox, deliveries, preferences and push devices are ports. Without
					a store each stays in memory; /postgresql ships the tables and the
					stores.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">/postgresql</h2>
				<CodeBlock
					code={`import { notificationTables, NotificationsPostgresqlModule } from '@turystack/nestjs-notifications/postgresql'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  ...notificationTables(schema),
}))

@Module({ imports: [DatabaseModule.register(…), NotificationsPostgresqlModule.register(), AcmeNotificationsModule] })`}
					filename="the database schema and the app"
					language="ts"
				/>
				<PropsTable props={tables} />
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The project owns the tables: its migrations create them, the lib
							ships none. user_id, organization_id, workspace_id and
							actor_user_id are text with no foreign key.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							PostgreSQL 15 or later: the preferences’ unique key is NULLS NOT
							DISTINCT, so the person’s own choice is one row its upsert finds.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							NotificationsPostgresqlModule.register() binds each store to its
							token and the alert query runner, on DatabaseService.raw.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					/contract and /routes
				</h2>
				<p className="text-muted-foreground">
					The project publishes the routes per audience, with its own
					permissions. Contract and controllers come from one plan.
				</p>
				<CodeBlock
					code={`import { notificationRoutes, type NotificationRoutesOptions } from '@turystack/nestjs-notifications/contract'
import { NotificationRoutesModule } from '@turystack/nestjs-notifications/routes'

// One permission per route served; a route left out is not served.
const notificationAudiences = {
  audiences: {
    customer: {
      organization: 'query',
      permissions: {
        listNotifications: 'customer:notification.read',
        listNotificationPreferences: 'customer:notification.read',
        updateNotificationPreferences: 'customer:notification.update',
        // …
      },
    },
    console: {
      organization: 'session',
      permissions: {
        listNotifications: 'console:notification.read',
        listNotificationAlerts: 'console:alert.read',
        // …
      },
    },
  },
  // Each app's document names its own topics, categories and alerts as enums.
  alertSources,
  topics,
} satisfies NotificationRoutesOptions<PermissionKey>

defineContract({ routes: [...notificationRoutes(notificationAudiences), …] })

NotificationRoutesModule.register(notificationAudiences)`}
					filename="contract.ts · the API"
					language="ts"
				/>
				<PropsTable props={routes} />
				<p className="text-muted-foreground text-sm">
					Per audience: permissions (required, a subject:action key for each
					operation id served), topicAudience, version and organization. An
					unknown operation id or an empty map fails the boot and the contract.
					The person is always the session’s; another person’s row answers 404.
				</p>
				<p className="text-muted-foreground text-sm">
					With topics and alertSources, the ones forRoot takes, each audience’s
					document closes topic, category and an alert’s id to its own
					(NotificationTopic, NotificationCategory, NotificationAlertId). A row
					of a topic that left the list stays stored, out of the inbox and its
					counts. Without them the fields are open strings.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Preferences</h2>
				<p className="text-muted-foreground">
					A switch is a category on a channel (in_app, email, whatsapp, push).
					Only optional topics offer one, on until the person turns it off. A
					mandatory topic has none: always lists it with its channels.
				</p>
				<CodeBlock
					code={`// GET notification-preferences
{
  "preferences": [
    { "category": "shipping", "channel": "in_app", "enabled": true },
    { "category": "shipping", "channel": "email", "enabled": false }
  ],
  "always": [
    { "topic": "billing.invoice_overdue", "category": "billing", "channels": ["in_app", "email"] }
  ]
}

// PATCH notification-preferences: the switches to change, all or none
{ "preferences": [{ "category": "shipping", "channel": "email", "enabled": true }] }`}
					filename="the wire"
					language="json"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							PATCH refuses a pair that is no switch of the app’s catalog with
							notifications.preference_invalid (400), and saves nothing. The
							instance’s reason, for the log line, is mandatory when only
							mandatory topics offer the pair, else unknown.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A team topic whose permission the session does not hold offers no
							switch and no always line. PATCH still saves such a pair and
							leaves it out of the answer, so switches just read never fail, and
							the choice counts again when the permission comes back.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A switch belongs to an app: the worker applies to a topic only the
							choices of the topic’s own audience. shipping off in the customer
							app leaves shipping on in the console.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A topic of every app has one switch, whichever app changes it. A
							category that mixes both kinds on a channel writes both, and is on
							only when both are.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A category with optional and mandatory topics keeps its switch.
							Turning it off silences the optional ones only.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							NotificationPreferenceService gives the same to the app’s own
							routes: list, always and update.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Organization scope
				</h2>
				<PropsTable props={organizationModes} />
				<p className="text-muted-foreground text-sm">
					A person’s switches of an organization override their own there. The
					worker knows the organization from the send: name organization_id also
					beside workspace_id, which still picks the team. With 'session', a
					session without an organization is refused.
				</p>
			</div>
		</div>
	)
}
