import { createFileRoute } from '@tanstack/react-router'
import type { SheetSide, SheetSize } from '@turystack/react-ui'
import { Button, Sheet, Stepper, Tabs } from '@turystack/react-ui'
import { Bell, CreditCard, UserRound, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from `react-ui/src/components/sheet/sheet.types.ts` and the
 * `defaultVariants` plus compound variants in `sheet.tsx`.
 */
const sheetProps = [
	{
		default: 'undefined',
		description: 'Controlled open state; there is no defaultOpen.',
		name: 'open',
		type: 'boolean',
	},
	{
		default: '"right"',
		description: 'Which edge the panel is anchored to and slides in from.',
		name: 'side',
		type: '"top" | "right" | "bottom" | "left"',
	},
	{
		default: 'undefined',
		description: 'Side sheet max width; full covers the screen.',
		name: 'size',
		type: '"sm" | "md" | "lg" | "xl" | "2xl" | "full"',
	},
	{
		default: '"default"',
		description: 'default fills its edge; floating is an inset, rounded bar.',
		name: 'variant',
		type: '"default" | "floating"',
	},
	{
		default: '"auto"',
		description:
			'Floating side sheet: full runs the screen height at its size width.',
		name: 'height',
		type: '"auto" | "full"',
	},
	{
		default: 'false',
		description:
			'Side sheets: piles with the stacked ones around and inside it.',
		name: 'stacked',
		type: 'boolean',
	},
	{
		default: 'true',
		description: 'Traps focus with a backdrop; false leaves the page usable.',
		name: 'modal',
		type: 'boolean',
	},
	{
		default: 'true',
		description: 'Whether an outside press closes it; Escape always does.',
		name: 'dismissible',
		type: 'boolean',
	},
	{
		description: 'Fires on open/close requests: backdrop, Escape, close.',
		name: 'onChange',
		type: '(open: boolean) => void',
	},
]

const sheetHeaderProps = [
	{
		default: 'false',
		description: 'Adds a close button to the header’s top-right corner.',
		name: 'closable',
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Adds a bottom rule under the header.',
		name: 'bordered',
		type: 'boolean',
	},
]

const sheetBodyProps = [
	{
		description: 'Min height of the scroll area, e.g. for top/bottom sheets.',
		name: 'minHeight',
		type: 'string | number',
	},
]

const sheetFooterProps = [
	{
		default: 'false',
		description: 'Adds a top rule above the footer.',
		name: 'bordered',
		type: 'boolean',
	},
	{
		description: '0..1; a 3px bar on the top edge, as wide as the value.',
		name: 'progress',
		type: 'number',
	},
]

const sheetRailGroupProps = [
	{
		description: 'Visible heading that names the group of rail items.',
		name: 'label',
		required: true,
		type: 'ReactNode',
	},
]

const sheetRailProps = [
	{
		description: 'Heading at the top of the rail.',
		name: 'title',
		type: 'ReactNode',
	},
	{
		default: '"start"',
		description: 'Edge of the sheet the rail sits on, beside the pane.',
		name: 'side',
		type: '"start" | "end"',
	},
	{
		description: 'A vertical Stepper or a list of ghost Buttons.',
		name: 'children',
		type: 'ReactNode',
	},
]

const emptyProps: never[] = []

const usageCode = `import { Button, Sheet } from '@turystack/react-ui'
import { useState } from 'react'

const [open, setOpen] = useState(false)

<Button onClick={() => setOpen(true)}>Filters</Button>

<Sheet onChange={setOpen} open={open} side="right" size="md">
  <Sheet.Header bordered closable>
    <Sheet.Header.Title>Filters</Sheet.Header.Title>
    <Sheet.Header.Description>
      Narrow the result set.
    </Sheet.Header.Description>
  </Sheet.Header>
  <Sheet.Body>
    …filter controls…
  </Sheet.Body>
  <Sheet.Footer bordered>
    <Button onClick={() => setOpen(false)}>Apply</Button>
    <Button onClick={() => setOpen(false)} variant="outline">
      Reset
    </Button>
  </Sheet.Footer>
</Sheet>

// A bottom sheet needs a body height of its own
<Sheet onChange={setOpen} open={open} side="bottom">
  <Sheet.Body minHeight="18rem">…</Sheet.Body>
</Sheet>`

const SIDES: SheetSide[] = [
	'top',
	'right',
	'bottom',
	'left',
]

const SIZES: SheetSize[] = [
	'sm',
	'md',
	'lg',
	'xl',
	'2xl',
]

function SideGallery() {
	// The side is kept after closing so the panel does not jump to another edge
	// halfway through its own exit animation.
	const [side, setSide] = useState<SheetSide>('right')
	const [open, setOpen] = useState(false)

	return (
		<div className="flex flex-wrap items-center justify-center gap-3">
			{SIDES.map((value) => (
				<Button
					key={value}
					onClick={() => {
						setSide(value)
						setOpen(true)
					}}
					variant="outline"
				>
					{value}
				</Button>
			))}
			<Sheet
				onChange={setOpen}
				open={open}
				side={side}
			>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>side="{side}"</Sheet.Header.Title>
					<Sheet.Header.Description>
						Left and right fill the height; top and bottom are only as tall as
						their content.
					</Sheet.Header.Description>
				</Sheet.Header>
				<Sheet.Body>
					<p className="text-muted-foreground text-sm">
						The panel slides in from the edge it is anchored to, and the
						backdrop fades with it.
					</p>
				</Sheet.Body>
				<Sheet.Footer bordered>
					<Button onClick={() => setOpen(false)}>Close</Button>
				</Sheet.Footer>
			</Sheet>
		</div>
	)
}

function SizeGallery() {
	const [size, setSize] = useState<SheetSize>('sm')
	const [open, setOpen] = useState(false)

	return (
		<div className="flex flex-wrap items-center justify-center gap-3">
			{SIZES.map((value) => (
				<Button
					key={value}
					onClick={() => {
						setSize(value)
						setOpen(true)
					}}
					variant="outline"
				>
					{value}
				</Button>
			))}
			<Sheet
				onChange={setOpen}
				open={open}
				side="right"
				size={size}
			>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>size="{size}"</Sheet.Header.Title>
				</Sheet.Header>
				<Sheet.Body>
					<p className="text-muted-foreground text-sm">
						On a narrow viewport every size looks the same — 75% of the width.
						The cap only applies from the sm breakpoint up.
					</p>
				</Sheet.Body>
			</Sheet>
		</div>
	)
}

function SizeOnBottomSheet() {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				side="bottom" size="2xl"
			</Button>
			<Sheet
				onChange={setOpen}
				open={open}
				side="bottom"
				size="2xl"
			>
				<Sheet.Header closable>
					<Sheet.Header.Title>size does nothing here</Sheet.Header.Title>
				</Sheet.Header>
				<Sheet.Body minHeight="12rem">
					<p className="text-muted-foreground text-sm">
						size only applies to left and right; a top or bottom sheet spans the
						full width.
					</p>
				</Sheet.Body>
			</Sheet>
		</>
	)
}

