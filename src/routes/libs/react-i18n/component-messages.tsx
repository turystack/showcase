import { createFileRoute } from '@tanstack/react-router'
import { componentMessagesEn } from '@turystack/react-i18n'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/react-i18n/component-messages')({
	component: Page,
})

/**
 * Read from the English set the package ships, which is typed as the whole
 * `ComponentMessages` — so these can only be the contract's own groups and count. The
 * hand-kept list this replaced was missing a group, and its count was eighteen
 * strings behind.
 */
const GROUPS = Object.keys(componentMessagesEn).sort()

const STRINGS = Object.values(componentMessagesEn).reduce(
	(total, group) => total + Object.keys(group).length,
	0,
)

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Component messages</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					The words the components own
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					"No records found", "Rows per page" — the strings react-ui renders on
					its own, translated, on their own channel.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Why not in your messages
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					A library's wording is not your copy. In your dictionary it would
					clutter autocomplete and turn a patch into a diff.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Wiring</h2>
				<CodeBlock
					code={`import { I18nProvider, useComponentMessages } from '@turystack/react-i18n'
import { TuryProvider } from '@turystack/react-ui'

function Components({ children }: { children: React.ReactNode }) {
  return <TuryProvider messages={useComponentMessages()}>{children}</TuryProvider>
}

// Inside <IntlProvider>: it owns the locale, I18nProvider reads it.
export function Ui({ children }: { children: React.ReactNode }) {
  return (
    <I18nProvider>
      <Components>{children}</Components>
    </I18nProvider>
  )
}`}
					filename="src/ui.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					useComponentMessages must sit inside I18nProvider, which is why
					Components is its own component.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What ships</h2>
				<p className="max-w-3xl text-muted-foreground">
					en, pt-br, es, fr, de and it, complete. A region resolves to its
					language: pt-PT gets pt-br, es-MX gets es, it-CH gets it.
				</p>
				<CodeBlock
					code={`import { resolveComponentMessages, componentMessages } from '@turystack/react-i18n'

resolveComponentMessages('pt-PT') === componentMessages['pt-br']  // true

// AppConfig registers Locale: 'en' | 'nl'
<I18nProvider />
//  → Property 'componentMessages' is missing: 'nl' is not a shipped language`}
					filename="component-messages.ts"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Overriding</h2>
				<p className="max-w-3xl text-muted-foreground">
					defineComponentMessages takes a whole set, or a set plus the strings
					to change. Everything you did not name survives.
				</p>
				<CodeBlock
					code={`import { defineComponentMessages, I18nProvider, componentMessages } from '@turystack/react-i18n'

// Module scope: an inline object is a new set on every render.
const appComponentMessages = {
  'pt-br': defineComponentMessages(componentMessages['pt-br'], {
    editableText: { save: 'Gravar' },   // 'edit' and the rest survive
  }),
}

<I18nProvider componentMessages={appComponentMessages} />`}
					filename="src/ui.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The shape</h2>
				<p className="max-w-3xl text-muted-foreground">
					<code className="bg-muted px-1 py-0.5">ComponentMessages</code> is{' '}
					{STRINGS} strings in {GROUPS.length} groups: one per component that
					speaks on its own, plus{' '}
					<code className="bg-muted px-1 py-0.5">queryDsl</code> for its codes.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					<code className="bg-muted px-1 py-0.5">PartialComponentMessages</code>{' '}
					is the same tree with every string optional.
				</p>
				<div className="flex flex-wrap gap-2">
					{GROUPS.map((group) => (
						<code
							className="rounded-lg border border-border bg-muted px-2 py-1 font-mono text-xs"
							key={group}
						>
							{group}
						</code>
					))}
				</div>
			</section>
		</div>
	)
}
