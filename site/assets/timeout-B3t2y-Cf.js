import{j as e}from"./index-DLPMOQAV.js";import{C as t}from"./CodeBlock-CsJ9h26p.js";import{P as s}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const o=[{description:"Per-call budget in ms; rejects with ResilienceTimeoutError.",name:"ms",required:!0,type:"number"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Timeout"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Fails a call that has not settled within the budget."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { Timeout } from '@turystack/nestjs-resilience'

Timeout(milliseconds: number): MethodDecorator`,filename:"timeout.decorator.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Parameters"}),e.jsx(s,{props:o})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:`import { Timeout } from '@turystack/nestjs-resilience'

@Injectable()
export class PostalCodeAdapter {
  @Timeout(3_000)
  async lookup(postalCode: string) {
    return this.client.get(\`/address/\${postalCode}\`)
  }
}`,filename:"postal-code.adapter.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Failure"}),e.jsx(t,{code:`ResilienceTimeoutError  // a GatewayTimeoutError — 504

// API body
{
  status_code: 504,
  code: 'resilience.timeout',
  message: 'The operation took too long to complete.',
}

// on the error, and in the log line
error.operation            // 'lookup'
error.timeoutMilliseconds  // 3000`,filename:"error",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The work is abandoned, not aborted: the request keeps running. Pass an AbortSignal where the provider supports it."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Without a decorator"}),e.jsx("p",{className:"text-muted-foreground",children:"withTimeout is the function behind @Timeout. It hands the work an AbortSignal, so a fetch that forwards it is cancelled."}),e.jsx(t,{code:`import { withTimeout } from '@turystack/nestjs-resilience'

withTimeout<T>(run: (signal: AbortSignal) => Promise<T>, milliseconds: number, operation?: string): Promise<T>

const response = await withTimeout((signal) => fetch(url, { signal }), 3_000, 'lookup')`,filename:"timeout.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Placement"}),e.jsxs("p",{className:"text-muted-foreground",children:["Keep it closest to the method. Above ",e.jsx("code",{children:"@Retry"})," it would bound the entire retry sequence instead of each attempt."]})]})]})}export{d as component};
