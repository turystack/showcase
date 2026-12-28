import { createFileRoute } from '@tanstack/react-router'
import type { ModalProps } from '@turystack/react-ui'
import { Button, Modal, Stepper, Tabs } from '@turystack/react-ui'
import { Bell, CreditCard, UserRound, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

type ModalSize = NonNullable<ModalProps['size']>

type ModalHeight = NonNullable<ModalProps['height']>

/**
 * Props read from `react-ui/src/components/modal/modal.types.ts` and the
 * `defaultVariants` in `modal.tsx`.
 */
const modalProps = [
	{
		default: 'undefined',
		description: 'Controlled open state; there is no defaultOpen.',
		name: 'open',
		type: 'boolean',
	},
	{
		description: 'Fires on open/close requests: backdrop, Escape, close.',
		name: 'onChange',
		type: '(open: boolean) => void',
	},
	{
		default: '"md"',
		description: 'Max width of the popup; "full" fills the viewport.',
		name: 'size',
		type: '"sm" | "md" | "lg" | "xl" | "2xl" | "full"',
	},
	{
		default: '"auto"',
		description: 'Popup height; "tall" is 85vh, "full" the viewport.',
		name: 'height',
		type: '"auto" | "tall" | "full"',
	},
]

const modalRailGroupProps = [
	{
		description: 'Visible heading that names the group of rail items.',
		name: 'label',
		required: true,
		type: 'ReactNode',
	},
]

const modalRailProps = [
	{
		description: 'Heading at the top of the rail.',
		name: 'title',
		type: 'ReactNode',
	},
	{
		default: '"start"',
		description: 'Edge the rail sits on, beside the pane.',
		name: 'side',
		type: '"start" | "end"',
	},
	{
		description: 'A vertical Stepper or a list of ghost Buttons.',
		name: 'children',
		type: 'ReactNode',
	},
]

const modalHeaderProps = [
	{
		default: 'false',
		description: 'Adds a close button on the right of the header.',
		name: 'closable',
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Adds a rule under the header and tightens body padding.',
		name: 'bordered',
		type: 'boolean',
	},
]

const modalFooterProps = [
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

const emptyProps: never[] = []

const usageCode = `import { Button, Modal } from '@turystack/react-ui'
import { useState } from 'react'

const [open, setOpen] = useState(false)

<Button onClick={() => setOpen(true)}>Edit profile</Button>

<Modal onChange={setOpen} open={open} size="md">
  <Modal.Header bordered closable>
    <Modal.Header.Title>Edit profile</Modal.Header.Title>
    <Modal.Header.Description>
      Update the name teammates see.
    </Modal.Header.Description>
  </Modal.Header>
  <Modal.Body>
    …form fields…
  </Modal.Body>
  <Modal.Footer bordered>
    <Button onClick={() => setOpen(false)}>Save</Button>
    <Button onClick={() => setOpen(false)} variant="outline">
      Cancel
    </Button>
  </Modal.Footer>
</Modal>`

const SIZES: ModalSize[] = [
	'sm',
	'md',
	'lg',
	'xl',
	'2xl',
	'full',
]

function SizeGallery() {
	// The size is kept after closing so the popup does not resize halfway
	// through its own exit animation.
	const [size, setSize] = useState<ModalSize>('md')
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
			<Modal
				onChange={setOpen}
				open={open}
				size={size}
			>
				<Modal.Header
					bordered
					closable
				>
					<Modal.Header.Title>size="{size}"</Modal.Header.Title>
					<Modal.Header.Description>
						Escape, the backdrop and the close button all report the same thing.
					</Modal.Header.Description>
				</Modal.Header>
				<Modal.Body>
					<p className="text-muted-foreground text-sm">
						Every size but <code>full</code> is a max-width on a centred popup
						capped at 90vh. <code>full</code> drops the centring and the
						rounding and takes the whole viewport.
					</p>
				</Modal.Body>
				<Modal.Footer bordered>
					<Button onClick={() => setOpen(false)}>Close</Button>
				</Modal.Footer>
			</Modal>
		</div>
	)
}

const wizardCode = `<Modal height="tall" onChange={setOpen} open={open} size="2xl">
  <Modal.Rail title="New client">
    <Stepper active={step} onActiveChange={setStep} orientation="vertical">
      <Stepper.Step description="Name and document" label="Details" />
      <Stepper.Step error={addressInvalid} label="Address" />
      <Stepper.Step label="Notes" optional />
    </Stepper>
  </Modal.Rail>
  <Modal.Header bordered closable>
    <Modal.Header.Title>Address</Modal.Header.Title>
  </Modal.Header>
  <Modal.Body>…</Modal.Body>
  <Modal.Footer bordered progress={(step + 1) / 3}>
    <Button onClick={next}>Continue</Button>
    <Button onClick={back} variant="outline">Back</Button>
  </Modal.Footer>
</Modal>`

const settingsCode = `<Modal height="tall" onChange={setOpen} open={open} size="xl">
  <Modal.Rail title="Settings">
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
  </Modal.Rail>
  <Modal.Header bordered closable>
    <Modal.Header.Title>{active.label}</Modal.Header.Title>
    <Modal.Header.Description>{active.description}</Modal.Header.Description>
  </Modal.Header>
  <Modal.Body>{panels[section]}</Modal.Body>
</Modal>`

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

function WizardModal() {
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
			<Modal
				height="tall"
				onChange={setOpen}
				open={open}
				size="2xl"
			>
				<Modal.Rail title="New client">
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
				</Modal.Rail>
				<Modal.Header
					bordered
					closable
				>
					<Modal.Header.Title>{current.title}</Modal.Header.Title>
					<Modal.Header.Description>
						Step {step + 1} of {WIZARD_STEPS.length}
					</Modal.Header.Description>
				</Modal.Header>
				<Modal.Body>
					<div className="space-y-3 text-muted-foreground text-sm">
						{Array.from({
							length: 18,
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
				</Modal.Body>
				<Modal.Footer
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
				</Modal.Footer>
			</Modal>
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

function SettingsModal({ side }: { side: 'start' | 'end' }) {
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
			<Modal
				height="tall"
				onChange={setOpen}
				open={open}
				size="xl"
			>
				<Modal.Rail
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
				</Modal.Rail>
				<Modal.Header
					bordered
					closable
				>
					<Modal.Header.Title>{active.label}</Modal.Header.Title>
					<Modal.Header.Description>
						{active.description}
					</Modal.Header.Description>
				</Modal.Header>
				<Modal.Body>
					<p className="text-muted-foreground text-sm">{active.body}</p>
				</Modal.Body>
			</Modal>
		</>
	)
}

const HEIGHTS: ModalHeight[] = [
	'auto',
	'tall',
	'full',
]

function HeightGallery() {
	const [height, setHeight] = useState<ModalHeight>('auto')
	const [open, setOpen] = useState(false)

	return (
		<div className="flex flex-wrap items-center justify-center gap-3">
			{HEIGHTS.map((value) => (
				<Button
					key={value}
					onClick={() => {
						setHeight(value)
						setOpen(true)
					}}
					variant="outline"
				>
					{value}
				</Button>
			))}
			<Modal
				height={height}
				onChange={setOpen}
				open={open}
			>
				<Modal.Header
					bordered
					closable
				>
					<Modal.Header.Title>height="{height}"</Modal.Header.Title>
				</Modal.Header>
				<Modal.Body>
					<p className="text-muted-foreground text-sm">
						auto grows with the content up to 90vh; tall and full hold their
						height whatever the body holds.
					</p>
				</Modal.Body>
				<Modal.Footer bordered>
					<Button onClick={() => setOpen(false)}>Close</Button>
				</Modal.Footer>
			</Modal>
		</div>
	)
}

function PlainModal() {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button onClick={() => setOpen(true)}>Open a bare modal</Button>
			<Modal
				onChange={setOpen}
				open={open}
			>
				<Modal.Body>
					<p className="text-sm">
						A body on its own. No header means the dialog has no accessible name
						— press Escape or click the backdrop to leave.
					</p>
				</Modal.Body>
			</Modal>
		</>
	)
}

function BorderedModal({ bordered }: { bordered: boolean }) {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				{bordered ? 'bordered' : 'not bordered'}
			</Button>
			<Modal
				onChange={setOpen}
				open={open}
			>
				<Modal.Header
					bordered={bordered}
					closable
				>
					<Modal.Header.Title>Delete workspace</Modal.Header.Title>
					<Modal.Header.Description>
						Everything in it goes with it.
					</Modal.Header.Description>
				</Modal.Header>
				<Modal.Body>
					<p className="text-muted-foreground text-sm">
						With <code>bordered</code>, rules split header, body and footer into
						bands.
					</p>
				</Modal.Body>
				<Modal.Footer bordered={bordered}>
					<Button
						onClick={() => setOpen(false)}
						variant="destructive"
					>
						Delete
					</Button>
					<Button
						onClick={() => setOpen(false)}
						variant="outline"
					>
						Cancel
					</Button>
				</Modal.Footer>
			</Modal>
		</>
	)
}

function ClosableModal({ closable }: { closable: boolean }) {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				{closable ? 'closable header' : 'header without a close button'}
			</Button>
			<Modal
				onChange={setOpen}
				open={open}
				size="sm"
			>
				<Modal.Header closable={closable}>
					<Modal.Header.Title>Session expiring</Modal.Header.Title>
				</Modal.Header>
				<Modal.Body>
					<p className="text-muted-foreground text-sm">
						{closable
							? 'The × in the corner closes the dialog through onChange.'
							: 'No × — Escape and the backdrop are the only ways out.'}
					</p>
				</Modal.Body>
			</Modal>
		</>
	)
}

function ScrollingModal() {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="secondary"
			>
				Open a long modal
			</Button>
			<Modal
				onChange={setOpen}
				open={open}
			>
				<Modal.Header
					bordered
					closable
				>
					<Modal.Header.Title>Terms</Modal.Header.Title>
				</Modal.Header>
				<Modal.Body>
					<div className="space-y-3 text-muted-foreground text-sm">
						{Array.from({
							length: 24,
						}).map((_, index) => (
							<p
								// biome-ignore lint/suspicious/noArrayIndexKey: fixed-length filler
								key={index}
							>
								Paragraph {index + 1}. The popup is capped at 90vh and the body
								is the only part that scrolls, so the header and the footer stay
								put.
							</p>
						))}
					</div>
				</Modal.Body>
				<Modal.Footer bordered>
					<Button onClick={() => setOpen(false)}>Accept</Button>
				</Modal.Footer>
			</Modal>
		</>
	)
}

