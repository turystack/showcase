import{j as e}from"./index-BONnMOjz.js";import{C as r}from"./CodeBlock-Bfbn3ig9.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";function n(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Exceptions"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Creates application exception classes grouped by HTTP semantics; snake_case codes become camelCase class names."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Declaring domain exceptions"}),e.jsx(r,{code:`import { createExceptions } from '@turystack/exceptions'

export const OrderExceptions = createExceptions((exceptions) => ({
  order: exceptions.module('order', {
    badRequest: ['invalid_total'],
    conflict: ['already_paid', 'already_cancelled'],
    unprocessableEntity: ['empty_cart'],
    serviceUnavailable: ['payment_provider_unavailable'],
  }),
}))`,filename:"order.exceptions.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["Keys are HTTP categories: ",e.jsx("code",{children:"alreadyPaid"})," is a 409,"," ",e.jsx("code",{children:"emptyCart"})," a 422. ",e.jsx("code",{children:"notFound"})," is always there."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Throwing from a use case"}),e.jsx(r,{code:`import { Injectable } from '@nestjs/common'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'

import { OrderExceptions } from './order.exceptions'

export type PayOrderInput = {
  order_id: string
  organization_id: string
}

@Injectable()
export class PayOrderUseCase {
  constructor(
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
  ) {}

  async execute(input: PayOrderInput) {
    // Existence is proven before the rule runs.
    const order = await this.orderRepository.findByIdOrThrow(input.order_id, () =>
      new OrderExceptions.order.notFound({ order_id: input.order_id }),
    )

    order.checkIfBelongsToOrganization(input.organization_id)
    order.markAsPaid()

    return this.orderRepository.updateById(order.order_id, { status: order.status })
  }
}`,filename:"pay-order.use-case.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["The use case handles the missing aggregate; the entity throws"," ",e.jsx("code",{children:"alreadyPaid"})," guarding its own transition."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Tests assert the generated class:"," ",e.jsx("code",{children:"toThrow(OrderExceptions.order.alreadyPaid)"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Documenting an HTTP route"}),e.jsx(r,{code:`import { Route } from '@turystack/nestjs-server'

import { OrderExceptions } from './order.exceptions'

@Route({
  method: 'POST',
  path: ':order_id::pay',
  summary: 'Pay Order',
  description: 'Pays a pending order.',
  responses: {
    204: { description: 'Order paid' },
    exceptions: [
      OrderExceptions.order.notFound,
      OrderExceptions.order.alreadyPaid,
    ],
  },
})
async pay() {}

// The static .code is the stable domain code, for schemas and client contracts:
OrderExceptions.order.notFound.code
// 'order.not_found'

OrderExceptions.order.alreadyPaid.code
// 'order.already_paid'`,filename:"orders.controller.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["The route lists exception ",e.jsx("em",{children:"classes"}),";"," ",e.jsx("code",{children:"@turystack/nestjs-server"})," derives status, code and OpenAPI example."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The static ",e.jsx("code",{children:".code"})," gives the domain code as a value, for a schema or client contract."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["An instance carries the catalogue ",e.jsx("code",{children:"code"}),", the category's"," ",e.jsx("code",{children:"statusCode"}),", and ",e.jsx("code",{children:"metadata"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Its ",e.jsx("code",{children:"message"})," is derived from the code:"," ",e.jsx("code",{children:"order.already_paid"})," reads ",e.jsx("code",{children:"Already paid"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A category class thrown alone keeps its category code:"," ",e.jsx("code",{children:"new ConflictError(msg).code"})," is ",e.jsx("code",{children:"CONFLICT"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Available groups"}),e.jsx(r,{code:`badRequest: 400
unauthorized: 401
forbidden: 403
notFound: 404
methodNotAllowed: 405
conflict: 409
gone: 410
unprocessableEntity: 422
tooManyRequests: 429
internalServerError: 500
badGateway: 502
serviceUnavailable: 503
gatewayTimeout: 504`,filename:"exception-groups.txt",language:"text"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Category classes"}),e.jsx("p",{className:"text-muted-foreground",children:"Each group is a class. A domain declares its own exceptions; a library or a catch may use the class."}),e.jsx(r,{code:`import {
  AppError, // every one below extends it: status, code, metadata
  BadGatewayError,
  BadRequestError,
  ConflictError,
  ForbiddenError,
  GatewayTimeoutError,
  GoneError,
  InternalServerError,
  MethodNotAllowedError,
  NotFoundError,
  ServiceUnavailableError,
  TooManyRequestsError,
  UnauthorizedError,
  UnprocessableEntityError,
  ValidationError,
} from '@turystack/exceptions'

throw new ConflictError('The file is being replaced.', { file_id }, 'storage.busy')`,filename:"@turystack/exceptions",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Public types"}),e.jsx(r,{code:`import type {
  ExceptionClass,
  ExceptionGroup,
  ExceptionGroupedModule,
  InferCreateExceptions,
  InferExceptionCodes,
} from '@turystack/exceptions'

type OrderExceptionCode = InferCreateExceptions<
  typeof OrderExceptions.order
>
// 'order.not_found' | 'order.invalid_total' | 'order.already_paid' | ...

export type Exceptions = InferExceptionCodes<typeof exceptions>
// the whole catalog: every catalogue code, as a literal union`,filename:"exception-types.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Declare Exceptions in src/exceptions.ts, next to the catalog: the API's error contract as a type."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Routes pass the classes to @Route (responses.exceptions). Every error body is ","{"," status_code, code, message, ...metadata ","}","."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Metadata is the body, snake_case: only what the caller acts on. A table or host is a plain field of the error, logged."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"name is the class, never Error: iam.already_registered is IamAlreadyRegisteredError; a bare category, ConflictError."}),e.jsx(r,{code:`import { isLogged, markLogged } from '@turystack/exceptions'

logger.error('http request', line)
throw markLogged(error) // AppErrorTransform will not log it again`,filename:"already-logged.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"markLogged sets a non-enumerable logged flag: never in a body or a log line."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RequiredActionError"}),e.jsx("p",{className:"text-muted-foreground",children:"403 access.required_action: signed in, holding the permission, but a pending step blocks every route until it is resolved. The body carries the whole ordered list; the first item is the one to open."}),e.jsx(r,{code:`import {
  isRequiredActionError,
  REQUIRED_ACTION_CODE,
  RequiredActionError,
} from '@turystack/exceptions'

