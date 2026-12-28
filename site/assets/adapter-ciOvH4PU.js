import{j as e}from"./index-BGY4iCel.js";import{C as s}from"./CodeBlock-CHiW7IQ8.js";import{P as t}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const a=[{description:"Brazil, by ViaCEP. Option: timeoutMs, 3000 by default.",name:"'viacep' · new ViaCepAdapter(options)",required:!1,type:"br"},{description:"Brazil, from fixed addresses. Option: addresses.",name:"'local' · new LocalAdapter(options)",required:!1,type:"br"}],o=[{description:"The adapters in use, by country.",name:"POSTAL_ADDRESS_ADAPTERS",required:!1,type:"symbol"},{description:"The cache in use, or null.",name:"POSTAL_ADDRESS_CACHE",required:!1,type:"symbol"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Adapter"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Each adapter answers for one country. Two for the same one stop the boot."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Built-in"}),e.jsx(t,{props:a}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"ViaCEP is asked twice at most, and only when the connection failed. Both attempts share the same deadline."}),e.jsx(s,{code:`import { LocalAdapter } from '@turystack/nestjs-postal-address'

// knows 01310-100, 60165-121 and 69980-000 (a whole city)
PostalAddressModule.register({ adapter: 'local' })

// or the addresses of your test
PostalAddressModule.register({
  adapter: new LocalAdapter({
    addresses: [
      {
        address_line: 'Rua das Flores',
        city: 'Curitiba',
        country: 'br',
        district: 'Centro',
        postal_code: '80020-090',
        region: 'PR',
      },
    ],
  }),
})`,filename:"app.module.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Another country"}),e.jsx(s,{code:`import {
  type PostalAddressAdapter,
  PostalAddressUnavailableError,
} from '@turystack/nestjs-postal-address'

export class PortugalAdapter implements PostalAddressAdapter {
  readonly country = 'pt'

  // null when it is no code of the country: nobody is asked
  normalize(postalCode: string) {
    return /^\\d{4}-\\d{3}$/.test(postalCode) ? postalCode : null
  }

  // null when the code does not exist
  async find(postalCode: string) {
    const answer = await this.source.ask(postalCode).catch(() => {
      throw new PostalAddressUnavailableError(postalCode, 'network')
    })

    return answer && toPostalAddress(answer)
  }
}

PostalAddressModule.register({ adapter: ['viacep', new PortugalAdapter(source)] })`,filename:"portugal.adapter.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Cache"}),e.jsx(s,{code:`interface PostalAddressCache {
  get<T = PostalAddress>(key: string): Promise<T | null>
  set<T = PostalAddress>(
    key: string,
    value: T,
    options: { timeToLiveSeconds: number },
  ): Promise<unknown>
}`,filename:"postal-address.cache.interface.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Only an address found is kept. A cache that fails never stops the lookup."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Tokens"}),e.jsx(t,{props:o})]})]})}export{c as component};
