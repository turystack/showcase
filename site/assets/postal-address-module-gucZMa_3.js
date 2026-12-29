import{j as e}from"./index-DLPMOQAV.js";import{C as t}from"./CodeBlock-CsJ9h26p.js";import{P as s}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const a=[{description:"One per country: a list when you serve more than one.",name:"adapter",required:!0,type:"'viacep' | 'local' | PostalAddressAdapter | (…)[]"}],o=[{description:"Each audience that serves the route.",name:"routes.audiences",required:!1,type:"Record<string, { path?, tag?, version? }>"},{description:"The provider that keeps an address found, for 30 days.",name:"cache",required:!1,type:"InjectionToken<PostalAddressCache>"}],r=[{default:"'postal-addresses'",description:"The path after the audience.",name:"path",required:!1,type:"string"},{default:"'PostalAddress'",description:"The OpenAPI tag, which names the SDK module.",name:"tag",required:!1,type:"string"},{default:"1",description:"The URI version.",name:"version",required:!1,type:"number"}],d=[{description:"The format is wrong. Every route already answers it.",name:"validation.invalid_payload",required:!1,type:"400"},{description:"No address has this code.",name:"postal_address.not_found",required:!1,type:"404"},{description:"No adapter answers for the country.",name:"postal_address.country_not_supported",required:!1,type:"422"},{description:"The source did not answer. The person types the address.",name:"postal_address.unavailable",required:!1,type:"503"}];function u(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"PostalAddressModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Registered once, at the root. It provides the service to every module and serves the route on the audiences you name."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { PostalAddressModule } from '@turystack/nestjs-postal-address'

PostalAddressModule.register(
  options: PostalAddressModuleOptions | ((config: ConfigService) => PostalAddressModuleOptions),
  setup?: PostalAddressSetup,
): DynamicModule`,filename:"postal-address.module.d.ts",language:"ts"}),e.jsx(s,{props:a}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"setup is static: the routes are made while the module is built."}),e.jsx(s,{props:o})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"By environment, with a cache"}),e.jsx(t,{code:`// config.schema.ts
POSTAL_ADDRESS_ADAPTER: z.enum(['local', 'viacep']).default('viacep'),

// postal-address.audiences.ts: the module and the contract read the same map
export const postalAddressAudiences = { console: {}, customer: {} }

// app.module.ts
PostalAddressModule.register(
  (config) => ({ adapter: config.get('POSTAL_ADDRESS_ADAPTER') }),
  {
    cache: CacheService, // of @turystack/nestjs-cache, registered beside it
    routes: { audiences: postalAddressAudiences },
  },
)`,filename:"app.module.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The route"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{className:"font-mono text-sm",children:"GET /api/v1/<audience>/postal-addresses/{postal_code}"}),", with an optional ",e.jsx("code",{className:"font-mono text-sm",children:"country"})," ","that is ",e.jsx("code",{className:"font-mono text-sm",children:"br"})," when left out. It asks for a session and for no permission."]}),e.jsx(s,{props:r}),e.jsx("h3",{className:"font-display font-semibold",children:"Errors"}),e.jsx(s,{props:d})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"In the contract"}),e.jsx(t,{code:`import { defineContract } from '@turystack/nestjs-server/contract'
import { postalAddressRoutes } from '@turystack/nestjs-postal-address/contract'

export const contract = defineContract({
  title: 'Store',
  routes: [...postalAddressRoutes({ audiences: postalAddressAudiences })],
})`,filename:"contract.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The operation is getPostalAddress. Its mocks are default, which answers the code asked for, and one per error: not_found, unavailable and country_not_supported."})]})]})}export{u as component};