throw new RequiredActionError([{ kind: 'accept_terms' }, { kind: 'organization_setup' }])
// { status_code: 403, code: 'access.required_action',
//   message: 'Complete the pending steps before continuing.',
//   required_actions: [{ kind: 'accept_terms' }, { kind: 'organization_setup' }] }

new RequiredActionError([])   // throws: nothing pending is no refusal
isRequiredActionError(error)  // read by its code, REQUIRED_ACTION_CODE`,filename:"required-action.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"@turystack/nestjs-access throws it from its guard; the wire shape of the list is RequiredActionsSchema of @turystack/fields."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"retryAfter"}),e.jsx("p",{className:"text-muted-foreground",children:"A refusal that passes with time says when. The metadata of a 429 (or a 503): retry_after in whole seconds, retry_at the same instant."}),e.jsx(r,{code:`import { retryAfter, retryAfterOf, TooManyRequestsError } from '@turystack/exceptions'

throw new TooManyRequestsError('Too many attempts', retryAfter(30))
throw new otpExceptions.resendTooSoon(retryAfter(dispatch.resend_available_at))
// { status_code: 429, code, message, retry_after: 30, retry_at: '2026-12-08T20:00:30.000Z' }
// header Retry-After: 30 — written by AppErrorTransform of @turystack/nestjs-server

retryAfter(-1)       // throws: zero or more seconds
retryAfterOf(error)  // 30, or undefined when it carries no wait`,filename:"retry-after.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Seconds round up, so a client never retries a moment too early; an instant already past waits 0."})]})]})}export{n as component};
