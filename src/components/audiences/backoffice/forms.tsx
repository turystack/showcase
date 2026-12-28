import { PlusIcon, UserPlusIcon } from '@turystack/react-icons'
import {
	Button,
	Card,
	Confirm,
	CurrencyInput,
	DateInput,
	DescriptionList,
	Flex,
	Form,
	Grid,
	Input,
	Layout,
	Modal,
	NumberInput,
	Page,
	Radio,
	Select,
	Sheet,
	Stepper,
	Switch,
	Textarea,
} from '@turystack/react-ui'
import { useState } from 'react'

import { money, plural } from './copy'
import { CustomersTable } from './customers-table'
import { CUSTOMERS, PAYMENT_STATUS_COUNTS, PAYMENTS } from './data'
import { PaymentsTable } from './payments-table'
import { BackofficeShell } from './shell'

/**
 * - `sheet`         — create in a side sheet, the list still behind it
 * - `sheet-unsaved` — the same sheet, closed with changes in it
 * - `modal`         — a confirmation with one to three fields
 * - `sheet-stepper` — a longer create, in steps, in a tall modal with a step rail
 * - `page`          — editing on its own page, in a narrow form column
 */
export type FormsVariant =
	| 'sheet'
	| 'sheet-unsaved'
	| 'modal'
	| 'sheet-stepper'
	| 'page'

const COUNTRIES = [
	{
		label: 'Brazil',
		value: 'BR',
	},
	{
		label: 'Portugal',
		value: 'PT',
	},
	{
		label: 'Argentina',
		value: 'AR',
	},
]

const PLANS = [
	{
		label: `Starter\u00a0· ${money(9_900)} / month`,
		value: 'starter',
	},
	{
		label: `Growth\u00a0· ${money(34_900)} / month`,
		value: 'growth',
	},
	{
		label: `Scale\u00a0· ${money(99_000)} / month`,
		value: 'scale',
	},
]

const REFUND_REASONS = [
	{
		label: 'Requested by customer',
		value: 'requested_by_customer',
	},
	{
		label: 'Duplicate',
		value: 'duplicate',
	},
	{
		label: 'Fraudulent',
		value: 'fraudulent',
	},
]

