import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-i18n/i18n-module')({
	component: Page,
})

const options = [
	{
		description: 'Supported locales, as the folders spell them.',
		name: 'locales',
		required: true,
		type: 'readonly string[]',
	},
	{
		description: 'Served when nothing matches; one of locales.',
		name: 'fallback',
		required: true,
		type: 'string',
	},
	{
		description: 'Each locale: its messages, or a loader for them.',
		name: 'messages',
		required: true,
		type: 'Record<string, Messages | (() => …)>',
	},
	{
		default: "'UTC'",
		description: 'IANA time zone for {date, date, short} and kin.',
		name: 'timeZone',
		type: 'string',
	},
	{
		default: '10_000',
		description: 'Ms a loader may run; then i18n.loader_timeout.',
		name: 'loaderTimeout',
		type: 'number',
	},
	{
		default: 'Logger.warn',
		description: 'Called on a missing key or a failed format.',
		name: 'onError',
		type: '(error: IntlError) => void',
	},
]

const failures = [
	'locales is empty',
	'a locale or fallback Intl rejects: pt-br, not pt_BR',
	'a locale is listed twice (case ignored)',
	'fallback is not one of locales',
	'a locale has no messages, or messages has an unknown locale',
	'an object locale drifts from fallback: i18n.messages_invalid',
	'timeZone is not an IANA time zone',
	'loaderTimeout is not a positive number of ms',
	'onError is not a function',
	'a (config) => options factory without ConfigModule',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">API</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					I18nModule
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					forRoot registers I18nService for the whole app. Global: register it
					once, in the app root.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Options</h2>
				<PropsTable props={options} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">From config</h2>
				<p className="max-w-3xl text-muted-foreground">
					A (config) =&gt; options factory receives ConfigService from
					nestjs-config at boot.
				</p>
				<CodeBlock
					code={`I18nModule.forRoot((config) => ({
  locales,
  fallback: config.get('DEFAULT_LOCALE'),
  messages,
  timeZone: config.get('TZ'),
}))`}
					filename="src/app.module.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Fails the boot when
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					{failures.map((failure) => (
						<li
							className="flex items-start gap-2"
							key={failure}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{failure}</span>
						</li>
					))}
				</ul>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">messages</h2>
				<p className="max-w-3xl text-muted-foreground">
					Plain objects are the usual case. A loader runs once per locale; a
					rejection or timeout is retried on the next get.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Only a module namespace is unwrapped. A plain object with a default
					key is messages.
				</p>
				<CodeBlock
					code={`messages: {
  en,                                         // the object
  'pt-br': () => ptBr,                        // a sync loader
  es: () => import('@/i18n/es/index.js'),     // a module's default
}`}
					filename="messages.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Each locale satisfies LocaleMessages&lt;typeof en&gt;, so with the
					registry set a missing key fails the build.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Checked against the fallback
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					checkMessages runs on every locale: same keys, valid ICU, same
					arguments. tsc cannot see {'{org}'} written for {'{organization}'}.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Objects are checked at boot; a loader's result when it loads, and it
					is not cached.
				</p>
				<CodeBlock
					code={`// pt-br: '{inviter} convidou você para {org}'
I18nMessagesInvalidError  // code: 'i18n.messages_invalid'
  locale: 'pt-br', keys: ['iam.invite.subject']  // on the error, not the body
  problems: [{ key, kind: 'arguments', expected, actual }]`}
					filename="boot.log"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">onError</h2>
				<p className="max-w-3xl text-muted-foreground">
					The default t returns the key and warns with the code and the key,
					never params or text. A strict t throws instead.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					In production too: a call missing its params fails, never the raw
					template.
				</p>
				<CodeBlock
					code={`// [I18n] MISSING_MESSAGE 'iam.invite.title' (pt-br)
// [I18n] FORMATTING_ERROR 'iam.invite.subject' (pt-br)

onError: (error) => metrics.increment('i18n.' + error.code)`}
					filename="on-error.ts"
					language="ts"
				/>
			</section>
		</div>
	)
}
