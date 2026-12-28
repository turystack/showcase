import {
	ArrowLeftIcon,
	BanknoteIcon,
	BriefcaseIcon,
	CreditCardIcon,
	HouseIcon,
	LockIcon,
	MapPinIcon,
	PencilIcon,
	PixIcon,
	PlusIcon,
	StarIcon,
	TagIcon,
	Trash2Icon,
} from '@turystack/react-icons'
import {
	ActionMenu,
	Badge,
	Box,
	Button,
	Card,
	Checkbox,
	Collapsible,
	Confirm,
	Flex,
	Form,
	Grid,
	Input,
	Layout,
	List,
	Modal,
	MoneyText,
	Page,
	Radio,
	SegmentedControl,
	Separator,
	Stepper,
	Tabs,
	Tag,
	Typography,
	toast,
} from '@turystack/react-ui'
import { useState } from 'react'

import {
	ConsumerShell,
	MinimalShell,
} from '@/components/audiences/customer/app-shell'
import {
	minutesRange,
	money,
	plural,
	time,
	todayAt,
} from '@/components/audiences/customer/copy'
import {
	CUSTOMER,
	reasonOf,
	type Verdict,
} from '@/components/audiences/customer/data'

/**
 * Filling something in, at three sizes.
 *
 * - `page` — the order, placed the way every checkout in the product pays
 *   (ux-pattern 15): the summary on the left with "Add a coupon" folded and
 *   the discount in green, the payment on the right — method tabs, each with
 *   its condition, and the total right above the one primary. The shell is
 *   the minimal one, because a checkout that links everywhere is a checkout
 *   people leave
 * - `modal` — a small edit over the page it belongs to: a new address over
 *   the list of saved ones. On a phone this is where a bottom sheet goes
 * - `stepper` — a longer task split into steps a person can see the end of:
 *   reporting a problem with an order, with "Step 2 of 3" over the title
 *
 * Every page goes back to its parent by a link above the title, never by
 * breadcrumbs. Each saved address's menu comes from its own verdict — the
 * default one keeps "Make default" and "Delete", inert, with the reason —
 * and deleting asks first.
 */
export type FormsVariant = 'page' | 'modal' | 'stepper'

/** One row of the totals: a label against an amount, the total larger. */
function SummaryLine({
	amount,
	children,
	strong,
	tone,
}: {
	amount: number
	children: string
	strong?: boolean
	tone?: 'positive'
}) {
	return (
		<Flex
			align="baseline"
			gap="md"
			justify="between"
		>
			<Typography
				component="span"
				size={strong ? 'lg' : 'sm'}
				variant={strong ? 'default' : 'muted'}
				weight={strong ? 'semibold' : 'normal'}
			>
				{children}
			</Typography>
			<MoneyText
				size={strong ? 'xl' : 'sm'}
				tabular
				tone={tone}
				value={amount}
				weight={strong ? 'bold' : 'normal'}
			/>
		</Flex>
	)
}

/** The order, as the cart read returns it: lines and totals, never summed here. */
const ORDER = {
	coupon: {
		code: 'WEEKEND10',
		discount: 1104,
		reason: '10% off this weekend',
	},
	delivery: 499,
	items: [
		{
			amount: 5490,
			key: 'margherita',
			name: '1× Margherita',
		},
		{
			amount: 3145,
			key: 'quatro-queijos',
			name: '1× Quatro queijos (half)',
		},
		{
			amount: 2400,
			key: 'guarana',
			name: '2× Guaraná 2 L',
		},
	],
	store: 'Forno Vila Madalena',
	subtotal: 11035,
	total: 10430,
	totalWithoutCoupon: 11534,
}

type OrderMethod = 'pix' | 'card' | 'on-delivery'

/** The payment column's title names the method, as every checkout does. */
const METHOD_TITLE: Record<OrderMethod, string> = {
	card: 'Pay by card',
	'on-delivery': 'Pay on delivery',
	pix: 'Pay with Pix',
}

