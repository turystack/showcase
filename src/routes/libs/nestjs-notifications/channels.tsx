import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-notifications/channels')({
	component: Page,
})

const localModes = [
	{
		default: 'unset',
		description:
			'Unset or blank: rendered and kept in EmailOutbox (the most recent 1000). Set: SES, or the transport named.',
		name: 'EMAIL_FROM',
		required: false,
		type: 'e-mail',
	},
	{
		default: 'local',
		description:
			'local: kept in WhatsAppOutbox, Meta never called. meta: the Cloud API. kapso: Kapso.',
		name: 'WHATSAPP_DELIVERY',
		required: false,
		type: 'WhatsApp',
	},
	{
		default: 'local',
		description:
			'local: the local push outbox, nothing sent. live: APNs and FCM by the device’s platform.',
		name: 'PUSH_DELIVERY',
		required: false,
		type: 'push',
	},
	{
		default: 'unset',
		description: 'Unset: the local realtime outbox keeps every event.',
		name: 'REALTIME_EVENTS_ENDPOINT',
		required: false,
		type: 'realtime',
	},
]

// Each page is nestjs-notifications' own render, copied by `pnpm examples:write`.
const previews = [
	{
		label: 'en',
		src: '/examples/nestjs-notifications/invite.en.html',
		subject: 'Invitation to Acme Labs',
	},
	{
		label: 'pt-BR',
		src: '/examples/nestjs-notifications/invite.pt-BR.html',
		subject: 'Convite para Acme Labs',
	},
]

