import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/react-i18n/')({
	component: Page,
})

const features = [
	'Ships the words react-ui renders, in en, pt-br, es, fr, de and it',
	'pt-BR, pt-PT and es-MX get the labels of their language',
	'A locale outside those languages must bring its labels',
	'Follows the use-intl locale: one state change moves both',
	'No DOM: a stray window fails the build, not a Node test',
]

function Page() {
	return (
		<div className="space-y-8">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/react-i18n
				</h1>
				<div className="mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground">
					<p>
						The component messages of @turystack/react-ui, translated, and the
						Provider that serves them.
					</p>
					<p>
						Your own copy comes from use-intl. This package follows its locale.
					</p>
				</div>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'pnpm add @turystack/react-i18n @turystack/i18n use-intl',
							label: 'pnpm',
						},
						{
							code: 'npm install @turystack/react-i18n @turystack/i18n use-intl',
							label: 'npm',
						},
						{
							code: 'yarn add @turystack/react-i18n @turystack/i18n use-intl',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/react-i18n @turystack/i18n use-intl',
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					Peers: <code className="bg-muted px-1 py-0.5">react</code> &gt;= 19,{' '}
					<code className="bg-muted px-1 py-0.5">@turystack/i18n</code> and{' '}
					<code className="bg-muted px-1 py-0.5">use-intl</code>.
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

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { I18nProvider, useComponentMessages } from '@turystack/react-i18n'
import { TuryProvider } from '@turystack/react-ui'
import { IntlProvider } from 'use-intl'

export function Ui({ locale, messages, timeZone, children }: UiProps) {
  return (
    <IntlProvider locale={locale} messages={messages} timeZone={timeZone}>
      <I18nProvider>
        <Components>{children}</Components>
      </I18nProvider>
    </IntlProvider>
  )
}

function Components({ children }: { children: React.ReactNode }) {
  return <TuryProvider messages={useComponentMessages()}>{children}</TuryProvider>
}`}
					filename="src/ui.tsx"
					language="tsx"
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">
					Two channels, one locale
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A component library's words are not your copy. They stay apart; the
					locale they share has one owner.
				</p>
			</div>
		</div>
	)
}
