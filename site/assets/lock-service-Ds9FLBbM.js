import{j as e}from"./index-F7w5fGnK.js";import{C as s}from"./CodeBlock-D9zHDkNF.js";import{P as o}from"./PropsTable-bDDYiRSb.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";const r=[{default:"10000",description:"How long the lock holds without a renewal, in milliseconds. A positive number.",name:"timeToLiveMilliseconds",required:!1,type:"number"},{default:"5000",description:"Max wait for the lock, in milliseconds; 0 tries once.",name:"waitTimeout",required:!1,type:"number"},{default:"100",description:"Delay between acquire retries, in milliseconds.",name:"retryInterval",required:!1,type:"number"}];function n(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"LockService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Injectable service that takes, renews and releases distributed locks."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`import { LockService, type AcquiredLock, type LockOptions } from '@turystack/nestjs-lock'

lock(key: string, options?: LockOptions): Promise<AcquiredLock>

type AcquiredLock = {
  renew: (timeToLiveMilliseconds?: number) => Promise<void>
  unlock: () => Promise<void>
}`,filename:"lock-service.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { LockService } from '@turystack/nestjs-lock'

@Injectable()
export class OrderService {
  constructor(private readonly lockService: LockService) {}

  async processOrder(orderId: string) {
    const { unlock } = await this.lockService.lock(\`order:\${orderId}\`)
    try {
      // critical section
    } finally {
      await unlock()
    }
  }
}`,filename:"order.service.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"LockOptions"}),e.jsx(o,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Expiry"}),e.jsx("p",{className:"text-muted-foreground",children:"Set the time to live above the longest run, or renew it between the steps of long work."}),e.jsx(s,{code:`const { renew, unlock } = await this.lockService.lock(\`import:\${id}\`, {
  timeToLiveMilliseconds: 30_000,
})

try {
  for (const page of pages) {
    await this.importPage(page)
    await renew() // another 30 s from now; LockLostError when it is no longer ours
  }
} finally {
  await unlock()
}`,filename:"import-file.use-case.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["Work that outlives it has lost the lock."," ",e.jsx("code",{className:"text-sm",children:"renew"})," throws,"," ",e.jsx("code",{className:"text-sm",children:"unlock"})," leaves the next holder alone and logs a warning."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Errors"}),e.jsxs("p",{className:"text-muted-foreground",children:["Both are a ",e.jsx("code",{className:"text-sm",children:"ConflictError"})," (HTTP 409) of ",e.jsx("code",{className:"text-sm",children:"@turystack/exceptions"}),". An error of the storage is thrown as it is."]}),e.jsx(s,{code:`LockError       lock.not_acquired   someone else holds the lock and the wait is over
LockLostError   lock.lost           renew found the lock expired or someone else's: stop the work`,filename:"errors",language:"text"}),e.jsxs("p",{className:"text-muted-foreground",children:["The key stays off the body. The log gets it in full as"," ",e.jsx("code",{className:"text-sm",children:"key"})," (",e.jsx("code",{className:"text-sm",children:"order:123"}),")."]}),e.jsx(s,{code:`import { LockError, LockService } from '@turystack/nestjs-lock'

async processOrder(orderId: string) {
  try {
    const { unlock } = await this.lockService.lock(\`order:\${orderId}\`)
    try {
      // critical section
    } finally {
      await unlock()
    }
  } catch (error) {
    if (error instanceof LockError) {
      // 409, code 'lock.not_acquired'; error.key, logged as key
    }
  }
}`,filename:"order.service.ts",language:"ts"})]})]})}export{n as component};
