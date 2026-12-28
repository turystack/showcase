import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-notifications/topics')({
	component: Page,
})

const topicFields = [
	{
		description: "domain.name, lowercase: 'shipping.shipment_delivered'.",
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'Groups the preferences: one switch per category and channel.',
		name: 'category',
		required: true,
		type: 'string',
	},
	{
		default: 'every app',
		description: 'Which app shows it; filters each audience’s inbox.',
		name: 'audience',
		required: false,
		type: 'string',
	},
	{
		default: 'false',
		description:
			'Ignores the person’s choices (security, billing) and has no switch: the preferences list it in always.',
		name: 'mandatory',
		required: false,
		type: 'boolean',
	},
	{
		description:
			'Who it goes to. Required on every topic but a realtime-only one, which refuses it.',
		name: 'recipients',
		required: true,
		type: "'team' | 'listed' | group",
	},
	{
		description:
			'Team topics only: the permission key a member must hold to be notified, usually the one that reads the resource the notice opens. Unset, the whole team.',
		name: 'permission',
		required: false,
		type: 'string',
	},
	{
		default: 'true',
		description:
			'false leaves the send’s actor_user_id out of the recipients: who placed an order is not told they did.',
		name: 'notifyActor',
		required: false,
		type: 'boolean',
	},
	{
		description: 'The payload, validated on send.',
		name: 'payload',
		required: true,
		type: 'z.ZodType',
	},
	{
		description:
			'inApp, email { template }, whatsapp { template }, push (translate, payload) => …, realtime. A channel left out is never sent.',
		name: 'channels',
		required: true,
		type: 'TopicChannels',
	},
]

const recipientForms = [
	{
		description:
			'The team of the send’s workspace when it names one, else of its organization, only who holds the topic’s permission, through the app’s NotificationRecipientsPort.',
		name: "'team'",
		required: false,
		type: 'organization_id and/or workspace_id',
	},
	{
		description:
			'The user ids the domain’s resolver answers for the group’s input, read in the worker after the commit, then findUsers of the port.',
		name: 'a group',
		required: false,
		type: 'recipients_input',
	},
	{
		description:
			'The people the fact itself fixes, and contacts without an account. At least one entry.',
		name: "'listed'",
		required: false,
		type: 'recipient_user_ids and/or recipient_contacts',
	},
]

const groupFields = [
	{
		description: "domain.name, lowercase: 'shipping.waiting_customers'.",
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'What send takes as recipients_input: ids, never people.',
		name: 'input',
		required: true,
		type: 'z.ZodType',
	},
	{
		description:
			'The domain’s provider class, registered in the domain’s module. Its resolve(input, scope) answers user ids.',
		name: 'resolve',
		required: true,
		type: 'Type<NotificationRecipientsResolver>',
	},
]

