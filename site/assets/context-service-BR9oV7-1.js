import{j as e,ai as s}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import{P as n}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const r=[{description:"Joins one operation's logs and spans; generated if absent.",name:"correlationId",required:!0,type:"string"},{description:"Authenticated principal, set after authentication.",name:"actor",required:!1,type:"RequestActor"},{description:"Tenant of the operation, when distinct from the actor's.",name:"tenantId",required:!1,type:"string"},{description:"traceparent, x-amzn-trace-id or Lambda _X_AMZN_TRACE_ID",name:"traceId",required:!1,type:"string"},{description:"Extra low-cardinality labels propagated with the operation.",name:"attributes",required:!1,type:"Record<string, string>"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"ContextService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Reads and opens the context of the operation in flight."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { ContextService } from '@turystack/nestjs-context'

get(): RequestContext | undefined          // undefined outside an operation
require(): RequestContext                  // throws outside an operation
correlationId(): string | undefined
run<T>(context: Partial<RequestContext>, callback: () => T): T
set(patch: Partial<Omit<RequestContext, 'correlationId'>>): void
setActor(actor: RequestActor): void

// Standalone, for entrypoints that are not Nest providers:
runWithContext<T>(context: Partial<RequestContext>, callback: () => T): T
getCurrentContext(): RequestContext | undefined
createCorrelationId(): string
traceIdFromHeaders(headers: TraceHeaders): string | undefined
traceIdFromEnvironment(): string | undefined   // Lambda _X_AMZN_TRACE_ID`,filename:"context.service.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RequestContext"}),e.jsx(n,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Reading"}),e.jsx(t,{code:`@Injectable()
export class CancelOrderUseCase {
  constructor(private readonly contextService: ContextService) {}

  async execute(input: CancelOrderInput) {
    // require() when the operation must have a context
    const { correlationId, actor } = this.contextService.require()

    // get() when running in both contexts is legitimate
    const tenantId = this.contextService.get()?.tenantId
  }
}`,filename:"cancel-order.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Filling it in stages"}),e.jsxs("p",{className:"text-muted-foreground",children:["The entrypoint knows the correlation id; only authentication knows the actor. ",e.jsx("code",{children:"set"})," merges into the context in flight."]}),e.jsx(t,{code:`// at the edge — correlation id from the header, or generated
context.run({ correlationId: request.headers['x-correlation-id'] }, () => next())

// later, once the token is verified
context.setActor({ id: profile.user_id, organizationId: profile.organization_id })`,filename:"auth.guard.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"set"})," is a no-op outside an operation, so a code path that runs both inside and outside a request does not need a guard."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Who acts"}),e.jsxs("p",{className:"text-muted-foreground",children:["For the audit trail, ",e.jsx("code",{children:"RequestActor"})," also carries"," ",e.jsx("code",{children:"kind"})," (",e.jsx("code",{children:"operator"})," on an operator audience, else"," ",e.jsx("code",{children:"user"}),"), ",e.jsx("code",{children:"sessionId"})," and ",e.jsx("code",{children:"client"}),"."," ",e.jsx("code",{children:"RequestContext"})," carries the request's"," ",e.jsx("code",{children:"ipAddress"})," and ",e.jsx("code",{children:"userAgent"})," (filled by @turystack/nestjs-server) and ",e.jsx("code",{children:"provider"}),", which a webhook sets."]}),e.jsx(t,{code:`// set by authentication (@turystack/nestjs-access)
context.setActor({ id, organizationId, locale, kind: 'operator', sessionId, client: 'backoffice' })

// a webhook: what the operation publishes is the provider's
contextService.set({ provider: 'stripe' })`,filename:"who-acts.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["@turystack/nestjs-events reads them into the actor block of every event it publishes. At boot this package registers its reader into"," ",e.jsx(s,{className:"text-lib underline",to:"/libs/nestjs-audit/actor",children:"@turystack/nestjs-audit"})," ","(",e.jsx("code",{children:"registerAuditContext"}),"), so the audit lib never imports this one."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Isolation"}),e.jsxs("p",{className:"text-muted-foreground",children:["Backed by AsyncLocalStorage: the context survives ",e.jsx("code",{children:"await"})," ","and stays isolated between operations running concurrently in the same process."]})]})]})}export{l as component};
