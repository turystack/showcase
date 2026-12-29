import{j as e,bX as s,a_ as o,aH as x,aJ as m,bL as u,aI as i,bY as b,bZ as g}from"./index-BESOQmC5.js";import{C as l}from"./CodeBlock-j_0jTQfM.js";import{C as r}from"./ComponentPreview-B5x1ZHkO.js";import{P as n}from"./PropsTable-ClzM40a4.js";import{S as f}from"./SlotsTable-DVDxiKsx.js";import{P as d}from"./package-BbA0ApQf.js";import{P as c}from"./plus-r_I8LebS.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";const j=[{description:"The column holding the parts; renders no landmark.",name:"children",type:"React.ReactNode"},{default:'"full"',description:"form 576 · detail 672 · collection 768 · wide 896px.",name:"width",type:'"form" | "detail" | "collection" | "wide" | "full"'}],y=[{description:"What this page is. Rendered as the heading.",name:"title",required:!0,type:"React.ReactNode"},{description:'Small muted line above the title: "Step 2 of 4".',name:"eyebrow",type:"React.ReactNode"},{description:"Inline right after the title, e.g. a status Badge.",name:"badge",type:"React.ReactNode"},{description:"Mark beside the title, in a 40px tinted square.",name:"icon",type:"React.ReactNode"},{description:"Drawn as-is before the title (an Avatar). Never with icon.",name:"media",type:"React.ReactNode"},{description:"Under the title; a block, so it may hold a Flex.",name:"description",type:"React.ReactNode"},{description:"Primary action at the row’s end; wraps under the title.",name:"action",type:"React.ReactNode"},{description:"Trail above the title; the last step is the current page.",name:"breadcrumbs",type:"Array<{ label: React.ReactNode; href?: string }>"},{description:"← parent link above the title. Never with breadcrumbs.",name:"back",type:"{ label: string; href?: string; onClick?: () => void }"},{description:"DOM id on the header, an in-page anchor target.",name:"id",type:"string"}],w=[{description:"The filters. Sits between the header and the body.",name:"children",type:"React.ReactNode"},{description:"DOM id on the toolbar, the target of an in-page anchor link.",name:"id",type:"string"}],N=[{description:"The body: the table, the cards, the screen’s subject.",name:"children",type:"React.ReactNode"},{description:"DOM id on the block, an in-page anchor target.",name:"id",type:"string"}],P=`import { fromSearchParameters, toSearchParameters } from '@turystack/query-dsl'
import { Page } from '@turystack/react-ui'

import { OrderList, OrdersToolbar, ordersQuery } from '@/features/orders'

// src/routes/_app/orders.tsx — the route owns the router, nothing else does
export const Route = createFileRoute('/_app/orders')({
  component: OrdersPage,
  // parsed with the API's rules, kept as the canonical wire
  validateSearch: (raw: Record<string, string>) =>
    Object.fromEntries(toSearchParameters(ordersQuery, fromSearchParameters(ordersQuery, raw))),
})

function OrdersPage() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()

  function handleSearchChange(nextSearch: typeof search) {
    navigate({ search: nextSearch })
  }

  function handleSelect(order: Order) {
    navigate({ params: { orderId: order.order_id }, to: '/orders/$orderId' })
  }

  return (
    <Page>
      <Page.Header
        action={<Button>New order</Button>}
        breadcrumbs={[{ href: '/', label: 'Home' }, { label: 'Orders' }]}
        description="Every order, across every channel."
        icon={<Package />}
        title="Orders"
      />
      <Page.Toolbar>
        {/* the search goes down whole — the toolbar does not know Route exists */}
        <OrdersToolbar onSearchChange={handleSearchChange} value={search} />
      </Page.Toolbar>
      <Page.Content>
        <OrderList onSelect={handleSelect} params={search} />
      </Page.Content>
    </Page>
  )
}`,v=`import { AnchorNav, Page } from '@turystack/react-ui'

const sections = [
  { id: 'items', label: 'Itens' },
  { id: 'payment', label: 'Pagamento' },
  { id: 'activity', label: 'Histórico' },
]

<Page>
  <Page.Header id="summary" title="Pedido #4812" />
  <Page.Content id="items"><OrderItems /></Page.Content>
  <Page.Content id="payment"><Payment /></Page.Content>
  <Page.Content id="activity"><Activity /></Page.Content>
</Page>

// Beside it, in a column the layout makes sticky
<AnchorNav items={sections} />`,k=`<Page width="detail">
  <Page.Header
    back={{ href: '/clubs', label: 'Clubes' }}
    badge={<Badge variant="success">Premium</Badge>}
    eyebrow="Passo 2 de 4"
    title="Afiliados"
  />
  …
</Page>

// back and breadcrumbs together do not compile
<Page.Header back={…} breadcrumbs={…} title="…" /> // ✖`,R=["form","detail","collection","wide","full"],h=[{id:"pedido-itens",label:"Itens",rows:[{label:"Aéreo",value:"GRU → LIS, 12 out"},{label:"Hotel",value:"Hotel Avenida Palace, 4 noites"},{label:"Hotel",value:"Pestana Vintage Porto, 3 noites"},{label:"Traslado",value:"Aeroporto ↔ hotel, ida e volta"}]},{id:"pedido-pagamento",label:"Pagamento",rows:[{label:"Forma",value:"Cartão de crédito, 10x"},{label:"Total",value:"R$ 13.780,00"},{label:"Situação",value:"Aprovado"}]},{id:"pedido-historico",label:"Histórico",rows:[{label:"24 set, 10:12",value:"Pedido criado pelo site"},{label:"24 set, 10:15",value:"Pagamento aprovado"},{label:"25 set, 09:40",value:"Vouchers enviados ao cliente"}]}],C=[{channel:"Web",id:"1042",status:"Paid",total:"R$ 1.240,00"},{channel:"Store",id:"1041",status:"Awaiting",total:"R$ 380,00"},{channel:"Web",id:"1040",status:"Shipped",total:"R$ 2.115,00"},{channel:"Reseller",id:"1039",status:"Refunded",total:"R$ 90,00"}],S=[{key:"id",label:"Order",selector:t=>`#${t.id}`,width:90},{key:"channel",label:"Channel",width:110},{key:"status",label:"Status",selector:t=>e.jsx(m,{size:"sm",children:t.status}),width:120},{align:"right",key:"total",label:"Total",width:110}],O=430;function a({children:t}){return e.jsx("code",{className:"rounded-lg bg-muted px-1.5 py-0.5 text-xs",children:t})}function W(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("header",{children:[e.jsx("p",{className:"font-medium text-lib text-xs uppercase tracking-wider",children:"Layout"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Page"}),e.jsxs("p",{className:"mt-3 max-w-prose text-lg text-muted-foreground",children:["The inside of a shell: what a route renders into"," ",e.jsx(a,{children:"Layout.Content"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Props"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:[e.jsx(a,{children:"Page"})," — the column."]}),e.jsx(n,{props:j}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:[e.jsx(a,{children:"Page.Header"})," — the only part with props, because its arrangement is fixed."]}),e.jsx(n,{props:y}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:[e.jsx(a,{children:"Page.Toolbar"})," — a slot: children, plus an id."]}),e.jsx(n,{props:w}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:[e.jsx(a,{children:"Page.Content"})," — a slot: children, plus an id."]}),e.jsx(n,{props:N})]}),e.jsx(f,{slug:"page"}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Playground"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"One screen, whole: trail, identity, action, filters, body."}),e.jsx(r,{className:"block items-stretch p-6",title:"A list screen",children:e.jsx("div",{className:"rounded-lg border border-border p-6",children:e.jsxs(s,{children:[e.jsx(s.Header,{action:e.jsxs(o,{size:"sm",children:[e.jsx(c,{}),"New order"]}),breadcrumbs:[{href:"#operations",label:"Operations"},{label:"Orders"}],description:"Every order, across every channel.",icon:e.jsx(d,{}),title:"Orders"}),e.jsx(s.Content,{children:e.jsx(x,{columns:S,itemKey:"id",items:C,layoutWidth:O})})]})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Back link, eyebrow and badge"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["A detail page links back to its parent instead of a trail. The type refuses ",e.jsx(a,{children:"back"})," beside ",e.jsx(a,{children:"breadcrumbs"}),"."]}),e.jsx(r,{className:"block items-stretch p-6",title:"A detail header with back, eyebrow and badge",children:e.jsx("div",{className:"rounded-lg border border-border p-6",children:e.jsx(s,{width:"detail",children:e.jsx(s.Header,{action:e.jsx(o,{size:"sm",variant:"outline",children:"Editar"}),back:{href:"#clubes",label:"Clubes"},badge:e.jsx(m,{variant:"success",children:"Premium"}),description:"12 afiliados ativos neste clube.",eyebrow:"Passo 2 de 4",title:"Afiliados"})})})}),e.jsx(l,{code:k,filename:"affiliates.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Width by page type"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["Only tables and dashboards take the full width. Narrower pages centre themselves and publish ",e.jsx(a,{children:"data-width"})," for the theme."]}),e.jsx(r,{className:"block items-stretch p-6",title:"The five widths, each centred",children:e.jsx("div",{className:"space-y-3 rounded-lg border border-border p-4",children:R.map(t=>e.jsx(s,{width:t,children:e.jsxs("div",{className:"rounded-md bg-muted px-3 py-2 text-muted-foreground text-xs",children:['width="',t,'"']})},t))})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A person instead of an icon"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:[e.jsx(a,{children:"media"})," renders as-is, with no tinted square; the type refuses it together with ",e.jsx(a,{children:"icon"}),"."]}),e.jsx(r,{className:"block items-stretch p-6",title:"A public profile led by a large avatar",children:e.jsx(s.Header,{action:e.jsx(o,{size:"sm",children:"Follow"}),description:"128 reviews · 2.4k followers",eyebrow:"Public profile",media:e.jsx(u,{alt:"Rafael Nunes",size:"lg",children:"RN"}),title:"Rafael Nunes"})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"When the row runs out of room"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"The header row wraps: when the title block can’t keep about 16rem, the action moves under the title."}),e.jsx(r,{className:"block items-stretch p-6",title:"The same header in a 22rem column",children:e.jsx("div",{className:"max-w-88 rounded-lg border border-border p-6",children:e.jsx(s.Header,{action:e.jsxs(o,{size:"sm",children:[e.jsx(c,{}),"New order"]}),description:"Every order, across every channel.",icon:e.jsx(d,{}),title:"Orders"})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Sections you can link to"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["Each ",e.jsx(a,{children:"Page.Content"})," takes an ",e.jsx(a,{children:"id"}),", so the block itself is an ",e.jsx(a,{children:"AnchorNav"})," or ",e.jsx(a,{children:"#pagamento"})," target."]}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["This frame scrolls itself, so the nav uses ",e.jsx(a,{children:'offset="none"'})," ","and no scroll spy. Click a section."]}),e.jsx(r,{title:"Order detail: one Page.Content per section",children:e.jsx("div",{className:"h-96 w-full max-w-3xl overflow-y-auto rounded-lg bg-background ring-1 ring-foreground/10",children:e.jsxs("div",{className:"grid grid-cols-[minmax(0,1fr)_9rem] gap-6 p-6",children:[e.jsxs(s,{children:[e.jsx(s.Header,{description:"Lisboa e Porto — 2 adultos, 7 noites",id:"pedido-resumo",title:"Pedido #4812"}),h.map(t=>e.jsx(s.Content,{id:t.id,children:e.jsxs(i,{children:[e.jsx(i.Header,{bordered:!0,children:e.jsx(i.Title,{children:t.label})}),e.jsx(i.Content,{children:e.jsx(b,{items:t.rows,layout:"inline"})})]})},t.id))]}),e.jsx("aside",{children:e.jsx("div",{className:"sticky top-0",children:e.jsx(g,{ariaLabel:"Seções do pedido",items:[{id:"pedido-resumo",label:"Resumo"},...h.map(({id:t,label:p})=>({id:t,label:p}))],offset:"none",scrollSpy:!1})})})]})})}),e.jsx(l,{code:v,filename:"order-detail.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(l,{code:P,filename:"orders.tsx",language:"tsx"})]})]})}export{W as component};
