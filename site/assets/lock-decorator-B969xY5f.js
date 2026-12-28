import{j as e}from"./index-BGY4iCel.js";import{C as t}from"./CodeBlock-CHiW7IQ8.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";function a(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Lock"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Method decorator that wraps the call in a distributed lock."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { Lock, type LockKeyResolver, type LockOptions } from '@turystack/nestjs-lock'

Lock<T extends unknown[]>(key: LockKeyResolver<T>, options?: LockOptions): MethodDecorator

// LockKeyResolver<T>
// a static string, or (args: T) => string | Promise<string>`,filename:"lock.decorator.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:`import { Lock } from '@turystack/nestjs-lock'

@Injectable()
export class OrderService {
  @Lock(([orderId]) => \`order:\${orderId}\`, { timeToLiveMilliseconds: 15_000 })
  async processOrder(orderId: string) {
    // automatically locked and unlocked
  }

  // Optionally type the args tuple:
  @Lock<[string]>(([orderId]) => \`order:\${orderId}\`)
  async cancelOrder(orderId: string) {}
}`,filename:"order.service.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The method has no handle to renew the lock. When it can outlast the time to live, call ",e.jsx("code",{children:"LockService.lock"})," and"," ",e.jsx("code",{children:"renew"})," between its steps."]})]})]})}export{a as component};
