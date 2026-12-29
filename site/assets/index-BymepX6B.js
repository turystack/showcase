import{j as e}from"./index-Bf8pBqTW.js";import{C as s}from"./CodeBlock-YmrWK1Ye.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const a=["One port for every country: another one is another adapter","ViaCEP for Brazil, public and with no key; fixed local data for tests","The route on each audience you name, with no controller in the project","The same route for the contract, with its mocks and its three errors","Three seconds in all, and a second attempt only when the connection fails","An optional cache, by a port of its own: CacheService fits as it is"];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/nestjs-postal-address"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The street, the city and the state of a postal code, for a form on the web or in an app to fill by itself."})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(s,{tabs:[{code:"npm install @turystack/nestjs-postal-address",label:"npm"},{code:"pnpm add @turystack/nestjs-postal-address",label:"pnpm"},{code:"yarn add @turystack/nestjs-postal-address",label:"yarn"},{code:"bun add @turystack/nestjs-postal-address",label:"bun"}]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:a.map(t=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:t})]},t))})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Quick Usage"}),e.jsx(s,{code:`import { PostalAddressModule } from '@turystack/nestjs-postal-address'

@Module({
  imports: [
    PostalAddressModule.register(
      { adapter: 'viacep' },
      { routes: { audiences: { console: {}, customer: {} } } },
    ),
  ],
})
export class AppModule {}`,filename:"app.module.ts",language:"ts"}),e.jsx(s,{code:`// GET /api/v1/customer/postal-addresses/60165-121
{
  "address_line": "Avenida Beira Mar",
  "city": "Fortaleza",
  "country": "br",
  "district": "Mucuripe",
  "postal_code": "60165-121",
  "region": "CE"
}`,filename:"response.json",language:"json"})]})]})}export{d as component};
