import{j as e,bf as s,aZ as n,bg as o,aG as i,aH as a}from"./index-B-IOMC_S.js";import{a as l}from"./protected-provider-D70jbpX2.js";import{r as d}from"./protected-CZZkoWKu.js";import{C as r}from"./CodeBlock-BrRouT4T.js";import{C as t}from"./ComponentPreview-BrqvAql8.js";import{P as c}from"./PropsTable-C3kAvQ6I.js";import{S as m}from"./SlotsTable-CTNryYtV.js";import{C as p}from"./calendar-x-CNcJ2EE8.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const h=[{default:"messages.unavailable.reason",description:"Why, as translated text; blank reads the default.",name:"reason",type:"string"},{default:"messages.unavailable.title",description:"What is unavailable.",name:"title",type:"string"},{description:"The path that unlocks it: request access, compare plans.",name:"action",type:"React.ReactNode"},{default:"a lock",description:"Node before the title, hidden from assistive tech.",name:"icon",type:"React.ReactNode"},{description:"Renders the title as h1–h6; otherwise a paragraph.",name:"headingLevel",type:"1 | 2 | 3 | 4 | 5 | 6"},{default:'"outlined"',description:"outlined draws a dashed edge; plain none.",name:"variant",type:'"outlined" | "plain"'},{default:'"md"',description:"How much room it takes; sm fits a popup, lg a page.",name:"size",type:'"sm" | "md" | "lg"'}],x=`// The entity publishes the rule's verdict; the app owns the words.
// order.can.ship = { allowed: false, reason: 'sales.order_already_shipped' }
const { reasonOf } = useErrorText()

<Button disabledReason={reasonOf(order.can.ship)} onClick={ship}>
  Ship order
</Button>`,u=`import { Button, Protected, Table, Unavailable } from '@turystack/react-ui'

// A denied read: Table, List, Select and Loaded draw it on their own…
<Table columns={columns} itemKey="report_id" outcome={outcome} />

// …and take a card of your own when there is a way out
<Table
  deniedSection={
    outcome.status === 'denied' ? (
      <Unavailable
        action={<Button onClick={requestAccess}>Request access</Button>}
        reason={outcome.reason}
        size="sm"
        variant="plain"
      />
    ) : undefined
  }
  outcome={outcome}
  …
/>

// A whole region, known upfront: no request is made
<Protected
  fallback={<Unavailable reason={t('reports.denied')} title={t('reports.title')} />}
  permissionIds={['report:read']}
>
  <Reports />
</Protected>`,f=[{key:"name",label:"Report"},{key:"period",label:"Period"}],j={reason:"Usage reports start on the Business contract.",retry:()=>{},status:"denied"};function R(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("header",{children:[e.jsx("p",{className:"font-medium text-lib text-xs uppercase tracking-wider",children:"Guard"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Unavailable"}),e.jsx("p",{className:"mt-3 max-w-prose text-lg text-muted-foreground",children:"The reason card of a surface the reader may not see."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Props"}),e.jsx(c,{props:h})]}),e.jsx(m,{slug:"unavailable"}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A reason, not an absence"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"EmptyState’s shape with no retry: retrying a refusal changes nothing. The cause can be a permission, a plan or a closed period."}),e.jsx(t,{title:"Three causes, one card",children:e.jsxs("div",{className:"grid w-full max-w-4xl gap-4 md:grid-cols-3",children:[e.jsx(s,{action:e.jsx(n,{size:"sm",children:"Request access"}),reason:"Only finance admins can see payouts.",title:"Payouts"}),e.jsx(s,{action:e.jsx(n,{size:"sm",variant:"outline",children:"Compare contracts"}),icon:e.jsx(o,{}),reason:"Usage reports start on the Business contract.",title:"Usage reports"}),e.jsx(s,{icon:e.jsx(p,{}),reason:"March is closed; its entries can no longer change.",title:"Entries"})]})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Never reasonless"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"A missing or blank reason reads the default label, so the card always says why."}),e.jsx(t,{title:"reason left blank",children:e.jsx("div",{className:"w-full max-w-md",children:e.jsx(s,{reason:"",title:"Payouts"})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Inside a data surface"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"A denied read draws it in the body, plain and small, so the header stays and the screen does not shrink."}),e.jsx(t,{title:"Table on a denied read",children:e.jsx("div",{className:"w-full max-w-2xl",children:e.jsx(i,{columns:f,itemKey:"report_id",outcome:j})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Behind a guard"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"When the permission is known upfront, Protected renders it as the fallback and no request is made."}),e.jsx(t,{title:"A card whose permission is missing",children:e.jsx(l,{permissions:[],children:e.jsx("div",{className:"w-full max-w-md",children:e.jsxs(a,{children:[e.jsx(a.Header,{bordered:!0,children:e.jsx(a.Title,{children:"Payouts"})}),e.jsx(a.Content,{children:e.jsx(d,{fallback:e.jsx(s,{reason:"Only finance admins can see payouts.",size:"sm"}),permissionIds:["payout:read"],children:e.jsx("p",{children:"Payouts"})})})]})})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"From a verdict"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"A business rule arrives as entity.can.verb. reasonOf turns its code into the app’s words; the rule is never re-derived here."}),e.jsx(r,{code:x,filename:"order-actions.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(r,{code:u,filename:"reports.tsx",language:"tsx"})]})]})}export{R as component};