/** Each method's own condition, under its tab. */
const METHOD_CONDITION: Record<OrderMethod, string> = {
	card: 'Charged when the store accepts the order. Card ending 4242, expires 08/29.',
	'on-delivery':
		'Card or cash to the courier. Tell the courier in the note if you need change.',
	pix: 'The code is valid for 30 minutes. Pay in your bank app; the order goes to the store as soon as the payment lands.',
}

/**
 * "Add a coupon", folded: a link that opens a code field and Apply. Apply is
 * inert with the reason until there is a code to send. Applied, the coupon
 * is a tag that removes it.
 */
function CouponField({
	applied,
	onChange,
}: {
	applied: boolean
	onChange: (applied: boolean) => void
}) {
	const [code, setCode] = useState('')

	if (applied) {
		return (
			<Flex
				align="center"
				gap="sm"
				wrap="wrap"
			>
				<Tag
					icon={<TagIcon size={12} />}
					onRemove={() => onChange(false)}
					variant="success"
				>
					{ORDER.coupon.code}
				</Tag>
				<Typography
					component="span"
					size="sm"
					variant="muted"
				>
					{ORDER.coupon.reason}
				</Typography>
			</Flex>
		)
	}

	return (
		<Collapsible>
			<Collapsible.Trigger
				indicator
				leftSection={<TagIcon size={14} />}
			>
				Add a coupon
			</Collapsible.Trigger>
			<Collapsible.Panel>
				<Box paddingY="sm">
					<Flex
						align="end"
						gap="sm"
					>
						<Box grow>
							<Form.Field label="Coupon code">
								<Input
									autoComplete="off"
									onChange={(value) => setCode(value ?? '')}
									placeholder="WEEKEND10"
									value={code}
								/>
							</Form.Field>
						</Box>
						<Button
							disabledReason={
								code.trim() ? undefined : 'Enter the coupon code to apply it'
							}
							onClick={() => onChange(true)}
							variant="outline"
						>
							Apply
						</Button>
					</Flex>
				</Box>
			</Collapsible.Panel>
		</Collapsible>
	)
}

/** The summary column: the store, the lines, the coupon, then the totals. */
function OrderSummary({
	coupon,
	onCouponChange,
}: {
	coupon: boolean
	onCouponChange: (applied: boolean) => void
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="lg"
		>
			<Flex
				align="stretch"
				direction="column"
				gap="xs"
			>
				<Typography
					component="p"
					size="sm"
					variant="muted"
					weight="medium"
				>
					Your order
				</Typography>
				<Typography
					component="h2"
					size="2xl"
					weight="bold"
				>
					{ORDER.store}
				</Typography>
				<Typography
					component="p"
					size="sm"
					variant="muted"
				>
					{`${plural(4, {
						one: '# item',
						other: '# items',
					})} · arrives in ${minutesRange([
						25,
						35,
					])}`}
				</Typography>
			</Flex>
			<Card size="sm">
				<Card.Content>
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						{ORDER.items.map((item) => (
							<SummaryLine
								amount={item.amount}
								key={item.key}
							>
								{item.name}
							</SummaryLine>
						))}
					</Flex>
				</Card.Content>
			</Card>
			<CouponField
				applied={coupon}
				onChange={onCouponChange}
			/>
			<Flex
				align="stretch"
				direction="column"
				gap="sm"
			>
				<SummaryLine amount={ORDER.subtotal}>Subtotal</SummaryLine>
				<SummaryLine amount={ORDER.delivery}>Delivery</SummaryLine>
				{coupon ? (
					<SummaryLine
						amount={-ORDER.coupon.discount}
						tone="positive"
					>
						{`Discount (${ORDER.coupon.code})`}
					</SummaryLine>
				) : null}
				<Separator spacing="sm" />
				<SummaryLine
					amount={coupon ? ORDER.total : ORDER.totalWithoutCoupon}
					strong
				>
					Total
				</SummaryLine>
			</Flex>
		</Flex>
	)
}

