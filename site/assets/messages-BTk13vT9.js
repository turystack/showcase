import{j as e}from"./index-BESOQmC5.js";import{C as a}from"./CodeBlock-j_0jTQfM.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";const t=["missing or extra: keys, at any depth","branch: a message where a group is, or the reverse","invalid: ICU that does not parse, like a plural left open","arguments: other names or types, inside plural and tags too","key: a key with a dot, which use-intl rejects"],n=["A key the base locale has and this one lacks","A key this one has and the base locale does not","A branch written as a string, or a string as a branch"];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Guides"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Locale messages"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"No generator: messages are plain TypeScript. LocaleMessages keeps every locale the same shape as the base."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Layout"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"One namespace per domain, a folder per locale. Web and API write the same tree."}),e.jsx(a,{code:`src/i18n/
  en/
    iam/index.ts        // export default { … } as const
    index.ts            // export default { iam } as const
  pt-br/
    iam/index.ts        // satisfies LocaleMessages<typeof enIam>
    index.ts            // satisfies LocaleMessages<typeof en>
  index.ts              // locales, baseLocale, Locale, Messages
  use-intl.d.ts         // AppConfig: Locale and Messages`,filename:"tree",language:"text"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"LocaleMessages"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"The base locale is as const. Every other one satisfies its LocaleMessages: same keys, any wording."}),e.jsx(a,{code:`// src/i18n/en/iam/index.ts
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
} satisfies LocaleMessages<typeof enIam>`,filename:"src/i18n",language:"ts"}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:n.map(s=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:s})]},s))}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"Only a type: nothing of it reaches the bundle."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"checkMessages"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"tsc sees keys, not what is inside a string. checkMessages compares a locale with the base at runtime."}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:t.map(s=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:s})]},s))}),e.jsx(a,{code:`// src/i18n/messages.test.ts
import { checkMessages } from '@turystack/i18n'

import en from './en/index.js'
import { loadMessages, locales } from './index.js'

it.each(locales)('%s matches the base', async (locale) => {
  expect(checkMessages(en, await loadMessages(locale))).toEqual([])
})

// pt-br: '{inviter} convidou você para {org}'
// [{ key: 'iam.invite.subject', kind: 'arguments',
//    expected: ['inviter:argument', 'organization:argument'],
//    actual: ['inviter:argument', 'org:argument'] }]`,filename:"src/i18n/messages.test.ts",language:"ts"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"A problem names the key and the kind, never the text. Against itself, the base reports its own bad ICU."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Typing t"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Augment use-intl/core once. The server imports only the core, so one declaration serves web and API."}),e.jsx(a,{code:`// src/i18n/use-intl.d.ts
import type { Locale, Messages } from './index.js'

declare module 'use-intl/core' {
  interface AppConfig {
    Locale: Locale
    Messages: Messages
  }
}`,filename:"src/i18n/use-intl.d.ts",language:"ts"})]})]})}export{c as component};
