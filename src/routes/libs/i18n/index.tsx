import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/i18n/')({
	component: Page,
})

const features = [
	'resolveLocale: pt-BR, pt and pt-PT all land on pt-br',
	'parseAcceptLanguage reads q weights, drops q=0 and *',
	'LocaleMessages: a missing or extra key in a locale fails tsc',
	'checkMessages: a locale vs the base — keys, ICU, arguments',
	'No React, no Nest, no DOM: runs in the browser and Node',
	'One runtime dependency: the ICU parser, for checkMessages',
]

const layers = [
	{
		name: '@turystack/i18n',
		role: 'Locale rules, LocaleMessages, checkMessages. This page.',
	},
	{
		name: 'use-intl',
		role: 'The engine: ICU messages, t, IntlProvider. No generator.',
	},
	{
		name: '@turystack/react-i18n',
		role: 'Component messages for react-ui, following the app locale.',
	},
	{
		name: '@turystack/nestjs-i18n',
		role: 'I18nService: one cached t per locale, for emails.',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/i18n
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The thin layer turystack puts beside use-intl. It owns what the engine
					leaves open: which locale a reader gets, and complete locales.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'pnpm add @turystack/i18n use-intl',
							label: 'pnpm',
						},
						{
							code: 'npm install @turystack/i18n use-intl',
							label: 'npm',
						},
						{
							code: 'yarn add @turystack/i18n use-intl',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/i18n use-intl',
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					use-intl is not a dependency: this package never imports it. The app
					translates with it. checkMessages brings the ICU parser.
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
				<CodeBlock
					code={`import { resolveLocale } from '@turystack/i18n'

import { baseLocale, locales } from './i18n/index.js'

const locale = resolveLocale(navigator.languages, locales, baseLocale)
// 'pt-PT' first in the browser → 'pt-br'`}
					filename="src/main.tsx"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Where it sits</h2>
				<p className="text-muted-foreground">
					App messages live in src/i18n/&lt;locale&gt;/&lt;domain&gt;, one
					namespace per domain, in ICU.
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full text-sm">
						<tbody>
							{layers.map((layer, index) => (
								<tr
									className={
										index < layers.length - 1 ? 'border-border border-b' : ''
									}
									key={layer.name}
								>
									<td className="px-4 py-3 align-top">
										<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-foreground text-xs">
											{layer.name}
										</code>
									</td>
									<td className="px-4 py-3 align-top text-muted-foreground">
										{layer.role}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	)
}