function FloatingPanelSheet() {
	const [open, setOpen] = useState(false)
	const [related, setRelated] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				Open the record
			</Button>
			<Sheet
				height="full"
				onChange={setOpen}
				open={open}
				size="md"
				variant="floating"
			>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>Invoice 2184</Sheet.Header.Title>
				</Sheet.Header>
				<Sheet.Body>
					<Button
						onClick={() => setRelated(true)}
						variant="outline"
					>
						Open the customer on top
					</Button>
					<Sheet
						height="full"
						onChange={setRelated}
						open={related}
						size="md"
						variant="floating"
					>
						<Sheet.Header
							bordered
							closable
						>
							<Sheet.Header.Title>Alice Ramos</Sheet.Header.Title>
						</Sheet.Header>
						<Sheet.Body>
							<p className="text-muted-foreground text-sm">
								An outside press or Escape closes only this one.
							</p>
						</Sheet.Body>
					</Sheet>
				</Sheet.Body>
			</Sheet>
		</>
	)
}

const PILE: {
	name: string
	size: SheetSize
}[] = [
	{
		name: 'Order 1042',
		size: 'md',
	},
	{
		name: 'Alice Ramos',
		size: 'lg',
	},
	{
		name: 'Invoice 2184',
		size: 'md',
	},
]

function StackedPanel({
	level,
	onChange,
	open,
}: {
	level: number
	onChange: (open: boolean) => void
	open: boolean
}) {
	const [next, setNext] = useState(false)
	const above = PILE[level + 1]

	return (
		<Sheet
			height="full"
			onChange={onChange}
			open={open}
			size={PILE[level].size}
			stacked
			variant="floating"
		>
			<Sheet.Header
				bordered
				closable
			>
				<Sheet.Header.Title>{PILE[level].name}</Sheet.Header.Title>
			</Sheet.Header>
			<Sheet.Body>
				{above ? (
					<>
						<Button
							onClick={() => setNext(true)}
							variant="outline"
						>
							Open {above.name}
						</Button>
						<StackedPanel
							level={level + 1}
							onChange={setNext}
							open={next}
						/>
					</>
				) : (
					<p className="text-muted-foreground text-sm">
						Press an edge that shows, or Escape: only this one closes.
					</p>
				)}
			</Sheet.Body>
		</Sheet>
	)
}

