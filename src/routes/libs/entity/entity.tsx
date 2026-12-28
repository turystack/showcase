import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/entity/entity')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@Entity
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Class decorator that registers a class with superjson so types survive
					serialization across messaging boundaries.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code="function Entity(identifier?: string): (Constructor: Class) => void"
					filename="entity.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Creating a domain entity
				</h2>
				<CodeBlock
					code={`import { Entity, EntityOf } from '@turystack/entity'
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
}`}
					filename="order.entity.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The decorator registers the class. <code>EntityOf</code> brings the
					fields; the class holds only invariants and domain methods.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Using the entity in a use case
				</h2>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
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
}`}
					filename="pay-order.use-case.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					The invariant stays in <code className="text-lib">markAsPaid()</code>,
					not in the caller. The publisher owns serialization.
				</p>
				<p className="text-muted-foreground text-sm">
					Load the entity module in producer and consumer, so both know the same
					identifier.
				</p>
				<p className="text-muted-foreground text-sm">
					<code className="text-lib">publish()</code> is fire-and-forget, so no
					await. The event leaves only after the commit.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Change tracking</h2>
				<p className="text-muted-foreground">
					An entity from <code className="text-lib">EntityOf</code>, or one that
					extends <code className="text-lib">TrackedEntity</code>, knows what
					changed since the repository loaded it. Edit methods only assign
					fields.
				</p>
				<CodeBlock
					code={`role.rename(input.name)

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
})`}
					filename="update-role.use-case.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					<code className="text-lib">isDirty()</code>,{' '}
					<code className="text-lib">dirtyFields()</code> and{' '}
					<code className="text-lib">changes()</code> compare each field with
					the loaded value. <code className="text-lib">update(entity)</code>{' '}
					writes only those fields; nothing dirty, nothing written.
				</p>
				<p className="text-muted-foreground">
					Whether an <code>*_updated</code> event goes out is the use-case's
					call, made on <code className="text-lib">isDirty()</code>. The
					publisher never refuses empty changes.
				</p>
				<p className="text-muted-foreground text-sm">
					A Date compares by instant, a list or object by content.{' '}
					<code>null</code> and <code>undefined</code> are the same empty value.
				</p>
				<p className="text-muted-foreground text-sm">
					The snapshot lives beside the instance: spreads, JSON, zod and
					superjson carry none of it. An entity built with <code>new</code> is
					untracked and the three methods throw{' '}
					<code className="text-lib">UntrackedEntityError</code>. A test marks a
					mock as loaded with{' '}
					<code className="text-lib">trackEntity(mock)</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Publishing verdicts
				</h2>
				<CodeBlock
					code={`import { Entity, verdicts } from '@turystack/entity'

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
// { cancel: { allowed: false, reason: 'order.already_shipped' } }`}
					filename="order.entity.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					A guard that returns is allowed. A catalogue exception becomes its
					code as the reason.
				</p>
				<p className="text-muted-foreground text-sm">
					Any other error is rethrown. A guard needing outside data takes it as
					an argument.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">How it works</h2>
				<p className="text-muted-foreground">
					Decorating a class calls{' '}
					<code>superjson.registerClass(Constructor, identifier)</code> under
					the hood.
				</p>
				<p className="text-muted-foreground">
					Class instances, Dates and other non-JSON types survive the trip
					through EventBridge events and queues.
				</p>
				<p className="text-muted-foreground text-sm">
					Use a stable, namespaced identifier when class names may be minified
					or duplicated.
				</p>
			</div>
		</div>
	)
}
