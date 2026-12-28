import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/react-i18n/app-translations')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">App translations</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Your copy is use-intl
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The app's own words live in src/i18n as plain objects, read with
					useTranslations. This package only follows the locale.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The base locale</h2>
				<p className="max-w-3xl text-muted-foreground">
					ICU messages in an object marked as const. Its shape is the contract
					every other locale is checked against.
				</p>
				<CodeBlock
					code={`export default {
  empty: 'Your cart is empty',
  items: '{count, plural, one {# item} other {# items}}',
} as const`}
					filename="src/i18n/en/cart/index.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					One namespace per domain, plus app for layout text.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Other locales</h2>
				<p className="max-w-3xl text-muted-foreground">
					satisfies LocaleMessages from @turystack/i18n: a missing or invented
					key fails tsc in that file.
				</p>
				<CodeBlock
					code={`import type { LocaleMessages } from '@turystack/i18n'

import type en from '../../en/cart/index.js'

export default {
  empty: 'Seu carrinho está vazio',
  items: '{count, plural, one {# item} other {# itens}}',
} satisfies LocaleMessages<typeof en>`}
					filename="src/i18n/pt-br/cart/index.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Registering</h2>
				<p className="max-w-3xl text-muted-foreground">
					One augmentation types every key, param and locale. It goes in
					use-intl/core, the one module web and server both import.
				</p>
				<CodeBlock
					code={`import type { Locale, Messages } from './index.js'

declare module 'use-intl/core' {
  interface AppConfig {
    Locale: Locale
    Messages: Messages
  }
}`}
					filename="src/i18n/use-intl.d.ts"
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Reading</h2>
				<CodeBlock
					code={`import { useTranslations } from 'use-intl'

export function Cart({ count }: { count: number }) {
  const t = useTranslations('cart')

  return <p>{count === 0 ? t('empty') : t('items', { count })}</p>
}`}
					filename="src/domains/cart/components/cart.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A wrong key or a missing count fails tsc. No generator, no build step.
				</p>
			</section>
		</div>
	)
}
