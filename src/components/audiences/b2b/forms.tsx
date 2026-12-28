import { CircleAlertIcon, RotateCwIcon } from '@turystack/react-icons'
import {
	Alert,
	Button,
	Card,
	CurrencyInput,
	DateInput,
	Flex,
	Form,
	Grid,
	Input,
	Layout,
	Modal,
	Page,
	Radio,
	Select,
	Sheet,
	Stepper,
	Table,
	Textarea,
	Typography,
	toast,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { plural } from './copy'
import { DEAL_STAGE_COUNTS, DEALS, type Deal, ME, STAGES } from './crm-data'
import { CrmShell } from './crm-shell'
import { DealsHeader, DealsTable, DeleteDealConfirm, StageTabs } from './deals'

/**
 * Creating and editing a deal, the way a CRM decides between the surfaces.
 *
 * - `panel`             — a long form in a side sheet, so the list it adds to
 *   stays in sight
 * - `modal`             — a short form; success is a toast
 * - `confirm-danger`    — deleting a deal: the confirmation reads the impact
 *   from the backend and asks for an acknowledgement, because it cannot be
 *   undone
 * - `panel-stepper`     — converting a lead in steps inside a side sheet
 * - `modal-stepper`     — an import in a tall modal: steps down a rail, one
 *   failing, one optional, the progress over the footer
 * - `page`              — a form-width column with a link back
 * - `page-server-error` — the same page after the save failed: the error above
 *   the fields, everything typed kept, and Try again
 *
 * Every footer reads the same way, on the right: Cancel as text, a secondary
 * when there is one, and the one filled action last. Nothing is plainly
 * disabled: a control that waits says why, and the first step's way out is
 * Cancel, not a dead Back.
 */
export type FormsVariant =
	| 'panel'
	| 'modal'
	| 'confirm-danger'
	| 'panel-stepper'
	| 'modal-stepper'
	| 'page'
	| 'page-server-error'

const COMPANIES = Array.from(new Set(DEALS.map((deal) => deal.account))).map(
	(name) => ({
		name,
	}),
)

const OWNERS = [
	'Melissa Campos',
	'Diego Almeida',
	'Alice Ramos',
].map((name) => ({
	name,
}))

/** The deal the delete confirmation is about: one whose verdict allows it. */
const DELETABLE = DEALS.find((deal) => deal.id === 'D-1047') as Deal

/** A footer's buttons on the right: Cancel, a secondary, the primary last. */
function FooterActions({ children }: { children: ReactNode }) {
	return (
		<Flex
			align="center"
			block
			gap="sm"
			justify="end"
		>
			{children}
		</Flex>
	)
}

/** The two values a deal cannot be created without; the stage comes filled. */
type DealRequired = {
	company: string | null
	name: string
}

/** What the person typed into a form that failed to save: it is kept. */
const FILLED_DEAL: DealRequired = {
	company: 'Wayne Varejo',
	name: 'Wayne — 40 new stores',
}

const EMPTY_DEAL: DealRequired = {
	company: null,
	name: '',
}

/** What is still missing, as a field error and as the primary's reason. */
function dealErrors(deal: DealRequired): {
	company?: string
	name?: string
} {
	return {
		company: deal.company ? undefined : 'Choose the company that is buying',
		name: deal.name.trim() ? undefined : 'Enter a name for the deal',
	}
}

/**
 * Why Create deal waits in a short form — inert with the reason naming what
 * is missing until the minimum is valid (`UST-8`).
 */
function dealReason(deal: DealRequired): string | undefined {
	const errors = dealErrors(deal)

	if (errors.name && errors.company) {
		return 'Enter a deal name and choose a company to create the deal'
	}

	return errors.name ?? errors.company
}

/**
 * A deal's fields. The required ones are the minority, so they carry the
 * marker; placeholders show the format, never the label again. The probable
 * values come filled: the stage most deals start in, and the reader as owner.
 * `filled` is a form the person already typed into — a failed save keeps it.
 * The two required values are the owner's, so its footer knows what is
 * missing; `errors` shows them under their fields once a long form is sent.
 */
function DealFields({
	deal,
	errors,
	filled = false,
	onChange,
}: {
	deal: DealRequired
	errors?: {
		company?: string
		name?: string
	}
	filled?: boolean
	onChange: (deal: DealRequired) => void
}) {
	return (
		<Form.FieldGroup>
			<Form.Field
				error={errors?.name}
				label={{
					content: 'Deal name',
					required: true,
				}}
			>
				<Input
					id="deal-name"
					name="name"
					onChange={(name) =>
						onChange({
							...deal,
							name: name ?? '',
						})
					}
					placeholder="Northwind — 120 seats, annual"
					value={deal.name}
				/>
			</Form.Field>
			<Grid
				columns={2}
				gap="md"
			>
				<Form.Field
					error={errors?.company}
					label={{
						content: 'Company',
						required: true,
					}}
				>
					<Select
						clearable={false}
						id="deal-company"
						mode="single"
						onChange={(company) =>
							onChange({
								...deal,
								company,
							})
						}
						optionLabel="name"
						options={COMPANIES}
						optionValue="name"
						placeholder="Search companies"
						searchable
						value={deal.company}
					/>
				</Form.Field>
				<Form.Field label="Primary contact">
					<Input
						defaultValue={filled ? 'Juliana Freitas' : undefined}
						name="contact"
						placeholder="Rafael Menezes"
					/>
				</Form.Field>
			</Grid>
			<Grid
				columns={2}
				gap="md"
			>
				<Form.Field label="Amount">
					<CurrencyInput
						defaultValue={filled ? 5_600_000 : undefined}
						name="amount"
						variant="brl"
					/>
				</Form.Field>
				<Form.Field
					description="When you expect the contract to be signed."
					label="Close date"
				>
					<DateInput
						defaultValue={filled ? new Date(2026, 9, 8) : undefined}
						name="closeDate"
					/>
				</Form.Field>
			</Grid>
			<Grid
				columns={2}
				gap="md"
			>
				<Form.Field
					label={{
						content: 'Stage',
						required: true,
					}}
				>
					<Select
						clearable={false}
						defaultValue="prospecting"
						mode="single"
						optionLabel="label"
						options={STAGES}
						optionValue="id"
					/>
				</Form.Field>
				<Form.Field label="Owner">
					<Select
						clearable={false}
						defaultValue={ME.name}
						mode="single"
						optionLabel="name"
						options={OWNERS}
						optionValue="name"
					/>
				</Form.Field>
			</Grid>
			<Form.Field
				description="Visible to everyone who can see the deal."
				label="Description"
			>
				<Textarea
					defaultValue={
						filled
							? 'Rollout to 40 new stores opening in Q4, billed per store.'
							: undefined
					}
					maxLength={500}
					name="description"
					placeholder="40 new stores opening in Q4, billed per store."
					rows={3}
				/>
			</Form.Field>
		</Form.FieldGroup>
	)
}

/** The deal step of a lead conversion: the lead already filled it in. */
function ConvertedDealFields() {
	const [deal, setDeal] = useState(FILLED_DEAL)

	return (
		<DealFields
			deal={deal}
			filled
			onChange={setDeal}
		/>
	)
}

/** The list behind an overlay, as the Deals page draws it. */
function DealsBackdrop() {
	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<DealsHeader display="table" />
				<Page.Toolbar>
					<StageTabs counts={DEAL_STAGE_COUNTS} />
				</Page.Toolbar>
				<Page.Content>
					<DealsTable
						outcome={{
							data: DEALS,
							refreshing: false,
							retry: () => undefined,
							status: 'success',
						}}
						total={DEAL_STAGE_COUNTS.total}
					/>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/** Success creates something visible: say so, and land on it. */
function dealCreated() {
	toast.success('Deal created', {
		description: 'It opens on its record page.',
	})
}

/* ─── Panel ─────────────────────────────────────────────────────────────── */

function PanelForm() {
	const [open, setOpen] = useState(true)
	const [deal, setDeal] = useState(EMPTY_DEAL)
	const reason = dealReason(deal)

	return (
		<Sheet
			onChange={setOpen}
			open={open}
			side="right"
			size="lg"
		>
			<Sheet.Header
				bordered
				closable
			>
				<Sheet.Header.Title>New deal</Sheet.Header.Title>
				<Sheet.Header.Description>
					One sale in progress: who is buying, what, and by when.
				</Sheet.Header.Description>
			</Sheet.Header>
			<Sheet.Body>
				<Form
					id="new-deal"
					onSubmit={(event) => {
						event.preventDefault()
						if (reason) {
							return
						}
						setOpen(false)
						dealCreated()
					}}
				>
					<DealFields
						deal={deal}
						onChange={setDeal}
					/>
				</Form>
			</Sheet.Body>
			<Sheet.Footer bordered>
				<FooterActions>
					<Button
						onClick={() => setOpen(false)}
						variant="ghost"
					>
						Cancel
					</Button>
					<Button
						disabledReason={reason}
						variant="outline"
					>
						Create and add another
					</Button>
					<Button
						disabledReason={reason}
						form="new-deal"
						type="submit"
					>
						Create deal
					</Button>
				</FooterActions>
			</Sheet.Footer>
		</Sheet>
	)
}

/* ─── Modal ─────────────────────────────────────────────────────────────── */

function ModalForm() {
	const [open, setOpen] = useState(true)

	return (
		<Modal
			onChange={setOpen}
			open={open}
			size="md"
		>
			<Modal.Header
				bordered
				closable
			>
				<Modal.Header.Title>Log a call</Modal.Header.Title>
				<Modal.Header.Description>
					Globex — fleet expansion · Helena Prado
				</Modal.Header.Description>
			</Modal.Header>
			<Modal.Body>
				<Form
					id="log-call"
					onSubmit={(event) => {
						event.preventDefault()
						setOpen(false)
						toast.success('Call logged', {
							description: 'It is on the Globex deal’s timeline.',
						})
					}}
				>
					<Form.FieldGroup>
						<Form.Field label="Outcome">
							<Radio.Group
								ariaLabel="Outcome"
								defaultValue="connected"
								items={[
									{
										label: 'Connected',
										value: 'connected',
									},
									{
										label: 'Left voicemail',
										value: 'voicemail',
									},
									{
										label: 'No answer',
										value: 'no_answer',
									},
								]}
								variant="horizontal"
							/>
						</Form.Field>
						<Form.Field label="Notes">
							<Textarea
								name="notes"
								placeholder="What was said, and what happens next?"
								rows={3}
							/>
						</Form.Field>
					</Form.FieldGroup>
				</Form>
			</Modal.Body>
			<Modal.Footer bordered>
				<FooterActions>
					<Button
						onClick={() => setOpen(false)}
						variant="ghost"
					>
						Cancel
					</Button>
					<Button
						form="log-call"
						type="submit"
					>
						Log call
					</Button>
				</FooterActions>
			</Modal.Footer>
		</Modal>
	)
}

/* ─── Confirm (danger) ──────────────────────────────────────────────────── */

/**
 * Deleting a deal reaches its activities, tasks and files, so the question
 * is the shared impact confirmation: what goes, what stays, and a statement
 * to tick before the red button unlocks.
 */
function DangerConfirm() {
	const [open, setOpen] = useState(true)

	return (
		<DeleteDealConfirm
			deal={DELETABLE}
			onClose={() => setOpen(false)}
			open={open}
		/>
	)
}

/* ─── Steppers ──────────────────────────────────────────────────────────── */

/**
 * A stepper's way back: on the first step there is nothing to go back to, so
 * it is Cancel and leaves the flow; after that it is Back.
 */
function BackOrCancel({
	active,
	onBack,
	onCancel,
}: {
	active: number
	onBack: () => void
	onCancel: () => void
}) {
	return active === 0 ? (
		<Button
			onClick={onCancel}
			variant="ghost"
		>
			Cancel
		</Button>
	) : (
		<Button
			onClick={onBack}
			variant="outline"
		>
			Back
		</Button>
	)
}

function PanelStepper() {
	const [open, setOpen] = useState(true)
	const [active, setActive] = useState(1)
	const total = 3
	const last = active === total - 1

	return (
		<Sheet
			onChange={setOpen}
			open={open}
			side="right"
			size="lg"
		>
			<Sheet.Header
				bordered
				closable
			>
				<Sheet.Header.Title>Convert lead</Sheet.Header.Title>
				<Sheet.Header.Description>
					Juliana Freitas · Wayne Varejo
				</Sheet.Header.Description>
			</Sheet.Header>
			<Sheet.Body>
				<Stepper
					active={active}
					onActiveChange={setActive}
					size="sm"
				>
					<Stepper.Step label="Company">
						<Form>
							<Form.FieldGroup>
								<Form.Field
									label={{
										content: 'Company',
										required: true,
									}}
								>
									<Input defaultValue="Wayne Varejo" />
								</Form.Field>
								<Form.Field label="Website">
									<Input
										defaultValue="wayne.example"
										placeholder="company.example"
									/>
								</Form.Field>
							</Form.FieldGroup>
						</Form>
					</Stepper.Step>
					<Stepper.Step label="Contact">
						<Form>
							<Form.FieldGroup>
								<Grid
									columns={2}
									gap="md"
								>
									<Form.Field label="First name">
										<Input defaultValue="Juliana" />
									</Form.Field>
									<Form.Field label="Last name">
										<Input defaultValue="Freitas" />
									</Form.Field>
								</Grid>
								<Form.Field
									label={{
										content: 'Email',
										required: true,
									}}
								>
									<Input
										autoComplete="email"
										defaultValue="juliana.freitas@wayne.example"
										inputMode="email"
									/>
								</Form.Field>
								<Form.Field label="Job title">
									<Input defaultValue="Expansion director" />
								</Form.Field>
								<Form.Field
									description="A contact with this email already exists; converting links the lead to it."
									label="Match"
								>
									<Radio.Group
										ariaLabel="Match"
										bordered
										defaultValue="existing"
										items={[
											{
												description: 'Created on 12 Aug by Diego Almeida',
												label: 'Use the existing contact',
												value: 'existing',
											},
											{
												label: 'Create a new contact',
												value: 'new',
											},
										]}
									/>
								</Form.Field>
							</Form.FieldGroup>
						</Form>
					</Stepper.Step>
					<Stepper.Step label="Deal">
						<Form>
							<ConvertedDealFields />
						</Form>
					</Stepper.Step>
				</Stepper>
			</Sheet.Body>
			<Sheet.Footer bordered>
				<Flex
					align="center"
					block
					gap="sm"
					justify="between"
				>
					<Typography
						size="sm"
						variant="muted"
					>
						Step {active + 1} of {total}
					</Typography>
					<Flex
						align="center"
						gap="sm"
					>
						<BackOrCancel
							active={active}
							onBack={() => setActive(active - 1)}
							onCancel={() => setOpen(false)}
						/>
						<Button
							onClick={() => {
								if (last) {
									setOpen(false)
									toast.success('Lead converted', {
										description: 'The deal opens on its record page.',
									})
									return
								}
								setActive(active + 1)
							}}
						>
							{last ? 'Convert' : 'Next'}
						</Button>
					</Flex>
				</Flex>
			</Sheet.Footer>
		</Sheet>
	)
}

/**
 * Skipping a column is a choice in the list, not an empty Select: every column
 * says what happens to it, so the mapping Select is never cleared.
 */
const DONT_IMPORT = 'Don’t import'

const IMPORT_FILE = 'contacts-september.csv'

/** The file's rows, as the upload read them. */
const IMPORT_ROWS = 48

const MAPPING = [
	{
		column: 'Given name',
		id: 'm1',
		property: 'First name',
		sample: 'Rafael',
	},
	{
		column: 'Surname',
		id: 'm2',
		property: 'First name',
		sample: 'Menezes',
	},
	{
		column: 'Email',
		id: 'm3',
		property: 'Email',
		sample: 'rafael@northwind.example',
	},
	{
		column: 'Company',
		id: 'm4',
		property: 'Company',
		sample: 'Northwind Logistics',
	},
	{
		column: 'Job title',
		id: 'm5',
		property: DONT_IMPORT,
		sample: 'Head of operations',
	},
]

const PROPERTIES = [
	'First name',
	'Last name',
	'Email',
	'Company',
	'Job title',
	'Phone',
	DONT_IMPORT,
].map((name) => ({
	name,
}))

/**
 * The properties two or more columns are mapped to. Don't import is not a
 * property, so any number of columns may skip.
 */
function clashesOf(mapping: Record<string, string>): string[] {
	const used = Object.values(mapping).filter((name) => name !== DONT_IMPORT)

	return [
		...new Set(used.filter((name, index) => used.indexOf(name) !== index)),
	]
}

/** The import's steps, in order, as the rail lists them. */
const IMPORT_STEPS = [
	{
		description: 'CSV or XLSX',
		label: 'Upload',
	},
	{
		description: 'Columns to properties',
		label: 'Map fields',
	},
	{
		description: 'Put them in a list',
		label: 'Tag',
	},
	{
		description: 'Check and import',
		label: 'Review',
	},
]

/**
 * A long flow in a tall modal: the steps run down a rail on the left, the
 * open step fills the pane, and the footer carries the progress along its top
 * edge. Map fields has an error — two columns go to First name — and
 * Continue is inert, saying why, until a Select resolves the clash. Tag is
 * optional.
 */
function ModalStepper() {
	const [open, setOpen] = useState(true)
	const [active, setActive] = useState(1)
	const [mapping, setMapping] = useState<Record<string, string>>(() =>
		Object.fromEntries(
			MAPPING.map((row) => [
				row.id,
				row.property,
			]),
		),
	)
	const total = IMPORT_STEPS.length
	const last = active === total - 1
	const clashes = clashesOf(mapping)
	const stepError = (index: number) => index === 1 && clashes.length > 0
	const contacts = plural(IMPORT_ROWS, {
		one: '# contact',
		other: '# contacts',
	})

	return (
		<Modal
			height="tall"
			onChange={setOpen}
			open={open}
			size="2xl"
		>
			<Modal.Rail title="Import contacts">
				<Stepper
					active={active}
					allowNextStepsSelect
					onActiveChange={setActive}
					orientation="vertical"
					size="sm"
				>
					{IMPORT_STEPS.map((step, index) => (
						<Stepper.Step
							description={step.description}
							error={stepError(index)}
							key={step.label}
							label={step.label}
							optional={index === 2}
						/>
					))}
				</Stepper>
			</Modal.Rail>
			<Modal.Header
				bordered
				closable
			>
				<Modal.Header.Title>{IMPORT_STEPS[active]?.label}</Modal.Header.Title>
				<Modal.Header.Description>
					Step {active + 1} of {total} · {IMPORT_FILE}
				</Modal.Header.Description>
			</Modal.Header>
			<Modal.Body>
				{active === 0 ? (
					<Typography size="sm">
						{IMPORT_FILE} ·{' '}
						{plural(IMPORT_ROWS, {
							one: '# row',
							other: '# rows',
						})}
					</Typography>
				) : null}
				{active === 1 ? (
					<Flex
						align="stretch"
						direction="column"
						gap="sm"
					>
						{clashes.length > 0 && (
							<Alert variant="destructive">
								<Alert.Icon>
									<CircleAlertIcon size={16} />
								</Alert.Icon>
								<Alert.Title>
									Two columns go to {clashes.join(', ')}
								</Alert.Title>
								<Alert.Description>
									Pick another property for one of them, or don’t import it.
								</Alert.Description>
							</Alert>
						)}
						<Table
							columns={[
								{
									key: 'column',
									label: 'Column in file',
									sticky: 'left',
									width: 160,
								},
								{
									key: 'sample',
									label: 'Sample value',
									selector: (row) => (
										<Typography
											size="sm"
											truncate
											variant="muted"
										>
											{row.sample}
										</Typography>
									),
									width: 180,
								},
								{
									key: 'property',
									label: 'Acme property',
									selector: (row) => (
										<Select
											ariaLabel={`Acme property for ${row.column}`}
											clearable={false}
											mode="single"
											onChange={(property) => {
												if (property) {
													setMapping((current) => ({
														...current,
														[row.id]: property,
													}))
												}
											}}
											optionLabel="name"
											options={PROPERTIES}
											optionValue="name"
											size="sm"
											value={mapping[row.id]}
										/>
									),
									width: 220,
								},
							]}
							density="compact"
							itemKey="id"
							items={MAPPING}
							// The widths summed: on a narrow pane it scrolls, never crushed.
							layoutWidth={160 + 180 + 220}
							rowName={(row) => row.column}
						/>
					</Flex>
				) : null}
				{active === 2 ? (
					<Form>
						<Form.Field
							description="A list makes the import easy to find later."
							label={{
								content: 'Add to list',
								optional: true,
							}}
						>
							<Input placeholder="Webinar: logistics 2026" />
						</Form.Field>
					</Form>
				) : null}
				{active === 3 ? (
					<Typography size="sm">
						{contacts} will be created from {IMPORT_FILE}.
					</Typography>
				) : null}
			</Modal.Body>
			<Modal.Footer
				bordered
				progress={(active + 1) / total}
			>
				<FooterActions>
					<BackOrCancel
						active={active}
						onBack={() => setActive(active - 1)}
						onCancel={() => setOpen(false)}
					/>
					<Button
						disabledReason={
							stepError(active)
								? 'Map each column to a different property to continue.'
								: undefined
						}
						onClick={() => {
							if (last) {
								setOpen(false)
								toast.success('Import started', {
									description: `${contacts} land in Contacts in a minute.`,
								})
								return
							}
							setActive(active + 1)
						}}
					>
						{last ? `Import ${contacts}` : 'Continue'}
					</Button>
				</FooterActions>
			</Modal.Footer>
		</Modal>
	)
}

/* ─── Page ──────────────────────────────────────────────────────────────── */

/**
 * A form as a page: one narrow column, a link back to the list above the
 * title, and Cancel and Create at the end on the right. `serverError` is the
 * same page after the save failed: the dictionary's sentence above the
 * fields (FRM-9), everything typed still in them, and Try again — the save
 * re-sent with the same idempotency key.
 */
function PageForm({ serverError = false }: { serverError?: boolean }) {
	const [deal, setDeal] = useState(serverError ? FILLED_DEAL : EMPTY_DEAL)
	// A long form keeps Create enabled and checks on submit: every error at
	// once under its field, the first one focused; after that each clears as
	// it is fixed.
	const [sent, setSent] = useState(false)
	const errors = sent ? dealErrors(deal) : undefined

	return (
		<Layout.Content maxWidth="lg">
			<Page width="form">
				<Page.Header
					back={{
						href: '#deals',
						label: 'Deals',
					}}
					description="One sale in progress: who is buying, what, and by when."
					title="New deal"
				/>
				<Page.Content>
					<Form
						id="deal-page"
						onSubmit={(event) => {
							event.preventDefault()
							const found = dealErrors(deal)
							setSent(true)
							if (found.name || found.company) {
								document
									.getElementById(found.name ? 'deal-name' : 'deal-company')
									?.focus()
								return
							}
							dealCreated()
						}}
					>
						{serverError && (
							<Alert variant="destructive">
								<Alert.Icon>
									<CircleAlertIcon size={16} />
								</Alert.Icon>
								<Alert.Title>The deal was not saved</Alert.Title>
								<Alert.Description>
									The CRM did not answer in time. What you typed is still here;
									try again in a moment.
								</Alert.Description>
								<Alert.Action>
									<Button
										form="deal-page"
										leftSection={<RotateCwIcon size={14} />}
										size="sm"
										type="submit"
										variant="outline"
									>
										Try again
									</Button>
								</Alert.Action>
							</Alert>
						)}
						<Card>
							<Card.Header bordered>
								<Card.Title headingLevel={2}>Deal information</Card.Title>
							</Card.Header>
							<Card.Content>
								<DealFields
									deal={deal}
									errors={errors}
									filled={serverError}
									onChange={setDeal}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Header bordered>
								<Card.Title headingLevel={2}>Line items</Card.Title>
								<Card.Description>
									The amount is recalculated from them.
								</Card.Description>
							</Card.Header>
							<Card.Content>
								<Grid
									columns={2}
									gap="md"
								>
									<Form.Field label="Product">
										<Input
											defaultValue={
												serverError ? 'Store licence, annual' : undefined
											}
											placeholder="Store licence, annual"
										/>
									</Form.Field>
									<Form.Field label="Quantity">
										<Input
											defaultValue={serverError ? '40' : undefined}
											inputMode="numeric"
											placeholder="40"
										/>
									</Form.Field>
								</Grid>
							</Card.Content>
						</Card>
						<Flex
							align="center"
							gap="sm"
							justify="end"
						>
							<Button
								href="#deals"
								variant="ghost"
							>
								Cancel
							</Button>
							<Button type="submit">Create deal</Button>
						</Flex>
					</Form>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

export function Forms({ variant }: { variant: FormsVariant }) {
	if (variant === 'page' || variant === 'page-server-error') {
		return (
			<CrmShell active="deals">
				<PageForm serverError={variant === 'page-server-error'} />
			</CrmShell>
		)
	}

	return (
		<CrmShell active="deals">
			<DealsBackdrop />
			{variant === 'panel' && <PanelForm />}
			{variant === 'modal' && <ModalForm />}
			{variant === 'confirm-danger' && <DangerConfirm />}
			{variant === 'panel-stepper' && <PanelStepper />}
			{variant === 'modal-stepper' && <ModalStepper />}
		</CrmShell>
	)
}
