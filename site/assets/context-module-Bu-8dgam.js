import{j as e}from"./index-DLPMOQAV.js";import{C as t}from"./CodeBlock-CsJ9h26p.js";import{P as o}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const s=[{default:'"x-correlation-id"',description:"Inbound correlation id header, kept across the chain.",name:"header",required:!1,type:"string"},{default:"true",description:"Adds request_id, trace_id, organization_id, actor_id to logs",name:"enrichLogs",required:!1,type:"boolean"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"ContextModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Registers the request context for the whole application."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { ContextModule } from '@turystack/nestjs-context'

ContextModule.register(
  options?: ContextModuleOptions | ((config: ConfigService) => ContextModuleOptions),
): DynamicModule`,filename:"context.module.d.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The factory form injects the ConfigService from @turystack/nestjs-config — requires ConfigModule.register(","{"," schema"," ","}",") in the app."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"ContextModuleOptions"}),e.jsx(o,{props:s})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{tabs:[{code:`import { ContextModule } from '@turystack/nestjs-context'

@Module({
  imports: [ContextModule.register()],
})
export class AppModule {}`,label:"Static"},{code:`import { ContextModule } from '@turystack/nestjs-context'
import { ConfigModule, defineConfigSchema } from '@turystack/nestjs-config'
import { z } from 'zod'

const configSchema = defineConfigSchema({ CORRELATION_HEADER: z.string() })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    ContextModule.register((config) => ({
      header: config.get('CORRELATION_HEADER'),
    })),
  ],
})
export class AppModule {}`,label:"From config"}]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The module is global. Logging, tracing, auditing and publishing all read the context, so requiring every module to import it would be noise."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Logs get the correlation id for free"}),e.jsxs("p",{className:"text-muted-foreground",children:["With ",e.jsx("code",{children:"enrichLogs"})," on, every line written through @turystack/nestjs-logger carries the operation's fields without any caller passing them."]}),e.jsx(t,{code:`logger.info('Order cancelled', { order_id: 'o1' })

// what the adapter receives:
{ request_id: 'req-42', trace_id: '4bf9…', organization_id: 'org-1', actor_id: 'user-9', order_id: 'o1' }`,filename:"enrichment",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The context wins a key collision; your value moves under caller_fields. The logger knows nothing of this package; this module pushes the reader in."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"request_id is the correlation id. organization_id is the actor's, else the tenant. An absent field is left out."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Who opens the scope"}),e.jsx(t,{code:`@turystack/nestjs-server       HTTP request — honours x-correlation-id, reads traceparent
@turystack/nestjs-events       one scope per record or scheduled tick, inheriting the publisher's id
@WithContext()                 anything else — CLI, custom entrypoint`,filename:"entrypoints",language:"bash"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each of those declares this package as an ",e.jsx("em",{children:"optional"})," peer: an application without it works the same, only without correlation."]})]})]})}export{d as component};
