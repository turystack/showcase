import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-notifications/environment')({
	component: Page,
})

const keys = [
	{
		description: 'The sender; unset keeps e-mails in memory.',
		name: 'EMAIL_FROM',
		required: false,
		type: 'string',
	},
	{
		default: 'local',
		description: 'local, kapso or meta.',
		name: 'WHATSAPP_DELIVERY',
		required: false,
		type: "'kapso' | 'local' | 'meta'",
	},
	{
		description: 'The business number messages leave from (meta, kapso).',
		name: 'WHATSAPP_PHONE_NUMBER_ID',
		required: false,
		type: 'string',
	},
	{
		description: 'The Cloud API token (meta).',
		name: 'WHATSAPP_ACCESS_TOKEN',
		required: false,
		type: 'string',
	},
	{
		description: 'The Kapso project key (kapso).',
		name: 'KAPSO_API_KEY',
		required: false,
		type: 'string',
	},
	{
		default: 'local',
		description: 'local or live.',
		name: 'PUSH_DELIVERY',
		required: false,
		type: "'local' | 'live'",
	},
	{
		description: 'Apple’s 10-character ids.',
		name: 'APNS_KEY_ID · APNS_TEAM_ID',
		required: false,
		type: 'string',
	},
	{
		description: 'The .p8 key’s PEM; \\n escapes accepted.',
		name: 'APNS_PRIVATE_KEY',
		required: false,
		type: 'string',
	},
	{
		description: 'Bundle id by audience: member=com.acme.member,…',
		name: 'APNS_BUNDLE_IDS',
		required: false,
		type: 'string',
	},
	{
		default: 'production',
		description: 'production or sandbox.',
		name: 'APNS_ENVIRONMENT',
		required: false,
		type: "'production' | 'sandbox'",
	},
	{
		description: 'The service account key’s JSON.',
		name: 'FCM_SERVICE_ACCOUNT',
		required: false,
		type: 'string',
	},
	{
		description:
			'The Event API’s HTTP endpoint, http:// or https://, ending in /event.',
		name: 'REALTIME_EVENTS_ENDPOINT',
		required: false,
		type: 'url',
	},
	{
		description: 'Its namespaces, comma-separated (user,chat).',
		name: 'REALTIME_EVENTS_NAMESPACES',
		required: false,
		type: 'string[]',
	},
	{
		description:
			'The signing region; unset, read from the endpoint’s AWS host. Any other host (the emulator) needs it.',
		name: 'REALTIME_EVENTS_REGION',
		required: false,
		type: 'string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Environment
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					notificationsEnvironmentSchema is the lib’s slice of the config
					schema. Every key is optional; without one each channel stays local.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					notificationsEnvironmentSchema
				</h2>
				<CodeBlock
					code={`import { notificationsEnvironmentSchema } from '@turystack/nestjs-notifications'

export const configSchema = defineConfigSchema({
  ...notificationsEnvironmentSchema.shape,
  // the project's own keys
})`}
					filename="apps/api/src/config.ts"
					language="ts"
				/>
				<PropsTable props={keys} />
				<p className="text-muted-foreground text-sm">
					pushOptionsOf(values) and realtimeOptionsOf(values) turn the parsed
					values into the push and realtime options. APNs is set only when its
					four keys are. forRoot fails the boot on a combination it cannot use,
					such as PUSH_DELIVERY=live without a key.
				</p>
			</div>
		</div>
	)
}
