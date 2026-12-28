import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/fields/collections')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Collections and identifiers
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Lists and objects that are empty in every sense except the one Zod
					measures.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A list of blanks is an empty list
				</h2>
				<p className="text-muted-foreground">
					A form that renders three inputs submits <code>['a', '', '']</code>,
					and <code>z.array(...).min(1)</code> counts three.
				</p>
				<CodeBlock
					code={`import {
  NonEmptyObjectSchema,
  RequiredArraySchema,
  UniqueArraySchema,
} from '@turystack/fields'

RequiredArraySchema(z.string()).parse(['a', '  ', ''])   // ['a']
RequiredArraySchema(z.string()).safeParse([])            // empty_list

// The duplicate is reported at its own index, so the form highlights that row
UniqueArraySchema(Guest, (guest) => guest.email).safeParse(guests)

// Guards a PATCH: a schema of optional fields accepts {} and the handler
// then issues an UPDATE with nothing to set
NonEmptyObjectSchema(UpdateUser).safeParse({})           // empty_object`}
					filename="collection.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">PrefixedIdSchema</h2>
				<p className="text-muted-foreground">
					The id of one table: <code>{'<prefix>_<24 base62>'}</code>, as{' '}
					<code>@turystack/nestjs-database</code> makes it on insert. Keys,
					foreign keys and path parameters all use it.
				</p>
				<CodeBlock
					code={`import { PrefixedIdSchema } from '@turystack/fields'

export const InvoiceSchema = z.object({
  invoice_id: PrefixedIdSchema('inv'),       // PrefixedId<'inv'>
  organization_id: PrefixedIdSchema('org'),  // PrefixedId<'org'>
})

PrefixedIdSchema('inv').parse('inv_00VcSw3dLl22WLbtStzBfjYI')     // ok
PrefixedIdSchema('inv').safeParse('usr_00VXBUclf5R2ady1T1eMQdJf') // wrong_id_prefix
PrefixedIdSchema('inv').safeParse('inv_123')                      // invalid_id
PrefixedIdSchema('inv').safeParse('   ')                          // required`}
					filename="invoice.schema.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Another table's well-formed id is <code>wrong_id_prefix</code>, with{' '}
					<code>{'{ expected, received }'}</code> in params: a user id where an
					invoice id belongs is a different mistake from a garbled value.
				</p>
				<p className="text-muted-foreground text-sm">
					The output type is <code>{"PrefixedId<'inv'>"}</code>, so it only goes
					where an invoice id goes.
				</p>
				<p className="text-muted-foreground text-sm">
					The JSON Schema is{' '}
					<code>{"{ type: 'string', pattern: '^inv_[0-9A-Za-z]{24}$' }"}</code>,
					with no <code>format: uuid</code>: a generated client checks the
					prefix too.
				</p>
				<PropsTable
					props={[
						{
							description:
								'2 to 4 lowercase letters, the one its table owns; anything else throws.',
							name: 'prefix',
							required: true,
							type: 'string',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					@turystack/fields/id
				</h2>
				<p className="text-muted-foreground">
					The format without Zod, for the database layer and the browser. Also
					exported from the package root.
				</p>
				<CodeBlock
					code={`import { generateId, idTimestamp, isId } from '@turystack/fields/id'

// fixtures, mocks and tests only — the repository makes a row's id
const invoice_id = generateId('inv', { now: new Date('2026-11-30T14:12:05.123Z') })
// 'inv_00VcSw3dL…': the instant, then 15 random characters

isId(invoice_id)          // true
isId(invoice_id, 'usr')   // false
idTimestamp(invoice_id)   // 2026-11-30T14:12:05.123Z`}
					filename="fixtures.ts"
					language="ts"
				/>
				<CodeBlock
					code={`inv_00VcSw3dLl22WLbtStzBfjYI
│   │        └─ 15 random base62 (~89 bits)
│   └─ 9 base62: milliseconds since the epoch
└─ prefix: 2 to 4 lowercase letters`}
					filename="anatomy"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					Time comes first, so ids sort by creation as plain strings, byte by
					byte. Two ids of the same millisecond order at random; both stay
					unique.
				</p>
				<PropsTable
					props={[
						{
							description:
								'A new id; now and randomBytes are injectable for tests.',
							name: 'generateId(prefix, { now?, randomBytes? })',
							type: 'PrefixedId<P>',
						},
						{
							description: 'Well-formed, and of prefix when one is given.',
							name: 'isId(value, prefix?)',
							type: 'value is PrefixedId<P>',
						},
						{
							description: 'The prefix of a well-formed id, else undefined.',
							name: 'idPrefixOf(value)',
							type: 'string | undefined',
						},
						{
							description: 'The instant the id was made; throws on a non-id.',
							name: 'idTimestamp(id)',
							type: 'Date',
						},
						{
							description: 'The JSON Schema pattern for a prefix.',
							name: 'idPattern(prefix)',
							type: 'string',
						},
						{
							description:
								'Throws unless the prefix is 2 to 4 lowercase letters.',
							name: 'assertIdPrefix(prefix)',
							type: 'void',
						},
						{
							description:
								'The base62 alphabet, the lengths (24 = 9 + 15) and /^[a-z]{2,4}$/.',
							name: 'ID_ALPHABET · ID_BODY_LENGTH · ID_TIME_LENGTH · ID_RANDOM_LENGTH · ID_PREFIX_PATTERN',
							type: 'constants',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">IdSchema</h2>
				<p className="text-muted-foreground">
					For ids in a format someone else chose: a provider's UUID, a ULID, a
					numeric code. A table's own ids are <code>PrefixedIdSchema</code>.
				</p>
				<p className="text-muted-foreground">
					It also rejects ids a regex passes but that cannot exist: bad UUID
					nibbles, ULIDs past the ceiling, numbers past{' '}
					<code>MAX_SAFE_INTEGER</code>.
				</p>
				<CodeBlock
					code={`import { IdSchema } from '@turystack/fields'

IdSchema().safeParse('018f6d3c-9f7a-0c3a-8f1e-2b6d5a4c3b2a')  // invalid_id (version 0)
IdSchema({ formats: ['numeric'] }).safeParse('9007199254740993')  // invalid_id
IdSchema({ formats: ['ulid', 'uuid'] }).parse('01ARZ3NDEKTSV4RRFFQ69G5FAV')`}
					filename="id.ts"
					language="ts"
				/>
				<PropsTable
					props={[
						{
							default: "['uuid']",
							description:
								"'uuid', 'ulid' or 'numeric'; the error names the expected.",
							name: 'formats',
							type: "readonly ('numeric' | 'ulid' | 'uuid')[]",
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					ActionImpactSchema
				</h2>
				<p className="text-muted-foreground">
					The response of{' '}
					<code>
						GET /{'{resources}'}/{'{id}'}/impact
					</code>
					. A sample holds at most 20 records; the count is the true total.
				</p>
				<CodeBlock
					code={`import { ActionImpactSchema } from '@turystack/fields'

ActionImpactSchema().parse({
  action: 'delete',
  reversible: false,
  notice: null,
  impacted: [{ kind: 'organization', count: 150, sample: first20 }],
  blocking: [{ code: 'billing.open_invoice', count: 1 }],
})

// count below the sample length → out_of_range at impacted[0].count
// 21 sampled records → out_of_range at impacted[0].sample`}
					filename="impact.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					VerdictSchema · CanSchema
				</h2>
				<p className="text-muted-foreground">
					The <code>can</code> of an item read: one verdict per action, the
					reason a catalogue code.
				</p>
				<CodeBlock
					code={`import { CanSchema } from '@turystack/fields'

const orderResponse = orderSchema
  .pick({ order_id: true, status: true })
  .extend({ can: CanSchema(['cancel', 'delete']) })

// { allowed: false, reason: null }    → required at can.cancel.reason
// { allowed: true, reason: 'x.y' }    → invalid_value at can.cancel.reason
// CanSchema(['mark-paid'])            → throws: key it 'mark_paid'`}
					filename="order.contract.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					CountsResponseSchema
				</h2>
				<p className="text-muted-foreground">
					The response of <code>GET /{'{resources}'}/counts?by=</code>: every
					value of the field is a required key, zero included. Slices that cross
					pass <code>{'{ overlapping: true }'}</code>, which drops only the sum
					rule.
				</p>
				<CodeBlock
					code={`import { CountsResponseSchema } from '@turystack/fields'

export const orderCountsResponse = CountsResponseSchema(
  'status',
  orderStatusSchema, // z.enum(['pending', 'paid', 'cancelled'])
).meta({ id: 'OrderCounts' })

// { field: 'status', total: 42, by: { pending: 30, paid: 10, cancelled: 2 } }
// a value missing from by        → required at by.cancelled
// keys summing past total        → out_of_range at total
// several fields → z.discriminatedUnion('field', [...])

// An overdue invoice is also open: the keys may sum past total
export const invoiceCountsResponse = CountsResponseSchema(
  'status',
  z.enum(['open', 'overdue', 'paid']),
  { overlapping: true },
).meta({ id: 'InvoiceCounts' })

// { field: 'status', total: 12, by: { open: 8, overdue: 3, paid: 4 } }`}
					filename="order.contract.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