function StackedSheets() {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				Open {PILE[0].name}
			</Button>
			<StackedPanel
				level={0}
				onChange={setOpen}
				open={open}
			/>
		</>
	)
}

const stackedCode = `<Sheet onChange={setOrder} open={order} stacked variant="floating">
  <Sheet.Body>
    …
    <Sheet onChange={setCustomer} open={customer} stacked variant="floating">
      …
    </Sheet>
  </Sheet.Body>
</Sheet>

// Sheets that cannot be nested: a page's own and the app shell's
<Sheet.Stack>
  <Page />
  <RecordPanels />
</Sheet.Stack>`

function FullMenuSheet() {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				Open the menu
			</Button>
			<Sheet
				onChange={setOpen}
				open={open}
				side="right"
				size="full"
			>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>Menu</Sheet.Header.Title>
				</Sheet.Header>
				<Sheet.Body>
					<div className="flex flex-col items-start gap-2">
						{[
							'Product',
							'Pricing',
							'Customers',
							'Sign in',
						].map((item) => (
							<Button
								key={item}
								size="lg"
								variant="link"
							>
								{item}
							</Button>
						))}
					</div>
				</Sheet.Body>
			</Sheet>
		</>
	)
}

function MinHeightSheet({ minHeight }: { minHeight?: string }) {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				{minHeight ? `minHeight="${minHeight}"` : 'no minHeight'}
			</Button>
			<Sheet
				onChange={setOpen}
				open={open}
				side="bottom"
			>
				<Sheet.Header closable>
					<Sheet.Header.Title>Quick actions</Sheet.Header.Title>
				</Sheet.Header>
				<Sheet.Body minHeight={minHeight}>
					<p className="text-muted-foreground text-sm">
						One short line of body copy.
					</p>
				</Sheet.Body>
			</Sheet>
		</>
	)
}

function SectionsSheet({ bordered }: { bordered: boolean }) {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				{bordered ? 'bordered' : 'not bordered'}
			</Button>
			<Sheet
				onChange={setOpen}
				open={open}
				size="md"
			>
				<Sheet.Header
					bordered={bordered}
					closable
				>
					<Sheet.Header.Title>Filters</Sheet.Header.Title>
					<Sheet.Header.Description>
						Narrow the result set.
					</Sheet.Header.Description>
				</Sheet.Header>
				<Sheet.Body>
					<div className="space-y-3 text-muted-foreground text-sm">
						{Array.from({
							length: 18,
						}).map((_, index) => (
							<p
								// biome-ignore lint/suspicious/noArrayIndexKey: fixed-length filler
								key={index}
							>
								Filter row {index + 1}. Only the body scrolls — the header and
								footer stay where they are.
							</p>
						))}
					</div>
				</Sheet.Body>
				<Sheet.Footer bordered={bordered}>
					<Button onClick={() => setOpen(false)}>Apply</Button>
					<Button
						onClick={() => setOpen(false)}
						variant="outline"
					>
						Reset
					</Button>
				</Sheet.Footer>
			</Sheet>
		</>
	)
}

const wizardCode = `<Sheet onChange={setOpen} open={open} size="lg">
  <Sheet.Rail title="New client">
    <Stepper active={step} onActiveChange={setStep} orientation="vertical">
      <Stepper.Step description="Name and document" label="Details" />
      <Stepper.Step error={addressInvalid} label="Address" />
      <Stepper.Step label="Notes" optional />
    </Stepper>
  </Sheet.Rail>
  <Sheet.Header bordered closable>
    <Sheet.Header.Title>Address</Sheet.Header.Title>
  </Sheet.Header>
  <Sheet.Body>…</Sheet.Body>
  <Sheet.Footer bordered progress={(step + 1) / 3}>
    <Button onClick={next}>Continue</Button>
    <Button onClick={back} variant="outline">Back</Button>
  </Sheet.Footer>
</Sheet>`

