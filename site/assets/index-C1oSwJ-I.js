import{j as e}from"./index-CTlDq7Xf.js";import{C as t}from"./CodeBlock-Bf8lfgvL.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const a=["Ships the words react-ui renders, in en, pt-br, es, fr, de and it","pt-BR, pt-PT and es-MX get the labels of their language","A locale outside those languages must bring its labels","Follows the use-intl locale: one state change moves both","No DOM: a stray window fails the build, not a Node test"];function i(){return e.jsxs("div",{className:"space-y-8",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/react-i18n"}),e.jsxs("div",{className:"mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground",children:[e.jsx("p",{children:"The component messages of @turystack/react-ui, translated, and the Provider that serves them."}),e.jsx("p",{children:"Your own copy comes from use-intl. This package follows its locale."})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(t,{tabs:[{code:"pnpm add @turystack/react-i18n @turystack/i18n use-intl",label:"pnpm"},{code:"npm install @turystack/react-i18n @turystack/i18n use-intl",label:"npm"},{code:"yarn add @turystack/react-i18n @turystack/i18n use-intl",label:"yarn"},{code:"bun add @turystack/react-i18n @turystack/i18n use-intl",label:"bun"}]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Peers: ",e.jsx("code",{className:"bg-muted px-1 py-0.5",children:"react"})," >= 19,"," ",e.jsx("code",{className:"bg-muted px-1 py-0.5",children:"@turystack/i18n"})," and"," ",e.jsx("code",{className:"bg-muted px-1 py-0.5",children:"use-intl"}),"."]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:a.map(s=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:s})]},s))})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:`import { I18nProvider, useComponentMessages } from '@turystack/react-i18n'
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
}`,filename:"src/ui.tsx",language:"tsx"})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Two channels, one locale"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"A component library's words are not your copy. They stay apart; the locale they share has one owner."})]})]})}export{i as component};