function Page() {
	const [locale, setLocale] = useState('en')
	const current = previews.find((preview) => preview.label === locale)

	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Channels
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					In-app, e-mail, WhatsApp and push, delivered by the worker once each.
					Without configuration every channel stays local.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In-app</h2>
				<p className="text-muted-foreground">
					With inApp, the worker records one inbox row per fact and person,
					keyed {'<topic>:<user_id>:<identifier>'}: a redelivered fact gets the
					row already there. The person’s preferences (category × channel)
					decide each channel; a mandatory topic ignores them. A contact, who
					has no account, gets no inbox row and no push.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					E-mail: defineEmail
				</h2>
				<CodeBlock
					code={`import { defineEmail, EmailButton, EmailHeading, EmailStrong, EmailText } from '@turystack/nestjs-notifications/email'

type InviteProperties = { org_name: string; url: string }

export const inviteEmail = defineEmail<InviteProperties>({
  id: 'iam.invite',
  subject: (t, properties) => t('iam.emails.invite.subject', { orgName: properties.org_name }),
  preview: (t, properties) => t('iam.emails.invite.preview', { orgName: properties.org_name }),
  render: (t, properties) => (
    <>
      <EmailHeading>{t('iam.emails.invite.title')}</EmailHeading>
      <EmailText>
        {t.rich('iam.emails.invite.body', {
          orgName: properties.org_name,
          strong: (chunks) => <EmailStrong>{chunks}</EmailStrong>,
        })}
      </EmailText>
      <EmailButton href={properties.url}>{t('iam.emails.invite.cta')}</EmailButton>
    </>
  ),
})`}
					filename="domains/iam/src/notifications/emails/invite.email.tsx"
					language="tsx"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							render is the body only: email.layout ({'{ brand, stage }'}) wraps
							it in the card, the logo, the signature and, off prd, the test
							banner.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Rendered with the strict t of nestjs-i18n: a missing key fails the
							render (notifications.render_failed), so a raw key never reaches
							an inbox.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Transport: {'{ ses }'} (default), {'{ smtp }'} or {'{ custom }'}.
							SendEmail is not idempotent: a retry may send twice.
						</span>
					</li>
				</ul>
				<div className="overflow-hidden rounded-lg border border-border">
					<div className="flex flex-wrap items-center gap-2 border-border border-b bg-muted/40 px-3 py-2">
						{previews.map((preview) => (
							<button
								className={`rounded-md px-2.5 py-1 font-medium text-xs ${
									preview.label === locale
										? 'bg-background text-foreground shadow-sm'
										: 'text-muted-foreground hover:text-foreground'
								}`}
								key={preview.label}
								onClick={() => setLocale(preview.label)}
								type="button"
							>
								{preview.label}
							</button>
						))}
						<span className="ml-auto truncate text-muted-foreground text-xs">
							Subject: {current?.subject}
						</span>
					</div>
					<iframe
						className="h-[26rem] w-full bg-white"
						src={current?.src}
						title={`Invite email rendered in ${locale}`}
					/>
				</div>
				<p className="text-muted-foreground text-sm">
					A static snapshot of the lib’s own render, one locale per tab.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">WhatsApp</h2>
				<p className="text-muted-foreground">
					A template message approved in WhatsApp Manager first. The project
					declares its name, languages and variable values; name and languages
					usually come per environment.
				</p>
				<CodeBlock
					code={`import { defineWhatsAppAuthentication } from '@turystack/nestjs-notifications/whatsapp'
import { z } from 'zod'

export const codeWhatsApp = defineWhatsAppAuthentication({
  id: 'iam.code',
  env: {
    name: 'WHATSAPP_OTP_TEMPLATE_NAME',
    languages: 'WHATSAPP_OTP_TEMPLATE_LANGUAGES',
  },
  properties: z.object({ code: z.string() }),
  code: (properties) => properties.code,
})`}
					filename="domains/iam/src/notifications/whatsapp/code.whatsapp.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							defineWhatsAppAuthentication is Meta’s authentication category
							with the copy-code button; defineWhatsApp(
							{'{ id, name, components }'}) is any other template.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The first language is the fallback; the person’s locale picks one
							by language and region.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							With meta, a template without a name fails the boot naming the
							variable. Meta deduplicates nothing, so the transport retries only
							what Meta never took (delivery.retry 'safe').
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Push</h2>
				<p className="text-muted-foreground">
					The topic’s push function receives the person’s strict t and the
					payload, renders once per person, then sends to each active device of
					the apps that show the topic.
				</p>
				<CodeBlock
					code={`push: {
  ...pushOptionsOf({
    PUSH_DELIVERY: config.get('PUSH_DELIVERY'),
    APNS_KEY_ID: config.get('APNS_KEY_ID'),
    APNS_TEAM_ID: config.get('APNS_TEAM_ID'),
    APNS_PRIVATE_KEY: config.get('APNS_PRIVATE_KEY'),
    APNS_BUNDLE_IDS: config.get('APNS_BUNDLE_IDS'),
    APNS_ENVIRONMENT: config.get('APNS_ENVIRONMENT'),
    FCM_SERVICE_ACCOUNT: config.get('FCM_SERVICE_ACCOUNT'),
  }),
  // An app that shows another audience's topics.
  topicAudiences: { management: 'console' },
},`}
					filename="forRoot"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							APNs: HTTP/2 to api.push.apple.com (api.sandbox.push.apple.com
							with sandbox), an ES256 token from the .p8 key renewed every 50
							minutes.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							FCM: HTTP v1 messages:send, with a bearer token from the service
							account.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A token refused for good marks the device (invalidated_at) and
							does not fail the run; anything else throws PushProviderError and
							is retried.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Local mode and outboxes
				</h2>
				<p className="text-muted-foreground">
					One forRoot serves the stage and the developer machine. Each message
					is still validated, translated and rendered, then kept.
				</p>
				<PropsTable props={localModes} />
				<CodeBlock
					code={`class EmailOutbox {
  readonly isInMemory: boolean
  messages(): CapturedEmail[]
  messagesTo(address: string): CapturedEmail[]
  subscribe(listener: (message: CapturedEmail) => void | Promise<void>): () => void
  clear(): void
}

class WhatsAppOutbox {
  readonly isInMemory: boolean
  messages(): CapturedWhatsApp[]
  messagesTo(number: string): CapturedWhatsApp[] // compared by digits
  subscribe(listener: (message: CapturedWhatsApp) => void | Promise<void>): () => void
  clear(): void
}`}
					filename="@turystack/nestjs-notifications/email · /whatsapp"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					On the local AWS emulator the WhatsApp local inbox also files each
					message on the emulator’s SES, where the test inbox of nestjs-testing
					reads it like an e-mail. printInMemoryMessages prints what was kept to
					stdout.
				</p>
			</div>
		</div>
	)
}