const settingsCode = `<Sheet onChange={setOpen} open={open} size="lg">
  <Sheet.Rail title="Settings">
    {SECTIONS.map(({ icon, id, label }) => (
      <Button
        block
        current={id === section ? 'page' : undefined}
        key={id}
        leftSection={icon}
        onClick={() => setSection(id)}
        variant="ghost"
      >
        {label}
      </Button>
    ))}
  </Sheet.Rail>
  <Sheet.Header bordered closable>
    <Sheet.Header.Title>{active.label}</Sheet.Header.Title>
    <Sheet.Header.Description>{active.description}</Sheet.Header.Description>
  </Sheet.Header>
  <Sheet.Body>{panels[section]}</Sheet.Body>
</Sheet>`

const WIZARD_STEPS = [
	{
		description: 'Name and document',
		label: 'Details',
		title: 'Client details',
	},
	{
		description: 'Where invoices go',
		label: 'Address',
		title: 'Billing address',
	},
	{
		label: 'Notes',
		optional: true,
		title: 'Internal notes',
	},
]

function WizardSheet() {
	const [open, setOpen] = useState(false)
	const [step, setStep] = useState(0)
	// Address is flagged once the user has been on it and moved away, the way
	// a real form marks a step whose validation failed.
	const [addressVisited, setAddressVisited] = useState(false)
	const current = WIZARD_STEPS[step] ?? WIZARD_STEPS[0]
	const isLast = step === WIZARD_STEPS.length - 1

	return (
		<>
			<Button onClick={() => setOpen(true)}>Open the wizard</Button>
			<Sheet
				onChange={setOpen}
				open={open}
				size="lg"
			>
				<Sheet.Rail title="New client">
					<Stepper
						active={step}
						onActiveChange={setStep}
						orientation="vertical"
					>
						{WIZARD_STEPS.map((item, index) => (
							<Stepper.Step
								description={item.description}
								error={index === 1 && addressVisited && step !== 1}
								key={item.label}
								label={item.label}
								optional={item.optional}
							/>
						))}
					</Stepper>
				</Sheet.Rail>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>{current.title}</Sheet.Header.Title>
					<Sheet.Header.Description>
						Step {step + 1} of {WIZARD_STEPS.length}
					</Sheet.Header.Description>
				</Sheet.Header>
				<Sheet.Body>
					<div className="space-y-3 text-muted-foreground text-sm">
						{Array.from({
							length: 24,
						}).map((_, index) => (
							<p
								// biome-ignore lint/suspicious/noArrayIndexKey: fixed-length filler
								key={index}
							>
								Field {index + 1}. Only the body scrolls; the rail, the header
								and the footer stay put.
							</p>
						))}
					</div>
				</Sheet.Body>
				<Sheet.Footer
					bordered
					progress={(step + 1) / WIZARD_STEPS.length}
				>
					<Button
						onClick={() => {
							if (step === 1) {
								setAddressVisited(true)
							}
							if (isLast) {
								setOpen(false)
								setStep(0)
								return
							}
							setStep(step + 1)
						}}
					>
						{isLast ? 'Create client' : 'Continue'}
					</Button>
					<Button
						disabled={step === 0}
						onClick={() => setStep(step - 1)}
						variant="outline"
					>
						Back
					</Button>
				</Sheet.Footer>
			</Sheet>
		</>
	)
}

type SettingsSection = 'billing' | 'notifications' | 'profile' | 'team'

const SETTINGS_SECTIONS: {
	body: string
	description: string
	icon: ReactNode
	id: SettingsSection
	label: string
}[] = [
	{
		body: 'Name, photo and the language the app speaks to you in.',
		description: 'The name and avatar teammates see.',
		icon: <UserRound />,
		id: 'profile',
		label: 'Profile',
	},
	{
		body: 'Invite people, change a role or revoke a pending invite.',
		description: 'Members, their roles and pending invites.',
		icon: <Users />,
		id: 'team',
		label: 'Team',
	},
	{
		body: 'Pick the events that email you, and who else gets them.',
		description: 'Which events send an email, and to whom.',
		icon: <Bell />,
		id: 'notifications',
		label: 'Notifications',
	},
	{
		body: 'Change the plan, download invoices or replace the card.',
		description: 'Plan, invoices and the card on file.',
		icon: <CreditCard />,
		id: 'billing',
		label: 'Billing',
	},
]

