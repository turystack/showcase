import{j as e}from"./index-B-IOMC_S.js";import{C as t}from"./CodeBlock-BrRouT4T.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";function n(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Entity"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Class decorator that registers a class with superjson so types survive serialization across messaging boundaries."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:"function Entity(identifier?: string): (Constructor: Class) => void",filename:"entity.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Creating a domain entity"}),e.jsx(t,{code:`import { Entity, EntityOf } from '@turystack/entity'
import { OrderExceptions } from './order.exceptions'
import { orderSchema } from './order.schema'

// Every column of orderSchema is a typed field. nestjs-database hydrates
// with new Order(row).
@Entity('orders.order')
class Order extends EntityOf(orderSchema) {
  // A read by id is not scoped: the entity refuses another tenant's row.
  checkIfBelongsToOrganization(organization_id: string) {
    if (this.organization_id !== organization_id) {
      throw new OrderExceptions.order.notFound({ order_id: this.order_id })
    }
  }

  markAsPaid() {
    if (this.status === 'paid') {
      throw new OrderExceptions.order.alreadyPaid({ order_id: this.order_id })
    }

    this.status = 'paid'
  }

  isPaid() {
    return this.status === 'paid'
  }

  canBeCancelled() {
    return this.status === 'pending'
  }
}`,filename:"order.entity.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["The decorator registers the class. ",e.jsx("code",{children:"EntityOf"})," brings the fields; the class holds only invariants and domain methods."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Using the entity in a use case"}),e.jsx(t,{code:`import { Injectable } from '@nestjs/common'
import {
  InjectRepository,
  type Repository,
  Transactional,
} from '@turystack/nestjs-database'
import { defineEvent } from '@turystack/nestjs-events'
import { PublisherService } from '@turystack/nestjs-events/publisher'
import { z } from 'zod'

// In @repo/events. z.instanceof survives the consumer's parse; z.object strips the class.
export const OrderPaid = defineEvent('order.paid', z.instanceof(Order))

export type PayOrderInput = {
  order_id: Order['order_id']
  organization_id: Order['organization_id']
}

@Injectable()
export class PayOrderUseCase {
  constructor(
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
    private readonly publisherService: PublisherService,
  ) {}

  @Transactional()
  async execute(input: PayOrderInput) {
    // Rows hydrate into Order: the table registered it as its entity.
    const order = await this.orderRepository.findByIdOrThrow(input.order_id, () =>
      new OrderExceptions.order.notFound({ order_id: input.order_id }),
    )

    // The invariant lives in the entity, never here.
    order.checkIfBelongsToOrganization(input.organization_id)
    order.markAsPaid()

    // Writes only the fields the entity changed, and stamps updated_at.
    const saved = await this.orderRepository.update(order)

    // Inside the transaction: the publisher writes the outbox row on it and
    // sends after the commit. A rollback drops both. No await.
    this.publisherService.publish(OrderPaid, saved)

    return saved
  }
}`,filename:"pay-order.use-case.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:["The invariant stays in ",e.jsx("code",{className:"text-lib",children:"markAsPaid()"}),", not in the caller. The publisher owns serialization."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Load the entity module in producer and consumer, so both know the same identifier."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{className:"text-lib",children:"publish()"})," is fire-and-forget, so no await. The event leaves only after the commit."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Change tracking"}),e.jsxs("p",{className:"text-muted-foreground",children:["An entity from ",e.jsx("code",{className:"text-lib",children:"EntityOf"}),", or one that extends ",e.jsx("code",{className:"text-lib",children:"TrackedEntity"}),", knows what changed since the repository loaded it. Edit methods only assign fields."]}),e.jsx(t,{code:`role.rename(input.name)

const dirty = role.isDirty()

if (!dirty) {
  return role
}

const changes = role.changes() // { name: { before: 'Admin', after: 'Owner' } }
const saved = await this.roleRepository.update(role)

this.publisherService.publish(RoleUpdated, {
  ...roleEventDataSchema.parse(saved),
  changes,
  identifier: eventIdentifier(saved.role_id, saved.updated_at),
})`,filename:"update-role.use-case.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{className:"text-lib",children:"isDirty()"}),","," ",e.jsx("code",{className:"text-lib",children:"dirtyFields()"})," and"," ",e.jsx("code",{className:"text-lib",children:"changes()"})," compare each field with the loaded value. ",e.jsx("code",{className:"text-lib",children:"update(entity)"})," ","writes only those fields; nothing dirty, nothing written."]}),e.jsxs("p",{className:"text-muted-foreground",children:["Whether an ",e.jsx("code",{children:"*_updated"})," event goes out is the use-case's call, made on ",e.jsx("code",{className:"text-lib",children:"isDirty()"}),". The publisher never refuses empty changes."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A Date compares by instant, a list or object by content."," ",e.jsx("code",{children:"null"})," and ",e.jsx("code",{children:"undefined"})," are the same empty value."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The snapshot lives beside the instance: spreads, JSON, zod and superjson carry none of it. An entity built with ",e.jsx("code",{children:"new"})," is untracked and the three methods throw"," ",e.jsx("code",{className:"text-lib",children:"UntrackedEntityError"}),". A test marks a mock as loaded with"," ",e.jsx("code",{className:"text-lib",children:"trackEntity(mock)"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Publishing verdicts"}),e.jsx(t,{code:`import { Entity, verdicts } from '@turystack/entity'

@Entity('orders.order')
class Order {
  checkIfCanCancel() {
    if (this.status === 'shipped') {
      throw new OrderExceptions.order.alreadyShipped({ order_id: this.order_id })
    }
  }

  // The item read returns this as can: CanSchema(['cancel']) in the contract.
  get can() {
    return verdicts({ cancel: () => this.checkIfCanCancel() })
  }
}

order.can
// { cancel: { allowed: false, reason: 'order.already_shipped' } }`,filename:"order.entity.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"A guard that returns is allowed. A catalogue exception becomes its code as the reason."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Any other error is rethrown. A guard needing outside data takes it as an argument."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"How it works"}),e.jsxs("p",{className:"text-muted-foreground",children:["Decorating a class calls"," ",e.jsx("code",{children:"superjson.registerClass(Constructor, identifier)"})," under the hood."]}),e.jsx("p",{className:"text-muted-foreground",children:"Class instances, Dates and other non-JSON types survive the trip through EventBridge events and queues."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Use a stable, namespaced identifier when class names may be minified or duplicated."})]})]})}export{n as component};
