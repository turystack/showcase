import{j as e,aQ as o}from"./index-F7w5fGnK.js";import{C as t}from"./CodeBlock-D9zHDkNF.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";const n=Object.keys(o).sort(),a=Object.values(o).reduce((s,r)=>s+Object.keys(r).length,0);function m(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Component messages"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"The words the components own"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:'"No records found", "Rows per page" — the strings react-ui renders on its own, translated, on their own channel.'})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Why not in your messages"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"A library's wording is not your copy. In your dictionary it would clutter autocomplete and turn a patch into a diff."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Wiring"}),e.jsx(t,{code:`import { I18nProvider, useComponentMessages } from '@turystack/react-i18n'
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
}`,filename:"src/ui.tsx",language:"tsx"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground text-sm",children:"useComponentMessages must sit inside I18nProvider, which is why Components is its own component."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What ships"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"en, pt-br, es, fr, de and it, complete. A region resolves to its language: pt-PT gets pt-br, es-MX gets es, it-CH gets it."}),e.jsx(t,{code:`import { resolveComponentMessages, componentMessages } from '@turystack/react-i18n'

resolveComponentMessages('pt-PT') === componentMessages['pt-br']  // true

// AppConfig registers Locale: 'en' | 'nl'
<I18nProvider />
//  → Property 'componentMessages' is missing: 'nl' is not a shipped language`,filename:"component-messages.ts",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Overriding"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"defineComponentMessages takes a whole set, or a set plus the strings to change. Everything you did not name survives."}),e.jsx(t,{code:`import { defineComponentMessages, I18nProvider, componentMessages } from '@turystack/react-i18n'

// Module scope: an inline object is a new set on every render.
const appComponentMessages = {
  'pt-br': defineComponentMessages(componentMessages['pt-br'], {
    editableText: { save: 'Gravar' },   // 'edit' and the rest survive
  }),
}

<I18nProvider componentMessages={appComponentMessages} />`,filename:"src/ui.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The shape"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground",children:[e.jsx("code",{className:"bg-muted px-1 py-0.5",children:"ComponentMessages"})," is"," ",a," strings in ",n.length," groups: one per component that speaks on its own, plus"," ",e.jsx("code",{className:"bg-muted px-1 py-0.5",children:"queryDsl"})," for its codes."]}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground",children:[e.jsx("code",{className:"bg-muted px-1 py-0.5",children:"PartialComponentMessages"})," ","is the same tree with every string optional."]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:n.map(s=>e.jsx("code",{className:"rounded-lg border border-border bg-muted px-2 py-1 font-mono text-xs",children:s},s))})]})]})}export{m as component};