function SettingsSheet({ side }: { side: 'start' | 'end' }) {
	const [open, setOpen] = useState(false)
	const [section, setSection] = useState<SettingsSection>('profile')
	const active =
		SETTINGS_SECTIONS.find((candidate) => candidate.id === section) ??
		SETTINGS_SECTIONS[0]

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				{side === 'start' ? 'Rail at the start' : 'Rail at the end'}
			</Button>
			<Sheet
				onChange={setOpen}
				open={open}
				size="lg"
			>
				<Sheet.Rail
					side={side}
					title="Settings"
				>
					{SETTINGS_SECTIONS.map(({ icon, id, label }) => (
						<Button
							block
							current={id === section ? 'page' : undefined}
							key={id}
							leftSection={icon}
							onClick={() => setSection(id)}
							variant="ghost"
						>
							{label}
						</Button>
					))}
				</Sheet.Rail>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>{active.label}</Sheet.Header.Title>
					<Sheet.Header.Description>
						{active.description}
					</Sheet.Header.Description>
				</Sheet.Header>
				<Sheet.Body>
					<p className="text-muted-foreground text-sm">{active.body}</p>
				</Sheet.Body>
			</Sheet>
		</>
	)
}

const tabsCode = `<Sheet onChange={setOpen} open={open} size="lg">
  <Sheet.Header bordered closable>
    <Sheet.Header.Title>Plan and billing</Sheet.Header.Title>
    <Sheet.Header.Description>Your plan and what it cost.</Sheet.Header.Description>
  </Sheet.Header>
  <Sheet.Body>
    <Tabs block defaultValue="overview">
      <Sheet.Tabs>
        <Tabs.List ariaLabel="Plan and billing">
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="invoices">Invoices</Tabs.Trigger>
        </Tabs.List>
      </Sheet.Tabs>
      <Tabs.Content value="overview">…</Tabs.Content>
      <Tabs.Content value="invoices">…</Tabs.Content>
    </Tabs>
  </Sheet.Body>
</Sheet>`