/**
 * Placing an order, the way every checkout in the product pays: the summary
 * on the left (lines → subtotal → the discount with its reason → Total, and
 * "Add a coupon" folded), the payment on the right — the method in the title,
 * who is paying with Sign out, where and when, the methods as tabs each with
 * its condition, the consent, the total right above the one primary, and the
 * legal links under it.
 */
function CheckoutPage() {
	const [method, setMethod] = useState<OrderMethod>('pix')
	const [coupon, setCoupon] = useState(true)
	const total = coupon ? ORDER.total : ORDER.totalWithoutCoupon

	return (
		<MinimalShell>
			<Layout.Content
				maxWidth="lg"
				paddingVertical="lg"
			>
				<Grid
					align="start"
					columns={2}
					gap="xl"
				>
					<Flex
						align="stretch"
						direction="column"
						gap="lg"
					>
						<Box>
							<Button
								href="#"
								leftSection={<ArrowLeftIcon size={16} />}
								variant="link-muted"
							>
								{`Back to ${ORDER.store}`}
							</Button>
						</Box>
						<OrderSummary
							coupon={coupon}
							onCouponChange={setCoupon}
						/>
					</Flex>
					<Form
						gap="lg"
						id="checkout"
						onSubmit={(event) => {
							event.preventDefault()
						}}
					>
						<Typography
							component="h1"
							size="2xl"
							weight="bold"
						>
							{METHOD_TITLE[method]}
						</Typography>
						<Card size="sm">
							<Card.Content>
								<Flex
									align="center"
									gap="md"
									justify="between"
								>
									<Typography
										component="span"
										size="sm"
										truncate
									>
										{CUSTOMER.email}
									</Typography>
									<Button variant="link">Sign out</Button>
								</Flex>
							</Card.Content>
						</Card>
						<Form.FieldSet legend="Delivery address">
							<Radio.Group
								bordered
								defaultValue="home"
								items={[
									{
										description: 'Rua Harmonia, 412, ap. 71 — Vila Madalena',
										label: 'Home',
										value: 'home',
									},
									{
										description: 'Av. Paulista, 1578, 9º andar — Bela Vista',
										label: 'Work',
										value: 'work',
									},
								]}
							/>
							<Flex>
								<Button
									leftSection={<PlusIcon size={16} />}
									size="sm"
									variant="link"
								>
									Deliver somewhere else
								</Button>
							</Flex>
						</Form.FieldSet>
						<Form.FieldSet legend="When">
							<SegmentedControl
								block
								defaultValue="now"
								optionLabel="label"
								options={[
									{
										label: `As soon as possible · ${minutesRange([
											25,
											35,
										])}`,
										value: 'now',
									},
									{
										label: 'Schedule for later',
										value: 'later',
									},
								]}
								optionValue="value"
							/>
						</Form.FieldSet>
						<Tabs
							onChange={(next) => setMethod(next as OrderMethod)}
							value={method}
							variant="pill"
						>
							<Tabs.List ariaLabel="Payment method">
								<Tabs.Trigger
									icon={<PixIcon size={16} />}
									value="pix"
								>
									Pix
								</Tabs.Trigger>
								<Tabs.Trigger
									icon={<CreditCardIcon size={16} />}
									value="card"
								>
									Card
								</Tabs.Trigger>
								<Tabs.Trigger
									icon={<BanknoteIcon size={16} />}
									value="on-delivery"
								>
									On delivery
								</Tabs.Trigger>
							</Tabs.List>
							<Tabs.Content value={method}>
								<Box paddingY="md">
									<Typography
										component="p"
										size="sm"
									>
										{METHOD_CONDITION[method]}
									</Typography>
								</Box>
							</Tabs.Content>
						</Tabs>
						<Grid
							columns={2}
							gap="md"
						>
							<Form.Field
								label={{
									content: 'CPF on the receipt',
									optional: true,
								}}
							>
								<Input
									inputMode="numeric"
									placeholder="000.000.000-00"
								/>
							</Form.Field>
							<Form.Field
								label={{
									content: 'Note for the courier',
									optional: true,
								}}
							>
								<Input
									maxLength={140}
									placeholder="Ring 71, gate on the left"
								/>
							</Form.Field>
						</Grid>
						<Typography
							component="p"
							size="sm"
							variant="muted"
						>
							By placing the order you agree to pay {money(total)} to{' '}
							{ORDER.store}. You can cancel until the store accepts it.
						</Typography>
						<Flex
							align="stretch"
							direction="column"
							gap="md"
						>
							<SummaryLine
								amount={total}
								strong
							>
								Total
							</SummaryLine>
							<Button
								block
								form="checkout"
								size="lg"
								type="submit"
							>
								Place order
							</Button>
						</Flex>
						<Flex
							align="center"
							gap="md"
							wrap="wrap"
						>
							<Button
								href="#terms"
								variant="link-muted"
							>
								Terms of use
							</Button>
							<Button
								href="#privacy"
								variant="link-muted"
							>
								Privacy policy
							</Button>
							<Flex
								align="center"
								gap="xs"
							>
								<LockIcon size={14} />
								<Typography
									component="span"
									size="xs"
									variant="muted"
								>
									The store never sees your card
								</Typography>
							</Flex>
						</Flex>
					</Form>
				</Grid>
			</Layout.Content>
		</MinimalShell>
	)
}

