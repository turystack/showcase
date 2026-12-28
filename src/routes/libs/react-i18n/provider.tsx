import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/react-i18n/provider')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Runtime</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Provider and locale sync
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					I18nProvider holds no locale. It reads use-intl's useLocale, so it
					sits inside IntlProvider.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">I18nProvider</h2>
				<PropsTable
					props={[
						{
							description:
								'Your message sets by locale; overrides shipped ones.',
							name: 'componentMessages',
							type: 'Partial<Record<L, ComponentMessages>>',
						},
						{
							description: 'The tree that reads the messages.',
							name: 'children',
							type: 'ReactNode',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					L is the Locale you register in use-intl. componentMessages turns
					required when a language is not en, es or pt.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Hooks</h2>
				<PropsTable
					props={[
						{
							description: 'The messages TuryProvider takes.',
							name: 'useComponentMessages',
							type: '() => ComponentMessages',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					It throws outside an I18nProvider. For the locale itself, use
					use-intl's useLocale.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">LocaleProvider</h2>
				<p className="max-w-3xl text-muted-foreground">
					Owns the locale and its messages, and wraps IntlProvider and
					I18nProvider. Generic over your locales and messages.
				</p>
				<PropsTable
					props={[
						{
							description: 'locales, baseLocale, localeTags, loadMessages',
							name: 'catalog',
							required: true,
							type: 'LocaleCatalog<TLocale, TMessages>',
						},
						{
							description: 'The locale of the first render.',
							name: 'locale',
							required: true,
							type: 'TLocale',
						},
						{
							description: 'Its messages, loaded before the first render.',
							name: 'messages',
							required: true,
							type: 'TMessages',
						},
						{
							description: 'Message sets by locale, as I18nProvider takes.',
							name: 'componentMessages',
							type: 'ComponentMessagesProp<TLocale>',
						},
					]}
				/>
				<CodeBlock
					code={`import { initialLocale, LocaleProvider } from '@turystack/react-i18n'

import { catalog } from '@/i18n'

const locale = initialLocale(catalog) // stored choice, browser, then base
const messages = await catalog.loadMessages(locale)

createRoot(root).render(
  <LocaleProvider catalog={catalog} locale={locale} messages={messages}>
    <App />
  </LocaleProvider>,
)`}
					filename="src/main.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Switching</h2>
				<p className="max-w-3xl text-muted-foreground">
					Loads the next messages, then switches copy and component messages
					together. A failed load keeps the current locale.
				</p>
				<PropsTable
					props={[
						{
							description: 'The person chose one; it is stored.',
							name: 'switchLocale',
							type: '(next: TLocale | null) => void',
						},
						{
							description: 'Follows the profile, unless one was chosen.',
							name: 'adoptLocale',
							type: '(next: TLocale) => void',
						},
						{
							description: "Formats dates in the profile's zone.",
							name: 'adoptTimeZone',
							type: '(timeZone: string) => void',
						},
					]}
				/>
				<CodeBlock
					code={`import { useLocaleSwitch } from '@turystack/react-i18n'

const { switchLocale } = useLocaleSwitch()

<Select onChange={switchLocale} options={localeOptions} value={locale} />`}
					filename="locale-picker.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}