function TabbedSheet() {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				Open with tabs
			</Button>
			<Sheet
				onChange={setOpen}
				open={open}
				size="lg"
			>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>Plan and billing</Sheet.Header.Title>
					<Sheet.Header.Description>
						Your plan and what it cost.
					</Sheet.Header.Description>
				</Sheet.Header>
				<Sheet.Body>
					<Tabs
						block
						defaultValue="overview"
					>
						<Sheet.Tabs>
							<Tabs.List ariaLabel="Plan and billing">
								<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
								<Tabs.Trigger
									count={24}
									value="invoices"
								>
									Invoices
								</Tabs.Trigger>
							</Tabs.List>
						</Sheet.Tabs>
						<Tabs.Content value="overview">
							<p className="text-muted-foreground">
								Team plan, renews on the 10th. Open Invoices and scroll: the
								tabs stay under the title.
							</p>
						</Tabs.Content>
						<Tabs.Content value="invoices">
							<ul className="divide-y">
								{Array.from({
									length: 24,
								}).map((_, index) => (
									<li
										className="flex justify-between py-3"
										// biome-ignore lint/suspicious/noArrayIndexKey: fixed-length filler
										key={index}
									>
										<span>Invoice {2184 - index * 13}</span>
										<span className="tabular-nums">$ 99.00</span>
									</li>
								))}
							</ul>
						</Tabs.Content>
					</Tabs>
				</Sheet.Body>
			</Sheet>
		</>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Overlays
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Sheet
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Modal's header / body / footer, anchored to a viewport edge.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<h3 className="font-medium text-sm">Sheet</h3>
				<PropsTable props={sheetProps} />
				<p className="max-w-prose text-muted-foreground text-sm">
					The backdrop is the shared{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						bg-overlay
					</code>{' '}
					scrim, blurred by{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						--overlay-blur
					</code>
					; theme it via{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						--overlay
					</code>
					.
				</p>
				<h3 className="font-medium text-sm">Sheet.Header</h3>
				<PropsTable props={sheetHeaderProps} />
				<h3 className="font-medium text-sm">Sheet.Body</h3>
				<PropsTable props={sheetBodyProps} />
				<h3 className="font-medium text-sm">Sheet.Footer</h3>
				<PropsTable props={sheetFooterProps} />
				<h3 className="font-medium text-sm">Sheet.Rail</h3>
				<PropsTable props={sheetRailProps} />
				<p className="max-w-prose text-muted-foreground text-sm">
					Modal's rail: a 14rem column beside header, body and footer. Pair it
					with size="lg" or wider so the pane keeps room.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					Opening, a settings rail focuses its current item; a wizard's Stepper
					rail focuses the body's first field.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					One rail, a direct child of Sheet: a second one, or one in a Fragment,
					is not drawn and is reported on the console.
				</p>
				<h3 className="font-medium text-sm">Sheet.Rail.Group</h3>
				<PropsTable props={sheetRailGroupProps} />
				<h3 className="font-medium text-sm">Sheet.Tabs</h3>
				<p className="max-w-prose text-muted-foreground text-sm">
					Takes only a Tabs.List, written beside its panels at any depth of the
					body. It is drawn in the header, under the title.
				</p>
				<h3 className="font-medium text-sm">
					Sheet.Header.Title · Sheet.Header.Description
				</h3>
				<p className="max-w-prose text-muted-foreground text-sm">
					Children only. They are what names and describes the dialog for
					assistive technology.
				</p>
				<PropsTable props={emptyProps} />
			</section>

			<SlotsSection slug="sheet" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Sides</h2>
				<ComponentPreview title="All four edges">
					<SideGallery />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Sizes</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						size
					</code>{' '}
					is a horizontal cap, so it is meaningful on a left or right sheet and
					inert on a top or bottom one — the type accepts it either way.
				</p>
				<ComponentPreview title="All five sizes, on the right">
					<SizeGallery />
				</ComponentPreview>
				<ComponentPreview title="size on a bottom sheet — accepted, ignored">
					<SizeOnBottomSheet />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						size="full"
					</code>{' '}
					covers the screen at every width — a landing page's menu on a phone.
				</p>
				<ComponentPreview title='size="full" — a landing nav menu'>
					<FullMenuSheet />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						height="full"
					</code>{' '}
					makes a floating side sheet a panel that keeps its size whatever it
					holds, and one opened over another closes on its own.
				</p>
				<ComponentPreview title='variant="floating" height="full" — a record over a record'>
					<FloatingPanelSheet />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Stacked</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					With{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						stacked
					</code>
					, a sheet inside another piles over it: the one below steps back and
					keeps 3rem of its edge in view, whatever their widths.
				</p>
				<ComponentPreview title="Three levels, two widths">
					<StackedSheets />
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					Only stacked sheets of one side pile; a Modal, a Confirm or a sheet
					without it in between starts a new pile.{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						Sheet.Stack
					</code>{' '}
					piles sheets that sit side by side, the last to open on top.
				</p>
				<CodeBlock
					code={stackedCode}
					filename="stacked.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Tabs</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						Sheet.Tabs
					</code>{' '}
					holds the tabs in the header while the panels scroll; the next panel
					opens at its top.
				</p>
				<ComponentPreview title="Tabs under the title, a long list below">
					<TabbedSheet />
				</ComponentPreview>
				<CodeBlock
					code={tabsCode}
					filename="tabs.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Rail</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A wizard puts a vertical Stepper in the rail and the step's progress
					on the footer. Only the body scrolls.
				</p>
				<ComponentPreview title="Wizard: Stepper rail and footer progress">
					<WizardSheet />
				</ComponentPreview>
				<CodeBlock
					code={wizardCode}
					filename="wizard.tsx"
					language="tsx"
				/>
				<p className="max-w-prose text-muted-foreground text-sm">
					Settings put ghost Buttons in the rail, the open one marked{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						current="page"
					</code>
					; the header names that section.
				</p>
				<ComponentPreview title="Settings: Button rail, start or end">
					<div className="flex flex-wrap items-center justify-center gap-3">
						<SettingsSheet side="start" />
						<SettingsSheet side="end" />
					</div>
				</ComponentPreview>
				<CodeBlock
					code={settingsCode}
					filename="settings.tsx"
					language="tsx"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Sections</h2>
				<ComponentPreview title="Bordered and not">
					<div className="flex flex-wrap items-center justify-center gap-3">
						<SectionsSheet bordered />
						<SectionsSheet bordered={false} />
					</div>
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					A top or bottom sheet is only as tall as what is inside it.{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						minHeight
					</code>{' '}
					on the body is how you stop a one-line sheet from being a sliver.
				</p>
				<ComponentPreview title="Body minHeight">
					<div className="flex flex-wrap items-center justify-center gap-3">
						<MinHeightSheet minHeight="16rem" />
						<MinHeightSheet />
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What onChange receives
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						onChange
					</code>{' '}
					is typed{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						(open: boolean) =&gt; void
					</code>{' '}
					and is called with exactly that.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute('/libs/react-ui/components/sheet')({
	component: Page,
})
