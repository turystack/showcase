import{E as f,F as y,j as e,aI as r,dr as j,a_ as n,cj as d,aH as b,ca as u,bx as w}from"./index-DDdT-VUl.js";import{C as a}from"./CodeBlock-Dj0zvIU3.js";import{C as c}from"./ComponentPreview-CKWfpa0s.js";import{P as N}from"./PropsTable-BdQzxnXR.js";import{S as k}from"./SlotsTable-CZc0-4rL.js";import{I as h}from"./inbox-CQBR6-14.js";import{u as v}from"./use-data-outcome-DfjQiSmc.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const S=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],C=f("shield-alert",S),D=[{description:"The states of a remote read, from useDataOutcome.",name:"outcome",required:!0,type:"DataOutcome<T>"},{description:"Render function, run only once the read succeeded.",name:"children",required:!0,type:"(data: T) => ReactNode"},{description:"Replaces the denied card (which has no retry).",name:"deniedSection",type:"ReactNode"},{description:"Replaces the card shown when the read came back empty.",name:"emptySection",type:"ReactNode"},{description:"Replaces the failed card (default has a retry).",name:"errorSection",type:"ReactNode"},{description:"Replaces the skeleton drawn while the read is pending.",name:"loadingSection",type:"ReactNode"},{description:"The way back to the collection on a not_found read.",name:"notFoundAction",type:"ReactNode"},{description:"Replaces the not_found card (which has no retry).",name:"notFoundSection",type:"ReactNode"},{default:"3",description:"How many skeleton blocks the pending state draws.",name:"loadingRows",type:"number"},{default:'"md"',description:"Size of the state cards, as in EmptyState.",name:"size",type:'"sm" | "md" | "lg"'}],g=[{guest:"Ada Lovelace",id:"b1",nights:3},{guest:"Grace Hopper",id:"b2",nights:5},{guest:"Alan Turing",id:"b3",nights:2}],R=[{key:"guest",label:"Guest"},{key:"nights",label:"Nights"}],A=["pending","denied","not_found","error","empty","success","refreshing"],p=new Error("denied"),x=new Error("not found");function E(t){return v({denied:o=>o===p?"Guest details start on the Business contract":void 0,notFound:o=>o===x?"This property no longer exists or is not in this organization":void 0,query:{data:t==="success"||t==="refreshing"?g:t==="empty"?[]:void 0,error:t==="denied"?p:t==="not_found"?x:t==="error"?new Error("the network went away"):void 0,isFetching:t==="refreshing",isPending:t==="pending",refetch:()=>{}}})}function m({onChange:t,value:s}){return e.jsx("div",{className:"flex flex-wrap gap-2",children:A.map(o=>e.jsx(n,{onClick:()=>t(o),size:"sm",variant:o===s?"default":"outline",children:o},o))})}const _=`import { useDataOutcome } from '@turystack/react-hooks'

const outcome = useDataOutcome({
  query: useListBookings(params),
  select: (page) => page.data,
})`,L=`import { Loaded } from '@turystack/react-ui'

<Loaded outcome={outcome}>
  {(bookings) => <BookingSummary bookings={bookings} />}
</Loaded>

// A read by id: not_found states the reason and the way back, no retry
<Loaded
  notFoundAction={<Button onClick={toBookings}>Back to bookings</Button>}
  outcome={outcome}
>
  {(booking) => <BookingDetail booking={booking} />}
</Loaded>

// Only the empty state usually carries copy of its own
<Loaded
  emptySection={
    <EmptyState
      action={<Button>New booking</Button>}
      title="No bookings yet"
    />
  }
  outcome={outcome}
>
  {(bookings) => <BookingSummary bookings={bookings} />}
</Loaded>`,O=`// A table keeps its header, columns and pagination in every state
<Table columns={columns} itemKey="booking_id" outcome={outcome} />

// A list draws skeleton rows, then the rows
<List itemKey="booking_id" outcome={outcome} renderItem={renderBooking} />

// A select paints the state inside its own popup, and never disables the
// trigger — a disabled control fires no pointer events, so the reason
// would be out of reach
<Select
  mode="single"
  optionLabel="guest"
  optionValue="booking_id"
  outcome={outcome}
/>`,T=`// A failed next page is not a failed read: the rows stay, the footer
// carries the failure, and the sentinel stops asking for more
<List
  infinite={{
    error: page.isError,
    errorSection: (
      <Button onClick={page.fetchNextPage} variant="outline">
        Try again
      </Button>
    ),
    hasMore: page.hasNextPage,
    loadingMore: page.isFetchingNextPage,
    onLoadMore: page.fetchNextPage,
  }}
  itemKey="booking_id"
  outcome={outcome}
  renderItem={renderBooking}
/>`,B=`// When no surface paints it for you — a confirmation modal that has to
// read its blast radius before offering the button
switch (outcome.status) {
  case 'pending':
    return <ImpactSkeleton reason="Checking what will be affected" />
  case 'denied':
    return <Unavailable reason={outcome.reason} />
  case 'not_found':
    return <GuestGone reason={outcome.reason} />
  case 'error':
    return <ImpactFailed onRetry={outcome.retry} />
  case 'empty':
    return <Confirm description="This guest drags nothing along." />
  case 'success':
    return <ImpactConfirm impact={outcome.data} />
}