const tabsCode = `<Modal height="tall" onChange={setOpen} open={open} size="lg">
  <Modal.Header bordered closable>
    <Modal.Header.Title>Plan and billing</Modal.Header.Title>
    <Modal.Header.Description>Your plan and what it cost.</Modal.Header.Description>
  </Modal.Header>
  <Modal.Body>
    <Tabs block defaultValue="overview">
      <Modal.Tabs>
        <Tabs.List ariaLabel="Plan and billing">
          <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
          <Tabs.Trigger value="invoices">Invoices</Tabs.Trigger>
        </Tabs.List>
      </Modal.Tabs>
      <Tabs.Content value="overview">…</Tabs.Content>
      <Tabs.Content value="invoices">…</Tabs.Content>
    </Tabs>
  </Modal.Body>
</Modal>`

function TabbedModal() {
	const [open, setOpen] = useState(false)

	return (
		<>
			<Button
				onClick={() => setOpen(true)}
				variant="outline"
			>
				Open with tabs
			</Button>
			<Modal
				height="tall"
				onChange={setOpen}
				open={open}
				size="lg"
			>
				<Modal.Header
					bordered
					closable
				>
					<Modal.Header.Title>Plan and billing</Modal.Header.Title>
					<Modal.Header.Description>
						Your plan and what it cost.
					</Modal.Header.Description>
				</Modal.Header>
				<Modal.Body>
					<Tabs
						block
						defaultValue="overview"
					>
						<Modal.Tabs>
							<Tabs.List ariaLabel="Plan and billing">
								<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
								<Tabs.Trigger
									count={24}
									value="invoices"
								>
									Invoices
								</Tabs.Trigger>
							</Tabs.List>
						</Modal.Tabs>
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
				</Modal.Body>
			</Modal>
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
					Modal
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					A centred dialog in six sizes and three heights, assembled from a
					header, a body, a footer and an optional rail.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<h3 className="font-medium text-sm">Modal</h3>
				<PropsTable props={modalProps} />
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
				<h3 className="font-medium text-sm">Modal.Header</h3>
				<PropsTable props={modalHeaderProps} />
				<h3 className="font-medium text-sm">Modal.Footer</h3>
				<PropsTable props={modalFooterProps} />
				<h3 className="font-medium text-sm">Modal.Rail</h3>
				<PropsTable props={modalRailProps} />
				<p className="max-w-prose text-muted-foreground text-sm">
					A 14rem column beside header, body and footer, with its own scroll. It
					renders what it is given; it never collapses.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					Opening, a settings rail focuses its current item; a wizard's Stepper
					rail focuses the body's first field.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					One rail, a direct child of Modal: a second one, or one in a Fragment,
					is not drawn and is reported on the console.
				</p>
				<h3 className="font-medium text-sm">Modal.Rail.Group</h3>
				<PropsTable props={modalRailGroupProps} />
				<h3 className="font-medium text-sm">Modal.Tabs</h3>
				<p className="max-w-prose text-muted-foreground text-sm">
					Takes only a Tabs.List, written beside its panels at any depth of the
					body. It is drawn in the header, under the title.
				</p>
				<h3 className="font-medium text-sm">
					Modal.Body · Modal.Header.Title · Modal.Header.Description
				</h3>
				<p className="max-w-prose text-muted-foreground text-sm">
					These take only children. Title and Description name the dialog;
					without them it opens unnamed.
				</p>
				<PropsTable props={emptyProps} />
			</section>

			<SlotsSection slug="modal" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Sizes</h2>
				<ComponentPreview title="All six sizes">
					<SizeGallery />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Heights</h2>
				<ComponentPreview title="auto, tall and full">
					<HeightGallery />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Tabs</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						Modal.Tabs
					</code>{' '}
					holds the tabs in the header while the panels scroll; the next panel
					opens at its top.
				</p>
				<ComponentPreview title="Tabs under the title, a long list below">
					<TabbedModal />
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
					on the footer. Address turns red once left unfinished.
				</p>
				<ComponentPreview title="Wizard: Stepper rail and footer progress">
					<WizardModal />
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
						<SettingsModal side="start" />
						<SettingsModal side="end" />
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
				<p className="max-w-prose text-muted-foreground text-sm">
					The footer lays its children out in reverse, so the first child you
					write ends up on the right. Put the primary action first.
				</p>
				<ComponentPreview title="Bordered and not">
					<div className="flex flex-wrap items-center justify-center gap-3">
						<BorderedModal bordered />
						<BorderedModal bordered={false} />
					</div>
				</ComponentPreview>
				<ComponentPreview title="Closable header">
					<div className="flex flex-wrap items-center justify-center gap-3">
						<ClosableModal closable />
						<ClosableModal closable={false} />
					</div>
				</ComponentPreview>
				<ComponentPreview title="Body only">
					<PlainModal />
				</ComponentPreview>
				<ComponentPreview title="A body that scrolls">
					<ScrollingModal />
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

export const Route = createFileRoute('/libs/react-ui/components/modal')({
	component: Page,
})
