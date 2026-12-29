import{j as e}from"./index-DDdT-VUl.js";import{C as t}from"./CodeBlock-Dj0zvIU3.js";import{P as s}from"./PropsTable-BdQzxnXR.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const i=[{description:"Maximum number of allowed requests within the window.",name:"limit",required:!0,type:"number"},{description:"Time window in milliseconds. A positive number, kept exact.",name:"window",required:!0,type:"number"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"RateLimitService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Injectable service that enforces distributed rate limits with an atomic counter per key."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:`import { RateLimitService, RateLimitExceededError, type RateLimitOptions } from '@turystack/nestjs-rate-limit'

consume(key: string, options: RateLimitOptions): Promise<void>`,filename:"rate-limit-service.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:`import { RateLimitService } from '@turystack/nestjs-rate-limit'

@Injectable()
export class PaymentService {
  constructor(private readonly rateLimitService: RateLimitService) {}

  async charge(userId: string) {
    await this.rateLimitService.consume(\`charge:\${userId}\`, {
      limit: 5,
      window: 60_000,
    })
    // proceed with charge
  }
}`,filename:"payment.service.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RateLimitOptions"}),e.jsx(s,{props:i})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"How the window behaves"}),e.jsxs("p",{className:"text-muted-foreground",children:["Fixed window: it opens on a key's first request and closes"," ",e.jsx("code",{className:"text-sm",children:"window"})," ms later. Rejected requests stay counted and do not extend it."]}),e.jsx(t,{code:`limit: 2, window: 60_000

t=0s    request 1   allowed     window opens, closes at t=60s
t=10s   request 2   allowed
t=20s   request 3   rejected    the window still closes at t=60s
t=50s   request 4   rejected
t=61s   request 5   allowed     new window`,filename:"fixed window",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Counting the request and opening the window are one step, so a counter never stays without an end. Two limits on one key see each other's refusals: give each its own key."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RateLimitExceededError"}),e.jsxs("p",{className:"text-muted-foreground",children:["A ",e.jsx("code",{className:"text-sm",children:"TooManyRequestsError"})," (HTTP 429) with code ",e.jsx("code",{className:"text-sm",children:"rate_limit.exceeded"}),", thrown over the limit. The key goes to the log line, never to the body."]}),e.jsx(t,{code:`import { RateLimitExceededError, RateLimitService } from '@turystack/nestjs-rate-limit'

async charge(userId: string) {
  try {
    await this.rateLimitService.consume(\`charge:\${userId}\`, {
      limit: 5,
      window: 60_000,
    })
    // proceed with charge
  } catch (error) {
    if (error instanceof RateLimitExceededError) {
      // 429, code 'rate_limit.exceeded'
      // error.limiter    'charge'
      // error.key        'charge:<userId>' — the key in full, logged as key
    }
  }
}`,filename:"payment.service.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"On the wire the refusal says how long to wait, in the body and in the header:"}),e.jsx(t,{code:`HTTP/1.1 429 Too Many Requests
Retry-After: 19

{ "status_code": 429, "code": "rate_limit.exceeded", "message": "Too many requests. Try again later.",
  "retry_after": 19, "retry_at": "2026-12-08T20:00:19.000Z" }`,filename:"429",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The count and the end of the window are read in the same step, so the wait is always the one of the window that refused: rounded up, at least one second, at most the whole window."})]})]})}export{c as component};