// outcome.data does not exist outside the success branch, so the
// fallback that turns a failure into an empty list has nowhere to happen`,z=`// Once, at the root: which codes mean "you may not" and "it does not
// exist" — useDataOutcomeConfig of @turystack/react-i18n builds both
<DataOutcomeContext value={useDataOutcomeConfig({ denialCodes })}>
  <App />
</DataOutcomeContext>

// Or by hand
<DataOutcomeContext value={{ denied: resolveDenial }}>
  <App />
</DataOutcomeContext>

// src/api/denial.ts
const DENIAL_REASONS: Partial<Record<ErrorCode, string>> = {
  'booking.period_closed': 'This period is closed',
  'report.contract_tier_too_low': 'Reports start on the Business contract',
}

export function resolveDenial(error: unknown) {
  return isException(error) ? DENIAL_REASONS[error.code] : undefined
}`;function U(){const[t,s]=y.useState("pending"),o=E(t);return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("header",{children:[e.jsx("p",{className:"font-medium text-lib text-xs uppercase tracking-wider",children:"Data"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"Loaded"}),e.jsx("p",{className:"mt-3 max-w-prose text-lg text-muted-foreground",children:"Renders its children once a read lands, and the reason why not until then."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Where the value comes from"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Outcomes in order: pending, denied, not_found, error, empty, success. Denied and not_found never offer a retry."}),e.jsx(a,{code:_,filename:"use-outcome.ts",language:"ts"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Props"}),e.jsx(N,{props:D})]}),e.jsx(k,{slug:"loaded"}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Every state"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Pick a state and every surface below follows; the real hook derives the outcome."}),e.jsx(m,{onChange:s,value:t}),e.jsx(c,{title:"Loaded inside a card",children:e.jsx("div",{className:"w-full max-w-md",children:e.jsxs(r,{children:[e.jsxs(r.Header,{bordered:!0,children:[e.jsx(r.Title,{children:"Reservas"}),e.jsx(r.Description,{children:"Próximos check-ins"})]}),e.jsx(r.Content,{children:e.jsx(j,{emptySection:e.jsx(d,{action:e.jsx(n,{size:"sm",children:"Nova reserva"}),icon:e.jsx(h,{}),size:"sm",title:"Nenhuma reserva ainda"}),notFoundAction:e.jsx(n,{size:"sm",variant:"outline",children:"Voltar às reservas"}),outcome:o,size:"sm",children:i=>e.jsx("ul",{className:"space-y-2 text-sm",children:i.map(l=>e.jsxs("li",{className:"flex justify-between",children:[e.jsx("span",{children:l.guest}),e.jsxs("span",{className:"text-muted-foreground",children:[l.nights," noites"]})]},l.id))})})})]})})}),e.jsx(a,{code:L,filename:"booking-panel.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A table takes the same value"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"A failed read shows inside the table, keeping header, columns and pagination in place."}),e.jsx(m,{onChange:s,value:t}),e.jsx(c,{title:"Table outcome",children:e.jsx("div",{className:"w-full max-w-2xl",children:e.jsx(b,{columns:R,itemKey:"id",notFoundAction:e.jsx(n,{size:"sm",variant:"outline",children:"Voltar às propriedades"}),outcome:o})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"So do a list and a select"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"A select paints the state in its popup and keeps the trigger usable."}),e.jsx(m,{onChange:s,value:t}),e.jsx(c,{title:"List and Select on the same outcome",children:e.jsxs("div",{className:"grid w-full max-w-3xl gap-6 md:grid-cols-2",children:[e.jsx(u,{emptySection:e.jsx(d,{size:"sm",title:"Nenhuma reserva"}),itemKey:"id",outcome:o,renderItem:i=>e.jsx("span",{className:"text-sm",children:i.guest})}),e.jsx(w,{mode:"single",optionLabel:"guest",optionValue:"id",outcome:o,placeholder:"Escolha um hóspede",searchable:!0})]})}),e.jsx(a,{code:O,filename:"surfaces.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Denied is not an error"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Empty, failed and denied are different facts. The denied card states the reason, with no retry."}),e.jsx(c,{title:"Three cards that must not look alike",children:e.jsxs("div",{className:"grid w-full max-w-3xl gap-4 md:grid-cols-3",children:[e.jsx(d,{icon:e.jsx(h,{}),size:"sm",title:"Nenhuma reserva ainda"}),e.jsx(d,{action:e.jsx(n,{size:"sm",variant:"outline",children:"Tentar novamente"}),size:"sm",title:"Não foi possível carregar"}),e.jsx(d,{icon:e.jsx(C,{}),size:"sm",title:"Relatórios começam no contrato Business"})]})}),e.jsx(a,{code:z,filename:"denial.ts",language:"ts"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A failed next page is not a failed read"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"A failed next page shows in the footer; loaded rows stay and the sentinel stops observing."}),e.jsx(c,{title:"The rows stay, the footer explains",children:e.jsx("div",{className:"w-full max-w-md",children:e.jsx(u,{infinite:{error:!0,errorSection:e.jsx(n,{size:"sm",variant:"outline",children:"Tentar novamente"}),hasMore:!0,onLoadMore:()=>{}},itemKey:"id",items:g,renderItem:i=>e.jsx("span",{className:"text-sm",children:i.guest})})})}),e.jsx(a,{code:T,filename:"booking-feed.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"When nothing paints it for you"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Elsewhere, read the union directly; the compiler flags any missing case."}),e.jsx(a,{code:B,filename:"delete-modal.tsx",language:"tsx"})]})]})}export{U as component};