/** The verbs a saved address publishes a verdict for. */
type AddressCan = {
	delete: Verdict
	make_default: Verdict
}

type Address = {
	can: AddressCan
	detail: string
	icon: typeof HouseIcon
	id: string
	isDefault: boolean
	label: string
}

const OTHER_ADDRESS_CAN: AddressCan = {
	delete: {
		allowed: true,
	},
	make_default: {
		allowed: true,
	},
}

const ADDRESSES: Address[] = [
	{
		can: {
			delete: {
				allowed: false,
				reason: 'Make another address the default before deleting this one.',
			},
			make_default: {
				allowed: false,
				reason: 'This is already your default address.',
			},
		},
		detail: 'Rua Harmonia, 412, ap. 71 — Vila Madalena, São Paulo',
		icon: HouseIcon,
		id: 'home',
		isDefault: true,
		label: 'Home',
	},
	{
		can: OTHER_ADDRESS_CAN,
		detail: 'Av. Paulista, 1578, 9º andar — Bela Vista, São Paulo',
		icon: BriefcaseIcon,
		id: 'work',
		isDefault: false,
		label: 'Work',
	},
	{
		can: OTHER_ADDRESS_CAN,
		detail: 'Rua Girassol, 88 — Pinheiros, São Paulo',
		icon: MapPinIcon,
		id: 'mum',
		isDefault: false,
		label: 'Mum’s',
	},
]

