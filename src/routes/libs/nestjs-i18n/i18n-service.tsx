import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-i18n/i18n-service')({
	component: Page,
})

const methods = [
	{
		description: 'Best supported locale, else fallback.',
		name: 'resolve',
		type: '(locale?: string | null) => string',
	},
	{
		description: 'One key in one call; a miss returns the key.',
		name: 't',
		type: '(locale, key, values?) => Promise<string>',
	},
	{
		description: 'One key in one call; a miss rejects.',
		name: 'strict',
		type: '(locale, key, values?) => Promise<string>',
	},
	{
		description: "use-intl's t for resolve(locale), cached per mode.",
		name: 'get',
		type: '(locale?, { strict? }) => Promise<I18nTranslator>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">API</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					I18nService
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Four methods. Typed by I18nRegistry.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Methods</h2>
				<PropsTable props={methods} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">resolve</h2>
				<p className="max-w-3xl text-muted-foreground">
					Same rules as resolveLocale from @turystack/i18n. Takes a stored tag
					or an Accept-Language value.
				</p>
				<CodeBlock
					code={`// locales: ['en', 'pt-br', 'es'], fallback: 'en'
i18n.resolve('pt-BR')               // 'pt-br'
i18n.resolve('pt-PT')               // 'pt-br'
i18n.resolve('de;q=0.9, es;q=0.7')  // 'es'
i18n.resolve(null)                  // 'en'`}
					filename="resolve.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					With no argument it returns the fallback: nestjs-context carries no
					locale. Pass the recipient's.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">t</h2>
				<p className="max-w-3xl text-muted-foreground">
					Translates one key in one call. It calls the t that get caches, so it
					loads nothing again and fails the same way.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Values come third, as t takes them: required when the message has
					params, left out when it has none.
				</p>
				<CodeBlock
					code={`await i18n.t('pt-BR', 'iam.welcome.subject', { name: 'Ana' })
// 'Boas-vindas, Ana!'
await i18n.t('pt-BR', 'iam.invite.cta')
// no params: no values`}
					filename="t.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					For several keys, call get once and use its t: one await, not one per
					key.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">get</h2>
				<p className="max-w-3xl text-muted-foreground">
					Messages load once per resolved locale; concurrent calls share the
					load. pt-BR and pt build one t.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A loader that throws or rejects reaches the caller unchanged and is
					not cached; the next call retries.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					A loader past loaderTimeout rejects with i18n.loader_timeout; so do
					messages that drift, with i18n.messages_invalid.
				</p>
				<CodeBlock
					code={`const t = await i18n.get('pt-BR')

t('iam.invite.subject', { inviter: 'Bia', organization: 'Acme' })
// 'Bia convidou você para Acme'
t('iam.invite.pending', { count: 0 })
// '0 convite pendente' — pt-br plural rules: 0 is one
t('iam.welcome.since', { joined: user.createdAt })
// date in timeZone, UTC by default`}
					filename="get.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">strict</h2>
				<p className="max-w-3xl text-muted-foreground">
					The default t returns the key when it cannot translate. For an email
					that is a raw key in an inbox.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					i18n.strict, same shape as t, rejects with i18n.message_failed
					instead. For several keys, get(locale, {'{ strict: true }'}).
				</p>
				<p className="max-w-3xl text-muted-foreground">
					nestjs-notifications renders e-mail strict: the delivery retries.
				</p>
				<CodeBlock
					code={`await i18n.strict('pt-BR', 'iam.invite.subject', { inviter, organization })
await i18n.strict('pt-BR', 'iam.invite.cta')

const t = await i18n.get('pt-BR', { strict: true })

t('iam.invite.title')
// throws I18nMessageFailedError, code 'i18n.message_failed'
//   key: 'iam.invite.title', reason: 'MISSING_MESSAGE'  (on the error)
t('iam.welcome.since', { joined: 'yesterday' })
//   key: 'iam.welcome.since', reason: 'FORMATTING_ERROR'`}
					filename="strict.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Strict and default t are cached apart. Never text or params in the
					error.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Typing</h2>
				<p className="max-w-3xl text-muted-foreground">
					Augment I18nRegistry once and inject I18nService bare. A wrong key or
					param is a tsc error.
				</p>
				<CodeBlock
					code={`t('iam.invite.title')                       // ✗ not a key
t('iam.invite.subject', { inviter: 'Bia' }) // ✗ organization missing
t('iam.invite.pending', { count: '2' })     // ✗ count is a number

i18n.strict(locale, 'iam.invite.subject')   // ✗ values missing
i18n.t(locale, 'iam.invite.cta', { strict: true }) // ✗ no options: use strict`}
					filename="typing.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Without the registry any key is accepted. I18nTranslator, I18nKey and
					I18nValuesArgs export the types.
				</p>
			</section>
		</div>
	)
}
