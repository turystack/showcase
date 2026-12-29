import{F as i,j as e,c5 as l,c6 as t,a_ as a,c7 as c}from"./index-BONnMOjz.js";import{C as d}from"./CodeBlock-Bfbn3ig9.js";import{C as h}from"./ComponentPreview-1CF4L5hs.js";import{P as p}from"./PropsTable-D_JPZaUX.js";import{S as x}from"./SlotsTable-DVJeh4YG.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const m=[{description:"The subtree whose links follow the router.",name:"children",required:!0,type:"React.ReactNode"},{description:"The router’s client navigation; unset, links load pages.",name:"navigate",type:"(href: string) => void"},{default:"isInternalHref",description:"Which hrefs the router owns; default: paths on this origin.",name:"isInternal",type:"(href: string) => boolean"}],u=`import { TuryProvider } from '@turystack/react-ui'
import { Outlet, useRouter } from '@tanstack/react-router'

// Usually one prop on TuryProvider, in the root route
function Root() {
  const router = useRouter()

  return (
    <TuryProvider navigation={{ navigate: (href) => void router.navigate({ href }) }}>
      <Outlet />
    </TuryProvider>
  )
}

// Now every href the library renders is a client navigation
<Page.Header back={{ href: '/people', label: 'People' }} title="Ana" />
<Button href="/people/42">Open</Button>
<Card href="/bookings/7">…</Card>

// Or on its own, with a rule for which hrefs the router owns
<NavigationProvider
  isInternal={(href) => href.startsWith('/app/')}
  navigate={(href) => void router.navigate({ href })}
>
  <App />
</NavigationProvider>

// An anchor of your own, with the same click rules
const onClick = useLinkClick(href, onClickFromProps)
<a href={href} onClick={onClick}>…</a>`,f=["/people/42","/?tab=bookings","//cdn.example.com/a.png","https://tanstack.com","mailto:ana@example.com","#section"];function w(){const[s,o]=i.useState([]);return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("header",{children:[e.jsx("p",{className:"font-medium text-lib text-xs uppercase tracking-wider",children:"Core"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"NavigationProvider"}),e.jsx("p",{className:"mt-3 max-w-prose text-lg text-muted-foreground",children:"Hands every link the library renders to the app’s router, so a click is a client navigation, not a page load."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Props"}),e.jsx(p,{props:m})]}),e.jsx(x,{slug:"navigation-provider"}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A plain click, and only that"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"A plain left click on an internal href calls navigate. The element stays a real link, so it can be copied."}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Ctrl, cmd, shift, alt, a middle click, a new-tab target or a download stay with the browser."}),e.jsx(h,{title:"Links that report instead of leaving",children:e.jsx(l,{navigate:r=>o(n=>[r,...n]),children:e.jsxs("div",{className:"flex w-full max-w-md flex-col gap-4 text-sm",children:[e.jsx(t,{children:e.jsxs(t.List,{children:[e.jsx(t.Item,{children:e.jsx(t.Link,{href:"/people",children:"People"})}),e.jsx(t.Separator,{}),e.jsx(t.Item,{children:e.jsx(t.Page,{children:"Ana"})})]})}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3",children:[e.jsx(a,{href:"/people/42",children:"Open Ana"}),e.jsx(a,{href:"/?tab=bookings",variant:"outline",children:"Bookings"}),e.jsx(a,{external:!0,href:"https://tanstack.com/router",variant:"link",children:"TanStack Router"})]}),e.jsxs("span",{className:"text-muted-foreground text-xs",children:["navigate(): ",s.length>0?s[0]:"not called"]})]})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What counts as internal"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["A path on this origin."," ",e.jsx("code",{className:"rounded-lg bg-muted px-1.5 py-0.5 text-xs",children:"isInternal"})," ","replaces the rule, e.g. for an app mounted under a base path."]}),e.jsx("div",{className:"overflow-hidden rounded-lg border border-border",children:e.jsx("table",{className:"w-full text-sm",children:e.jsx("tbody",{children:f.map(r=>e.jsxs("tr",{className:"border-border border-b last:border-b-0",children:[e.jsx("td",{className:"px-4 py-3 align-top",children:e.jsx("code",{className:"rounded-lg bg-muted px-1.5 py-0.5 text-foreground text-xs",children:r})}),e.jsx("td",{className:"px-4 py-3 align-top text-muted-foreground",children:c(r)?"the router":"the browser"})]},r))})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(d,{code:u,filename:"root.tsx",language:"tsx"})]})]})}export{w as component};