function AddressModal() {
	const [open, setOpen] = useState(true)
	const [cep, setCep] = useState<string | null>('05435-000')
	const [number, setNumber] = useState<string | null>(null)
	// The short form's primary waits with what is missing (UST-8).
	const saveReason =
		(cep ?? '').replace(/\D/g, '').length !== 8
			? 'Enter the CEP to save'
			: (number ?? '').trim() === ''
				? 'Enter the number to save'
				: undefined
	const [addresses, setAddresses] = useState(ADDRESSES)
	const [deleting, setDeleting] = useState<Address | null>(null)

	return (
		<ConsumerShell>
			<Layout.Content maxWidth="lg">
				<Page width="detail">
					<Page.Header
						action={
							<Button
								leftSection={<PlusIcon size={16} />}
								onClick={() => setOpen(true)}
							>
								Add address
							</Button>
						}
						back={{
							href: '#',
							label: 'Account',
						}}
						description="Where your orders can be delivered."
						title="Addresses"
					/>
					<Page.Content>
						<List
							gap="sm"
							itemKey="id"
							items={addresses}
							renderItem={(address) => (
								<Card size="sm">
									<Card.Content>
										<Flex
											align="center"
											gap="md"
										>
											<address.icon size={20} />
											<Flex
												align="stretch"
												direction="column"
												gap="none"
											>
												<Flex
													align="center"
													gap="sm"
												>
													<Typography
														component="span"
														size="sm"
														weight="semibold"
													>
														{address.label}
													</Typography>
													{address.isDefault && (
														<Badge
															size="sm"
															variant="secondary"
														>
															Default
														</Badge>
													)}
												</Flex>
												<Typography
													component="span"
													size="sm"
													variant="muted"
												>
													{address.detail}
												</Typography>
											</Flex>
											<Box grow />
											<ActionMenu
												actions={[
													{
														id: 'edit',
														label: 'Edit',
														leftSection: <PencilIcon size={16} />,
														onSelect: () => setOpen(true),
													},
													{
														disabledReason: reasonOf(address.can.make_default),
														id: 'default',
														label: 'Make default',
														leftSection: <StarIcon size={16} />,
														onSelect: () => undefined,
													},
													{
														disabledReason: reasonOf(address.can.delete),
														divided: true,
														id: 'delete',
														label: 'Delete',
														leftSection: <Trash2Icon size={16} />,
														onSelect: () => setDeleting(address),
														variant: 'destructive',
													},
												]}
												ariaLabel={`Options for ${address.label}`}
											/>
										</Flex>
									</Card.Content>
								</Card>
							)}
						/>
					</Page.Content>
				</Page>
			</Layout.Content>
			<Modal
				onChange={setOpen}
				open={open}
			>
				<Modal.Header
					bordered
					closable
				>
					<Modal.Header.Title>New address</Modal.Header.Title>
					<Modal.Header.Description>
						Start with the CEP; we fill in the street.
					</Modal.Header.Description>
				</Modal.Header>
				<Modal.Body>
					<Form
						id="new-address"
						onSubmit={(event) => {
							event.preventDefault()
							setOpen(false)
						}}
					>
						<Grid
							columns={3}
							gap="md"
						>
							<Form.Field
								label={{
									content: 'CEP',
									required: true,
								}}
							>
								<Input
									inputMode="numeric"
									onChange={setCep}
									value={cep}
								/>
							</Form.Field>
							<Grid.Item span={2}>
								<Form.Field label="Street">
									<Input
										defaultValue="Rua Harmonia"
										readOnly
									/>
								</Form.Field>
							</Grid.Item>
						</Grid>
						<Grid
							columns={3}
							gap="md"
						>
							<Form.Field
								label={{
									content: 'Number',
									required: true,
								}}
							>
								<Input
									inputMode="numeric"
									onChange={setNumber}
									placeholder="412"
									value={number}
								/>
							</Form.Field>
							<Grid.Item span={2}>
								<Form.Field label="Complement">
									<Input placeholder="Apartment, block, floor" />
								</Form.Field>
							</Grid.Item>
						</Grid>
						<Form.Field label="Save as">
							<SegmentedControl
								block
								defaultValue="home"
								optionLabel="label"
								options={[
									{
										label: 'Home',
										value: 'home',
									},
									{
										label: 'Work',
										value: 'work',
									},
									{
										label: 'Other',
										value: 'other',
									},
								]}
								optionValue="value"
							/>
						</Form.Field>
						<Checkbox label="Make this my default address" />
					</Form>
				</Modal.Body>
				<Modal.Footer bordered>
					{/* The footer lays out right to left: the first child is the primary. */}
					<Button
						disabledReason={saveReason}
						form="new-address"
						type="submit"
					>
						Save address
					</Button>
					<Button
						onClick={() => setOpen(false)}
						variant="ghost"
					>
						Cancel
					</Button>
				</Modal.Footer>
			</Modal>
			<Confirm
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Delete address"
				description="It leaves your saved addresses. Orders already placed to it are not affected, and you can add it again later."
				onClose={() => setDeleting(null)}
				onConfirm={() => {
					const leaving = deleting
					setAddresses((current) =>
						current.filter((address) => address.id !== leaving?.id),
					)
					toast.success(`${leaving?.label ?? 'The address'} is deleted`)
				}}
				open={deleting !== null}
				title={`Delete the ${deleting?.label ?? ''} address?`}
			/>
		</ConsumerShell>
	)
}