/** What sits behind the overlays: the customers list the sheet adds to. */
function CustomersBehind({ onCreate }: { onCreate: () => void }) {
	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<Page.Header
					action={
						<Button
							leftSection={<UserPlusIcon size={14} />}
							onClick={onCreate}
							size="sm"
						>
							Create customer
						</Button>
					}
					description="People and companies you charge or invoice."
					title="Customers"
				/>
				<Page.Content>
					<CustomersTable items={CUSTOMERS} />
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/** Shaped like an address: something, an @, a domain with a dot. */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Why Create customer waits, naming what is still missing — a short form's
 * primary stays inert with its reason until the minimum is valid (`UST-8`).
 */
function createReason(name: string, email: string): string | undefined {
	if (!name.trim() && !email.trim()) {
		return 'Enter a name and an email to create the customer'
	}
	if (!name.trim()) {
		return 'Enter a name to create the customer'
	}
	if (!EMAIL.test(email.trim())) {
		return 'Enter a valid email, like helena@company.com'
	}

	return undefined
}

/**
 * The create form. Fresh, its fields show the format by example; the sheet
 * owns the two required values, so its footer knows what is still missing.
 */
function CustomerFields({
	email,
	name,
	onEmailChange,
	onNameChange,
}: {
	email: string
	name: string
	onEmailChange: (email: string) => void
	onNameChange: (name: string) => void
}) {
	return (
		<Form
			id="create-customer"
			onSubmit={(event) => event.preventDefault()}
		>
			<Form.Field
				label={{
					content: 'Name',
					required: true,
				}}
				name="name"
			>
				<Input
					autoComplete="name"
					onChange={(value) => onNameChange(value ?? '')}
					placeholder="Helena Duarte"
					value={name}
				/>
			</Form.Field>
			<Form.Field
				description="Receipts and invoices go here."
				label={{
					content: 'Email',
					required: true,
				}}
				name="email"
			>
				<Input
					autoComplete="email"
					inputMode="email"
					onChange={(value) => onEmailChange(value ?? '')}
					placeholder="helena@company.com"
					value={email}
				/>
			</Form.Field>
			<Form.Field
				label={{
					content: 'Description',
					optional: true,
				}}
				name="description"
			>
				<Textarea
					placeholder="Something only your team sees"
					rows={2}
				/>
			</Form.Field>
			<Form.FieldSet legend="Billing address">
				<Form.Field
					label="Country"
					name="country"
				>
					<Select
						defaultValue="BR"
						mode="single"
						optionLabel="label"
						options={COUNTRIES}
						optionValue="value"
					/>
				</Form.Field>
				<Form.Field
					label="Address"
					name="line1"
				>
					<Input placeholder="Rua Augusta, 1500" />
				</Form.Field>
				<Grid
					columns={2}
					gap="md"
				>
					<Form.Field
						label="City"
						name="city"
					>
						<Input defaultValue="São Paulo" />
					</Form.Field>
					<Form.Field
						label="Postal code"
						name="postal"
					>
						<Input placeholder="00000-000" />
					</Form.Field>
				</Grid>
			</Form.FieldSet>
			<Form.Field name="tax">
				<Switch label="Collect tax ID on the next invoice" />
			</Form.Field>
		</Form>
	)
}

/**
 * A focus view: create without losing the place. Primary action on the
 * right of the footer, Cancel beside it; the list stays behind the sheet.
 */
function CustomerSheet({
	onOpenChange,
	open,
	typed,
}: {
	onOpenChange: (open: boolean) => void
	open: boolean
	typed: boolean
}) {
	// Fresh, the fields are empty; `typed` is what someone already wrote.
	const [name, setName] = useState(typed ? 'Helena Duarte' : '')
	const [email, setEmail] = useState(typed ? 'helena.duarte@' : '')

	return (
		<Sheet
			onChange={onOpenChange}
			open={open}
			side="right"
			size="md"
		>
			<Sheet.Header
				bordered
				closable
			>
				<Sheet.Header.Title>Create a customer</Sheet.Header.Title>
				<Sheet.Header.Description>
					Add someone you will charge or invoice.
				</Sheet.Header.Description>
			</Sheet.Header>
			<Sheet.Body>
				<CustomerFields
					email={email}
					name={name}
					onEmailChange={setEmail}
					onNameChange={setName}
				/>
			</Sheet.Body>
			<Sheet.Footer bordered>
				<Flex
					align="center"
					gap="sm"
					justify="end"
				>
					<Button
						onClick={() => onOpenChange(false)}
						variant="ghost"
					>
						Cancel
					</Button>
					<Button
						disabledReason={createReason(name, email)}
						form="create-customer"
						type="submit"
					>
						Create customer
					</Button>
				</Flex>
			</Sheet.Footer>
		</Sheet>
	)
}

function SheetForm({ unsaved }: { unsaved: boolean }) {
	const [open, setOpen] = useState(true)
	const [confirming, setConfirming] = useState(unsaved)

	return (
		<BackofficeShell active="customers">
			<CustomersBehind onCreate={() => setOpen(true)} />
			<CustomerSheet
				onOpenChange={(next) => {
					if (next || !unsaved) {
						setOpen(next)
						return
					}
					setConfirming(true)
				}}
				open={open}
				typed={unsaved}
			/>
			<Confirm
				cancelText="Keep editing"
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Discard changes"
				description="The customer has not been created. What you typed is lost and cannot be recovered."
				onClose={() => setConfirming(false)}
				onConfirm={() => {
					setConfirming(false)
					setOpen(false)
				}}
				open={confirming}
				title="Discard unsaved changes?"
			/>
		</BackofficeShell>
	)
}

/** The steps of the create, as the rail lists them. */
const STEPS = [
	{
		description: 'Who pays',
		label: 'Customer',
	},
	{
		description: 'Plan and quantity',
		label: 'Pricing',
	},
	{
		description: 'A coupon or a trial',
		label: 'Discount',
		optional: true,
	},
	{
		description: 'Check and confirm',
		label: 'Review',
	},
]

/** Seats the Growth plan holds; a quantity above it fails the step. */
const GROWTH_SEATS = 10

/** The body of one step: only the pane scrolls, the rail and footer stay. */
function StepBody({
	active,
	onQuantityChange,
	quantity,
	quantityError,
}: {
	active: number
	onQuantityChange: (quantity: number) => void
	quantity: number
	quantityError?: string
}) {
	if (active === 0) {
		return (
			<Form.Field
				label="Customer"
				name="customer"
			>
				<Select
					clearable={false}
					defaultValue={CUSTOMERS[1].id}
					mode="single"
					optionLabel="name"
					options={CUSTOMERS}
					optionValue="id"
				/>
			</Form.Field>
		)
	}

	if (active === 1) {
		return (
			<Form onSubmit={(event) => event.preventDefault()}>
				<Form.Field
					label="Plan"
					name="plan"
				>
					<Radio.Group
						bordered
						defaultValue="growth"
						items={PLANS}
					/>
				</Form.Field>
				<Grid
					columns={2}
					gap="md"
				>
					<Form.Field
						error={quantityError}
						label="Quantity"
						name="quantity"
					>
						<NumberInput
							onChange={(value) => onQuantityChange(value ?? 0)}
							value={quantity}
						/>
					</Form.Field>
					<Form.Field
						label="Starts on"
						name="start"
					>
						<DateInput defaultValue={new Date(2026, 9, 1)} />
					</Form.Field>
				</Grid>
			</Form>
		)
	}

	if (active === 2) {
		return (
			<Form onSubmit={(event) => event.preventDefault()}>
				<Form.Field
					label={{
						content: 'Coupon',
						optional: true,
					}}
					name="coupon"
				>
					<Input placeholder="SPRING26" />
				</Form.Field>
				<Form.Field
					description="The first invoice is prorated to the end of the month."
					name="trial"
				>
					<Switch label="Add a 14-day free trial" />
				</Form.Field>
			</Form>
		)
	}

	return (
		<DescriptionList
			dividers
			items={[
				{
					label: 'Customer',
					value: CUSTOMERS[1].name,
				},
				{
					label: 'Plan',
					value: `Growth × ${quantity}`,
				},
			]}
			layout="inline"
		/>
	)
}

/**
 * A create that needs steps: a tall modal with the steps in a rail, the
 * open step's title over a pane that scrolls, and Back / Continue under a
 * progress bar. A step that fails validation is marked in the rail, and
 * Continue says why it waits. Nothing is saved before the last step.
 */
function StepperModal() {
	const [open, setOpen] = useState(true)
	const [active, setActive] = useState(1)
	const [quantity, setQuantity] = useState(12)
	const quantityError =
		quantity > GROWTH_SEATS
			? `Growth holds up to ${plural(GROWTH_SEATS, {
					one: '# seat',
					other: '# seats',
				})}. Lower it or pick Scale.`
			: undefined
	const step = STEPS[active]
	const last = active === STEPS.length - 1

	return (
		<BackofficeShell active="subscriptions">
			<CustomersBehind onCreate={() => setOpen(true)} />
			<Modal
				height="tall"
				onChange={setOpen}
				open={open}
				size="xl"
			>
				<Modal.Rail title="New subscription">
					<Stepper
						active={active}
						onActiveChange={setActive}
						orientation="vertical"
						size="sm"
					>
						{STEPS.map((item, index) => (
							<Stepper.Step
								description={item.description}
								error={index === 1 && quantityError !== undefined}
								key={item.label}
								label={item.label}
								optional={item.optional}
							/>
						))}
					</Stepper>
				</Modal.Rail>
				<Modal.Header
					bordered
					closable
				>
					<Modal.Header.Title>{step.label}</Modal.Header.Title>
					<Modal.Header.Description>
						Step {active + 1} of {STEPS.length}&nbsp;· {step.description}
					</Modal.Header.Description>
				</Modal.Header>
				<Modal.Body>
					<StepBody
						active={active}
						onQuantityChange={setQuantity}
						quantity={quantity}
						quantityError={quantityError}
					/>
				</Modal.Body>
				<Modal.Footer
					bordered
					progress={(active + 1) / STEPS.length}
				>
					<Flex
						align="center"
						gap="sm"
						justify="end"
					>
						{/* On the first step, going back is leaving: the same
						    button closes the flow instead of sitting inert. */}
						<Button
							onClick={() =>
								active === 0 ? setOpen(false) : setActive(active - 1)
							}
							variant="outline"
						>
							{active === 0 ? 'Cancel' : 'Back'}
						</Button>
						<Button
							disabledReason={
								active === 1 && quantityError
									? 'Fix the quantity to continue.'
									: undefined
							}
							onClick={() => {
								if (last) {
									setOpen(false)
									return
								}
								setActive(active + 1)
							}}
						>
							{last ? 'Create subscription' : 'Continue'}
						</Button>
					</Flex>
				</Modal.Footer>
			</Modal>
		</BackofficeShell>
	)
}

/** The payment the refund confirmation was opened from. */
const REFUNDED = PAYMENTS[0]

/**
 * A modal earns its place only for a confirmation with a field or three: a
 * refund's amount and reason. It is destructive, so it says what happens and
 * that it cannot be undone, and its button names the verb and the amount.
 */
function RefundModal() {
	const [open, setOpen] = useState(true)

	return (
		<BackofficeShell active="payments">
			<Layout.Content maxWidth="lg">
				<Page width="full">
					<Page.Header
						action={
							<Button
								leftSection={<PlusIcon size={14} />}
								size="sm"
							>
								Create payment
							</Button>
						}
						description="Every charge on this account, newest first."
						title="Payments"
					/>
					<Page.Content>
						<PaymentsTable
							activeKey={REFUNDED.id}
							items={PAYMENTS}
							total={PAYMENT_STATUS_COUNTS.total}
						/>
					</Page.Content>
				</Page>
			</Layout.Content>
			<Confirm
				cancelText="Cancel"
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText={`Refund ${money(REFUNDED.amount)}`}
				content={
					<Form onSubmit={(event) => event.preventDefault()}>
						<Form.Field
							description={`Up to ${money(REFUNDED.amount)}. A partial refund leaves the rest captured.`}
							label="Amount"
							name="amount"
						>
							<CurrencyInput
								defaultValue={REFUNDED.amount}
								variant="brl"
							/>
						</Form.Field>
						<Form.Field
							label="Reason"
							name="reason"
						>
							<Select
								defaultValue="requested_by_customer"
								mode="single"
								optionLabel="label"
								options={REFUND_REASONS}
								optionValue="value"
							/>
						</Form.Field>
					</Form>
				}
				description={`The money goes back to ${REFUNDED.customer} in 5 to 10 days. A refund cannot be undone, and fees are not returned.`}
				onClose={() => setOpen(false)}
				open={open}
				title={`Refund ${REFUNDED.description}?`}
			/>
		</BackofficeShell>
	)
}

/** The customer the form page edits. */
const EDITED = CUSTOMERS[1]

/**
 * Editing a record on its own page, in a narrow column: the way back to the
 * list above the title, the fields in one card, and Cancel + Save at its
 * foot on the right. There is no sticky save bar; Save waits until something
 * changed and says so.
 */
function CustomerEditPage() {
	const [dirty, setDirty] = useState(false)
	const touch = () => setDirty(true)

	return (
		<BackofficeShell active="customers">
			<Layout.Content maxWidth="lg">
				<Page width="form">
					<Page.Header
						back={{
							href: '#customers',
							label: 'Customers',
						}}
						description="Changes reach the next invoice and receipt."
						title={`Edit ${EDITED.name}`}
					/>
					<Page.Content>
						<Form onSubmit={(event) => event.preventDefault()}>
							<Card>
								<Card.Content>
									<Flex
										align="stretch"
										direction="column"
										gap="md"
									>
										<Grid
											columns={2}
											gap="md"
										>
											<Form.Field
												label={{
													content: 'Name',
													required: true,
												}}
												name="name"
											>
												<Input
													defaultValue={EDITED.name}
													onChange={touch}
												/>
											</Form.Field>
											<Form.Field
												label={{
													content: 'Email',
													required: true,
												}}
												name="email"
											>
												<Input
													defaultValue={EDITED.email}
													onChange={touch}
												/>
											</Form.Field>
											<Form.Field
												label="Country"
												name="country"
											>
												<Select
													defaultValue="BR"
													mode="single"
													onChange={touch}
													optionLabel="label"
													options={COUNTRIES}
													optionValue="value"
												/>
											</Form.Field>
											<Form.Field
												label="Tax ID"
												name="tax"
											>
												<Input
													onChange={touch}
													placeholder="00.000.000/0000-00"
												/>
											</Form.Field>
										</Grid>
										<Form.Field
											label={{
												content: 'Description',
												optional: true,
											}}
											name="description"
										>
											<Textarea
												onChange={touch}
												placeholder="Something only your team sees"
												rows={2}
											/>
										</Form.Field>
									</Flex>
								</Card.Content>
								<Card.Footer bordered>
									<Flex
										align="center"
										block
										gap="sm"
										justify="end"
									>
										<Button
											href="#customers"
											variant="ghost"
										>
											Cancel
										</Button>
										<Button
											disabledReason={
												dirty ? undefined : 'Nothing has changed yet.'
											}
											type="submit"
										>
											Save changes
										</Button>
									</Flex>
								</Card.Footer>
							</Card>
						</Form>
					</Page.Content>
				</Page>
			</Layout.Content>
		</BackofficeShell>
	)
}

/**
 * Creating and editing, in the shapes a payments dashboard uses for them.
 *
 * The side sheet is the default: the list stays behind it and the place is not
 * lost. Closing it with changes in it asks first. A modal is kept for a
 * confirmation that needs a field or three — a refund's amount and reason.
 * A create with several decisions gets steps in a tall modal with a rail, and
 * an edit that deserves its own address gets a narrow form page.
 */
export function Forms({ variant }: { variant: FormsVariant }) {
	if (variant === 'page') {
		return <CustomerEditPage />
	}

	if (variant === 'modal') {
		return <RefundModal />
	}

	if (variant === 'sheet-stepper') {
		return <StepperModal />
	}

	return <SheetForm unsaved={variant === 'sheet-unsaved'} />
}