const sendFields = [
	{
		description:
			'The fact announced, derived from it (eventIdentifier), never generated. Keys every inbox row and delivery.',
		name: 'identifier',
		required: true,
		type: 'string',
	},
	{
		description: 'Parsed by the topic’s schema and each channel template’s.',
		name: 'payload',
		required: true,
		type: 'z.input<payload>',
	},
	{
		default: 'null',
		description:
			'The organization it belongs to; a console’s inbox lists one organization’s rows. For a team topic, also whose team, unless workspace_id is set.',
		name: 'organization_id',
		required: false,
		type: 'string | null',
	},
	{
		default: 'null',
		description:
			'The location it belongs to. For a team topic, it picks that location’s team.',
		name: 'workspace_id',
		required: false,
		type: 'string | null',
	},
	{
		description:
			'Group topics only, required there. Checked by the group’s input schema on send.',
		name: 'recipients_input',
		required: false,
		type: 'z.input<input>',
	},
	{
		description: 'Listed topics only. A person named twice counts once.',
		name: 'recipient_user_ids',
		required: false,
		type: 'string[]',
	},
	{
		description:
			'Listed topics only: { email, locale } and/or { phone, locale }. No account, so e-mail and WhatsApp only, without preferences.',
		name: 'recipient_contacts',
		required: false,
		type: 'NotificationContact[]',
	},
	{
		default: 'null',
		description:
			'Who caused it (who invited, who paid), kept on the row. notifyActor: false leaves them out.',
		name: 'actor_user_id',
		required: false,
		type: 'string | null',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Topics &amp; sending
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A use-case declares a topic and calls notificationService.send. The
					worker does the rest.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">defineTopic</h2>
				<CodeBlock
					code={`import { defineTopic } from '@turystack/nestjs-notifications'

import { shipmentDeliveredEmail } from './emails/shipment-delivered.email.js'

export const shipmentDelivered = defineTopic({
  id: 'shipping.shipment_delivered',
  category: 'shipping',
  audience: 'customer',
  mandatory: false,
  recipients: 'listed', // 'team' (with permission) · 'listed' · a group
  payload: z.object({ shipment_id: z.string(), product_name: z.string() }),
  channels: {
    inApp: true,
    email: { template: shipmentDeliveredEmail },
    push: (translate, payload) => ({
      title: translate('shipping.shipment_delivered.title'),
      body: payload.product_name,
      open: \`/shipments/\${payload.shipment_id}\`,
    }),
    realtime: true,
  },
})`}
					filename="domains/shipping/src/notifications/shipment-delivered.topic.ts"
					language="ts"
				/>
				<PropsTable props={topicFields} />
				<CodeBlock
					code={`domains/<domain>/src/notifications/
  <name>.topic.ts            the topic, the one file that imports its templates
  <name>.recipients.ts       a recipient group and its resolver
  <domain>.topics.ts         the list forRoot({ topics }) receives
  emails/<name>.email.tsx    defineEmail
  whatsapp/<name>.whatsapp.ts
  alerts/<name>.alert.ts     defineNotificationAlert`}
					filename="layout"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					The operation imports the topic only. A domain never imports another
					domain’s topics or templates, and there is no shared templates
					package.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Recipients</h2>
				<p className="text-muted-foreground">
					The topic says who it goes to, once; the call never does. The form
					declared decides the fields send takes: the typing refuses those of
					another form, and send refuses them again at run time.
				</p>
				<PropsTable props={recipientForms} />
				<h3 className="font-display font-medium text-lg">
					A group: defineNotificationRecipients
				</h3>
				<CodeBlock
					code={`import {
  defineNotificationRecipients,
  defineTopic,
  type NotificationRecipientsResolver,
  type NotificationRecipientsScope,
} from '@turystack/nestjs-notifications'

@Injectable()
export class WarehouseCustomersRecipients
  implements NotificationRecipientsResolver<{ warehouse_id: string }>
{
  constructor(private readonly shipmentRepository: ShipmentRepository) {}

  // scope: { organization_id, workspace_id } of the send, null when unset
  async resolve(input: { warehouse_id: string }, scope: NotificationRecipientsScope) {
    const shipments = await this.shipmentRepository.findWaiting(input.warehouse_id)
    return shipments.map((shipment) => shipment.customer_user_id)
  }
}

export const warehouseCustomers = defineNotificationRecipients({
  id: 'shipping.waiting_customers',
  input: z.object({ warehouse_id: z.string() }),
  resolve: WarehouseCustomersRecipients, // providers: [WarehouseCustomersRecipients]
})

export const warehouseClosed = defineTopic({
  id: 'shipping.warehouse_closed',
  category: 'shipping',
  audience: 'customer',
  recipients: warehouseCustomers,
  notifyActor: false,
  payload: z.object({ warehouse_name: z.string() }),
  channels: { inApp: true },
})`}
					filename="domains/shipping/src/notifications/warehouse-customers.recipients.ts · warehouse-closed.topic.ts"
					language="ts"
				/>
				<PropsTable props={groupFields} />
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The resolver runs in the worker, after the commit, never in the
							use-case’s transaction: send only checks the input and publishes
							it with the group’s id.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Blank and repeated ids are dropped, and a person the port does not
							return is skipped. A resolver that finds nobody is no error:
							nothing is sent.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The boot of the process that delivers fails when a topic points at
							a group whose provider no module registers, naming the group, the
							class and the topics. A process that only sends, like the API,
							needs no resolver. Two different groups under one id fail
							everywhere.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							notifyActor: false leaves the send’s actor_user_id out of whoever
							the recipients resolve to, in any form. A contact has no user id,
							so it is never left out.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A team topic’s permission is read on delivery, by the port, with
							the app’s own access rule: whoever lost it after the commit is not
							notified. When nobody is found, the log says notification team
							empty, and a mandatory topic goes to findTeamOwners of the port
							instead.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">send</h2>
				<CodeBlock
					code={`// recipients: 'team'
this.notificationService.send(shipmentOverdue, {
  identifier: eventIdentifier(shipment.shipment_id),
  payload: { shipment_id: shipment.shipment_id, product_name: product.name },
  organization_id: shipment.organization_id,
  workspace_id: shipment.workspace_id, // the location's team; unset, the organization's
  actor_user_id: actor.user_id,        // optional: who caused it
})

// recipients: warehouseCustomers (a group)
this.notificationService.send(warehouseClosed, {
  identifier: eventIdentifier(warehouse.warehouse_id, warehouse.updated_at),
  payload: { warehouse_name: warehouse.name },
  recipients_input: { warehouse_id: warehouse.warehouse_id },
  organization_id: warehouse.organization_id,
  actor_user_id: actor.user_id,    // left out: the topic says notifyActor: false
})

// recipients: 'listed', people
this.notificationService.send(shipmentDelivered, {
  identifier: eventIdentifier(shipment.shipment_id),
  payload: { shipment_id: shipment.shipment_id, product_name: product.name },
  recipient_user_ids: [shipment.customer_user_id],
  organization_id: shipment.organization_id,
})

// recipients: 'listed', someone without an account
this.notificationService.send(iamCodeRequested, {
  identifier: eventIdentifier(code.code_id),
  payload: { code: code.value },
  recipient_contacts: [{ email: input.email, locale: input.locale }],
})`}
					filename="use-cases"
					language="ts"
				/>
				<PropsTable props={sendFields} />
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							send validates on the spot and returns void: it is never awaited.
							It publishes NotificationRequested through nestjs-events.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Inside a @Transactional() method the event rides the outbox and
							leaves after the commit; a rollback sends nothing.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Errors, all before anything is published:
							notifications.topic_unknown, notifications.payload_invalid (paths,
							never values; recipients_input.* when the group’s schema refused),
							notifications.recipients_invalid, notifications.publisher_missing.
						</span>
					</li>
				</ul>
				<p className="text-muted-foreground text-sm">
					The reason of recipients_invalid, on the instance: empty, team_scope
					(a team topic without organization or workspace), recipients_input (a
					group’s topic without its input), listed_only and group_only (a field
					of another form), user_id, email, phone, locale or shape (a malformed
					entry), realtime_only and channel.
				</p>
				<h3 className="font-display font-medium text-lg">
					An empty list is an error
				</h3>
				<p className="text-muted-foreground">
					A listed topic with no person and no contact throws
					notifications.recipients_invalid (reason empty) inside the use-case.
					When the list can be empty, check it before sending.
				</p>
				<CodeBlock
					code={`if (customerUserIds.length > 0) {
  this.notificationService.send(productRecalled, {
    identifier: eventIdentifier(product.product_id),
    payload: { product_name: product.name },
    recipient_user_ids: customerUserIds,
    organization_id: product.organization_id,
  })
}`}
					filename="a use-case"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Realtime-only topics
				</h2>
				<p className="text-muted-foreground">
					A topic whose only channel is realtime never goes through the event
					bus, the outbox or the worker. send publishes it at once, to a room.
				</p>
				<CodeBlock
					code={`export const chatTyping = defineTopic({
  id: 'chat.typing',
  category: 'chat',
  payload: z.object({ conversation_id: z.string(), user_id: z.string() }),
  channels: { realtime: true },
})

this.notificationService.send(chatTyping, {
  identifier: eventIdentifier(conversation.conversation_id, user.user_id),
  channel: realtimeChannel('chat', 'conversation', conversation.conversation_id),
  payload: { conversation_id: conversation.conversation_id, user_id: user.user_id },
})`}
					filename="the topic and its send"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The topic declares no recipients, and send takes channel: it
							refuses recipient_user_ids, recipient_contacts and
							recipients_input (reason realtime_only). Any other topic refuses
							channel.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The event is{' '}
							{
								'{ type: "notification.realtime", topic, category, audience, payload, workspace_id }'
							}
							, with the payload the schema parsed.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Best effort: the publish is never awaited, and a failure is logged
							as realtime publish failed, never thrown.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Testing a group</h2>
				<p className="text-muted-foreground">
					createNotificationsTestingModule takes the resolver standing for each
					group’s provider: the domain’s own, or a fake. A group a topic points
					at and recipientGroups leaves out fails, as the boot of a worker does.
				</p>
				<CodeBlock
					code={`import { createNotificationsTestingModule } from '@turystack/nestjs-notifications/testing'

const notifications = createNotificationsTestingModule({
  topics: [warehouseClosed],
  recipients: {
    users: [{ user_id: 'usr_1', email: 'ana@acme.com', phone: null, locale: 'pt-BR' }],
  },
  recipientGroups: [{ group: warehouseCustomers, resolver: { resolve: () => ['usr_1'] } }],
})

// import notifications.module in the test's module, run the use-case, then:
await notifications.flush() // the worker: resolves the group, then delivers
expect(notifications.stores.inbox.records).toHaveLength(1)

// What the use-case sent for a topic, its payload typed by it:
expect(notifications.sentOf(warehouseClosed)).toHaveLength(1)`}
					filename="a use-case’s test"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					assertTopicCategories
				</h2>
				<p className="text-muted-foreground">
					A category no screen of the app knows would show as a stray switch.
					This check, for the project’s test, throws naming every topic whose
					category its app does not allow.
				</p>
				<CodeBlock
					code={`import { assertTopicCategories } from '@turystack/nestjs-notifications'

it('uses only the categories of each app', () => {
  assertTopicCategories(notificationTopics, {
    console: ['billing', 'team'],
    customer: ['billing', 'order', 'shipping'],
  })
})`}
					filename="the project’s test"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A topic of every app (audience unset) must use a category every
					audience of the map allows. A topic of an audience the map does not
					list fails too.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					assertTopicPermissions
				</h2>
				<p className="text-muted-foreground">
					A permission no role grants would notify nobody. This check, for the
					project’s test, throws naming every team topic without a permission,
					or with one that is not in the project’s catalogue.
				</p>
				<CodeBlock
					code={`import { assertTopicPermissions } from '@turystack/nestjs-notifications'

it('asks every team topic for a permission of the catalogue', () => {
  assertTopicPermissions(notificationTopics, PERMISSION_KEYS)
})`}
					filename="the project’s test"
					language="ts"
				/>
			</div>
		</div>
	)
}