const STEP_COUNT = 3

function ReportProblem() {
	const [active, setActive] = useState(1)

	return (
		<ConsumerShell active="orders">
			<Layout.Content maxWidth="lg">
				<Page width="form">
					<Page.Header
						back={{
							href: '#',
							label: 'Order #4821',
						}}
						description={`Padaria Aurora\u00a0· delivered today at ${time(todayAt(12, 38))}`}
						eyebrow={
							active < STEP_COUNT
								? `Step ${active + 1} of ${STEP_COUNT}`
								: 'Sent'
						}
						title="Report a problem"
					/>
					<Page.Content>
						<Stepper
							actionsJustify="end"
							active={active}
							onActiveChange={setActive}
						>
							<Stepper.Step
								description="What went wrong"
								label="Problem"
							>
								<Radio.Group
									ariaLabel="What went wrong"
									bordered
									defaultValue="missing"
									items={[
										{
											label: 'Something was missing',
											value: 'missing',
										},
										{
											label: 'Something was wrong or damaged',
											value: 'wrong',
										},
										{
											label: 'It arrived late or cold',
											value: 'late',
										},
										{
											label: 'It never arrived',
											value: 'never',
										},
									]}
								/>
							</Stepper.Step>
							<Stepper.Step
								description="Which items"
								label="Items"
							>
								<Flex
									align="stretch"
									direction="column"
									gap="md"
								>
									<Typography
										component="p"
										size="sm"
										variant="muted"
									>
										Pick everything that was missing. You get back what you paid
										for each one.
									</Typography>
									<Checkbox.Group
										ariaLabel="Missing items"
										bordered
										defaultValue={[
											'croissant',
										]}
										items={[
											{
												description: `4 × ${money(750)}`,
												label: 'Butter croissant',
												value: 'croissant',
											},
											{
												description: `1 × ${money(1890)}`,
												label: 'Country loaf',
												value: 'bread',
											},
											{
												description: `1 × ${money(1400)}`,
												label: 'Orange juice 1 L',
												value: 'juice',
											},
										]}
									/>
								</Flex>
							</Stepper.Step>
							<Stepper.Step
								description="Refund or credit"
								label="Resolution"
							>
								<Radio.Group
									ariaLabel="Refund or credit"
									bordered
									defaultValue="credit"
									items={[
										{
											description: 'Available now, for any store.',
											label: `Acme credit · ${money(3000)}`,
											value: 'credit',
										},
										{
											description: 'Back to your Pix key in up to 2 days.',
											label: `Refund · ${money(3000)}`,
											value: 'refund',
										},
									]}
								/>
							</Stepper.Step>
							<Stepper.Completed>
								<Typography
									component="p"
									weight="semibold"
								>
									{`Sent. ${money(3000)} of credit is already in your account.`}
								</Typography>
							</Stepper.Completed>
							<Stepper.Previous variant="outline">Back</Stepper.Previous>
							<Stepper.Next lastChildren="Send report">Continue</Stepper.Next>
						</Stepper>
					</Page.Content>
				</Page>
			</Layout.Content>
		</ConsumerShell>
	)
}

export function Forms({ variant }: { variant: FormsVariant }) {
	if (variant === 'modal') {
		return <AddressModal />
	}

	if (variant === 'stepper') {
		return <ReportProblem />
	}

	return <CheckoutPage />
}
