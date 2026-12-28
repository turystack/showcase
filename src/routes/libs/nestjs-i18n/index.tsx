import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-i18n/')({
	component: Page,
})

const features = [
	'One global I18nService, typed app-wide by augmentation',
	'resolve takes a stored locale or an Accept-Language value',
	't translates one key in one call; get returns the t for many',
	"Both share use-intl's t, built once per locale and cached",
	'Wrong key or param fails tsc; a strict t throws at runtime',
	'Each locale checked against the fallback: keys, ICU, args',
	'Bad options or drifted messages fail the boot',
	'Translates emails only: errors stay codes',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-i18n
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Server-side translations over use-intl, for what the backend sends to
					a person.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'pnpm add @turystack/nestjs-i18n @turystack/i18n @turystack/exceptions use-intl react',
							label: 'pnpm',
						},
						{
							code: 'npm install @turystack/nestjs-i18n @turystack/i18n @turystack/exceptions use-intl react',
							label: 'npm',
						},
						{
							code: 'yarn add @turystack/nestjs-i18n @turystack/i18n @turystack/exceptions use-intl react',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-i18n @turystack/i18n @turystack/exceptions use-intl react',
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					react is a peer because use-intl/core imports it at runtime, even on a
					server that renders nothing.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					{features.map((feature) => (
						<li
							className="flex items-start gap-2"
							key={feature}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Quick usage</h2>
				<p className="text-muted-foreground">
					Register once in the app root, with every locale's messages: a server
					bundles them all.
				</p>
				<CodeBlock
					code={`import { Module } from '@nestjs/common'
import { I18nModule } from '@turystack/nestjs-i18n'

import en from '@/i18n/en/index.js'
import { baseLocale, locales } from '@/i18n/index.js'
import ptBr from '@/i18n/pt-br/index.js'

@Module({
  imports: [
    I18nModule.forRoot({
      locales,
      fallback: baseLocale,
      messages: { en, 'pt-br': ptBr },
    }),
  ],
})
export class AppModule {}`}
					filename="src/app.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Register the base locale's type once; I18nService is typed everywhere.
				</p>
				<CodeBlock
					code={`import type { Messages } from '@/i18n/index.js'

declare module '@turystack/nestjs-i18n' {
  interface I18nRegistry {
    messages: Messages
  }
}`}
					filename="src/i18n/nestjs-i18n.d.ts"
					language="ts"
				/>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
import { I18nService } from '@turystack/nestjs-i18n'

@Injectable()
export class SendWelcomeEmail {
  constructor(private readonly i18nService: I18nService) {}

  async execute(user: User) {
    // 'pt-BR' → 'pt-br'; strict: a missing key throws, never sent raw
    return this.i18nService.strict(user.locale, 'iam.welcome.subject', {
      name: user.name,
    })
  }
}`}
					filename="src/domains/iam/use-cases/send-welcome-email.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					For several keys, get the t once and call it per key: the same cached
					t.
				</p>
				<CodeBlock
					code={`const t = await this.i18n.get(user.locale, { strict: true })

const subject = t('iam.invite.subject', { inviter, organization })
const cta = t('iam.invite.cta')`}
					filename="src/domains/iam/use-cases/send-invite-email.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Scope</h2>
				<p className="text-muted-foreground">
					An error leaves the API as its code; the client translates it. The
					backend translates only what it sends: emails.
				</p>
			</div>
		</div>
	)
}
