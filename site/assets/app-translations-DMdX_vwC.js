import{j as e}from"./index-DDdT-VUl.js";import{C as s}from"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"App translations"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Your copy is use-intl"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"The app's own words live in src/i18n as plain objects, read with useTranslations. This package only follows the locale."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The base locale"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"ICU messages in an object marked as const. Its shape is the contract every other locale is checked against."}),e.jsx(s,{code:`export default {
  empty: 'Your cart is empty',
  items: '{count, plural, one {# item} other {# items}}',
} as const`,filename:"src/i18n/en/cart/index.ts",language:"ts"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"One namespace per domain, plus app for layout text."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Other locales"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"satisfies LocaleMessages from @turystack/i18n: a missing or invented key fails tsc in that file."}),e.jsx(s,{code:`import type { LocaleMessages } from '@turystack/i18n'

import type en from '../../en/cart/index.js'

export default {
  empty: 'Seu carrinho está vazio',
  items: '{count, plural, one {# item} other {# itens}}',
} satisfies LocaleMessages<typeof en>`,filename:"src/i18n/pt-br/cart/index.ts",language:"ts"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Registering"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"One augmentation types every key, param and locale. It goes in use-intl/core, the one module web and server both import."}),e.jsx(s,{code:`import type { Locale, Messages } from './index.js'

declare module 'use-intl/core' {
  interface AppConfig {
    Locale: Locale
    Messages: Messages
  }
}`,filename:"src/i18n/use-intl.d.ts",language:"ts"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Reading"}),e.jsx(s,{code:`import { useTranslations } from 'use-intl'

export function Cart({ count }: { count: number }) {
  const t = useTranslations('cart')

  return <p>{count === 0 ? t('empty') : t('items', { count })}</p>
}`,filename:"src/domains/cart/components/cart.tsx",language:"tsx"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"A wrong key or a missing count fails tsc. No generator, no build step."})]})]})}export{i as component};
