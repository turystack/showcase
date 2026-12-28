import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/i18n/messages')({
	component: Page,
})

const checks = [
	'missing or extra: keys, at any depth',
	'branch: a message where a group is, or the reverse',
	'invalid: ICU that does not parse, like a plural left open',
	'arguments: other names or types, inside plural and tags too',
	'key: a key with a dot, which use-intl rejects',
]

const catches = [
	'A key the base locale has and this one lacks',
	'A key this one has and the base locale does not',
	'A branch written as a string, or a string as a branch',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Guides</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Locale messages
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					No generator: messages are plain TypeScript. LocaleMessages keeps
					every locale the same shape as the base.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Layout</h2>
				<p className="max-w-3xl text-muted-foreground">
					One namespace per domain, a folder per locale. Web and API write the
					same tree.
				</p>
				<CodeBlock
					code={`src/i18n/
  en/
    iam/index.ts        // export default { … } as const
    index.ts            // export default { iam } as const
  pt-br/
    iam/index.ts        // satisfies LocaleMessages<typeof enIam>
    index.ts            // satisfies LocaleMessages<typeof en>
  index.ts              // locales, baseLocale, Locale, Messages
  use-intl.d.ts         // AppConfig: Locale and Messages`}
					filename="tree"
					language="text"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">LocaleMessages</h2>
				<p className="max-w-3xl text-muted-foreground">
					The base locale is as const. Every other one satisfies its
					LocaleMessages: same keys, any wording.
				</p>
				<CodeBlock
					code={`// src/i18n/en/iam/index.ts
export default {
  invite: {
    subject: 'You were invited to {orgName}',
    pending: '{count, plural, one {# invite} other {# invites}}',
  },
} as const

// src/i18n/pt-br/iam/index.ts
import type { LocaleMessages } from '@turystack/i18n'
import type enIam from '../../en/iam/index.js'

export default {
  invite: {
    subject: 'Você foi convidado para {orgName}',
    pending: '{count, plural, one {# convite} other {# convites}}',
  },
} satisfies LocaleMessages<typeof enIam>`}
					filename="src/i18n"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					{catches.map((item) => (
						<li
							className="flex items-start gap-2"
							key={item}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{item}</span>
						</li>
					))}
				</ul>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Only a type: nothing of it reaches the bundle.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">checkMessages</h2>
				<p className="max-w-3xl text-muted-foreground">
					tsc sees keys, not what is inside a string. checkMessages compares a
					locale with the base at runtime.
				</p>
				<ul className="space-y-2 text-muted-foreground">
					{checks.map((item) => (
						<li
							className="flex items-start gap-2"
							key={item}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{item}</span>
						</li>
					))}
				</ul>
				<CodeBlock
					code={`// src/i18n/messages.test.ts
import { checkMessages } from '@turystack/i18n'

import en from './en/index.js'
import { loadMessages, locales } from './index.js'

it.each(locales)('%s matches the base', async (locale) => {
  expect(checkMessages(en, await loadMessages(locale))).toEqual([])
})

// pt-br: '{inviter} convidou você para {org}'
// [{ key: 'iam.invite.subject', kind: 'arguments',
//    expected: ['inviter:argument', 'organization:argument'],
//    actual: ['inviter:argument', 'org:argument'] }]`}
					filename="src/i18n/messages.test.ts"
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A problem names the key and the kind, never the text. Against itself,
					the base reports its own bad ICU.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Typing t</h2>
				<p className="max-w-3xl text-muted-foreground">
					Augment use-intl/core once. The server imports only the core, so one
					declaration serves web and API.
				</p>
				<CodeBlock
					code={`// src/i18n/use-intl.d.ts
import type { Locale, Messages } from './index.js'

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
		</div>
	)
}
