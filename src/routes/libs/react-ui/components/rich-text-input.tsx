import { createFileRoute } from '@tanstack/react-router'
import {
	Button,
	Form,
	Modal,
	RichText,
	RichTextInput,
} from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from
 * `react-ui/src/components/rich-text-input/rich-text-input.types.ts` and the
 * destructuring defaults in `rich-text-input.tsx`.
 */
const richTextInputProps = [
	{
		description: 'Controlled Markdown. null renders empty.',
		name: 'value',
		type: 'string | null',
	},
	{
		description: 'Initial Markdown when uncontrolled.',
		name: 'defaultValue',
		type: 'string | null',
	},
	{
		description: 'Fires with the Markdown when it changes, null when emptied.',
		name: 'onChange',
		type: '(value: string | null) => void',
	},
	{
		default: '6',
		description: 'Minimum visible lines; it grows from there, then scrolls.',
		name: 'rows',
		type: 'number',
	},
	{
		default: 'false',
		description: 'Takes the height left in a dialog, a form or a tab.',
		name: 'fill',
		type: 'boolean',
	},
	{
		default: '"md"',
		description: 'Text size and padding, as on Input.',
		name: 'size',
		type: '"sm" | "md" | "lg"',
	},
	{
		description: 'Hint shown while the text is empty.',
		name: 'placeholder',
		type: 'string',
	},
	{
		description: 'Language of the text, for the spelling checker.',
		name: 'lang',
		type: 'string',
	},
	{
		default: 'false',
		description: 'Shows the text without the toolbar; it can be copied.',
		name: 'readOnly',
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Blocks the text and the toolbar, and dims both.',
		name: 'disabled',
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Tells assistive technology the text is required.',
		name: 'required',
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Puts the cursor at the end of the text on mount.',
		name: 'autoFocus',
		type: 'boolean',
	},
	{
		description: 'Name of the text area, when no label is visible.',
		name: 'ariaLabel',
		type: 'string',
	},
	{
		description: 'Marks the field invalid; Form.Field does it with its error.',
		name: 'aria-invalid',
		type: 'boolean',
	},
	{
		description: 'Id(s) of the hint or error that describe the field.',
		name: 'aria-describedby',
		type: 'string',
	},
	{
		description: 'Id of the text area.',
		name: 'id',
		type: 'string',
	},
	{
		description: 'Submits the Markdown with a native form.',
		name: 'name',
		type: 'string',
	},
	{
		default: '"rich-text-input-content"',
		description: 'Testing handle on the text area.',
		name: 'data-testid',
		type: 'string',
	},
	{
		description: 'Fires when focus leaves the field, toolbar included.',
		name: 'onBlur',
		type: '() => void',
	},
	{
		description: 'Fires when focus enters the field.',
		name: 'onFocus',
		type: '() => void',
	},
	{
		description: 'Reaches focus(), for a form that goes to its first error.',
		name: 'ref',
		type: 'React.Ref<RichTextInputHandle>',
	},
]

const DESCRIPTION = `A canvas backpack for the *everyday*, with room for a **15-inch** laptop.

- Water-repellent outside
- Padded straps
- Two years of [warranty](https://example.com/warranty)`

const POLICY = `## Exchange policy

You have **30 days** from delivery to exchange a product.

1. Open the order and choose **Exchange**.
2. Hand the product in at any collection point.

> Gift cards cannot be exchanged.`

const usageCode = `import { Form, Modal, RichText, RichTextInput } from '@turystack/react-ui'

// The value is Markdown; RichText shows it later
const [description, setDescription] = useState<string | null>(product.description)
<RichTextInput onChange={setDescription} value={description} />
<RichText value={description} />

// Label, description and error come from the field
<Form.Field error={errors.policy} label="Exchange policy">
  <RichTextInput {...field} rows={10} />
</Form.Field>

// The whole height of a dialog: the toolbar stays, the text scrolls
<Modal height="tall" onChange={onClose} open size="xl">
  <Modal.Body>
    <Form.Field label="Exchange policy">
      <RichTextInput fill onChange={setPolicy} value={policy} />
    </Form.Field>
  </Modal.Body>
</Modal>

// States
<RichTextInput defaultValue={policy} disabled />
<RichTextInput defaultValue={policy} readOnly />`

function FillDemo() {
	const [open, setOpen] = useState(false)
	const [policy, setPolicy] = useState<string | null>(POLICY)

	return (
		<>
			<Button onClick={() => setOpen(true)}>Edit the policy</Button>
			<Modal
				height="tall"
				onChange={setOpen}
				open={open}
				size="xl"
			>
				<Modal.Header
					bordered
					closable
				>
					<Modal.Header.Title>Exchange policy</Modal.Header.Title>
				</Modal.Header>
				<Modal.Body>
					<Form.Field label="What the customer reads">
						<RichTextInput
							fill
							onChange={setPolicy}
							value={policy}
						/>
					</Form.Field>
				</Modal.Body>
				<Modal.Footer bordered>
					<Button onClick={() => setOpen(false)}>Done</Button>
				</Modal.Footer>
			</Modal>
		</>
	)
}

function Page() {
	const [description, setDescription] = useState<string | null>(DESCRIPTION)
	const [policy, setPolicy] = useState<string | null>(null)

	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Form
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					RichTextInput
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					A field for a text with titles, lists and links. It delivers Markdown,
					which RichText shows.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={richTextInputProps} />
			</section>

			<SlotsSection slug="rich-text-input" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Value</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						onChange
					</code>{' '}
					fires only when the text changes. Undoing every change delivers the
					very string it opened with, so the form is clean again.
				</p>
				<ComponentPreview title="A product description, and how it reads">
					<div className="grid w-full gap-6 md:grid-cols-2">
						<RichTextInput
							ariaLabel="Product description"
							onChange={setDescription}
							value={description}
						/>
						<RichText
							size="sm"
							value={description}
						/>
					</div>
				</ComponentPreview>
				<ComponentPreview title="The same value, as text">
					<pre className="w-full overflow-x-auto whitespace-pre-wrap text-xs">
						{JSON.stringify(description)}
					</pre>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In a form</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Form.Field names and describes it. The label always stands above: a
					toolbar sits where a floating one would rest.
				</p>
				<ComponentPreview title="Empty, with a hint and an error">
					<div className="w-full max-w-xl">
						<Form.Field
							description="Shown on every product page."
							error={policy === null ? 'Write the policy' : undefined}
							label="Exchange policy"
						>
							<RichTextInput
								onChange={setPolicy}
								placeholder="You have 30 days from delivery…"
								required
								value={policy}
							/>
						</Form.Field>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Height</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						rows
					</code>{' '}
					is the smallest height; it grows with the text and then scrolls under
					the toolbar.{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						fill
					</code>{' '}
					takes the height left in the dialog it is in.
				</p>
				<ComponentPreview title="rows={3}">
					<div className="w-full max-w-xl">
						<RichTextInput
							ariaLabel="Note to the customer"
							placeholder="Note to the customer"
							rows={3}
						/>
					</div>
				</ComponentPreview>
				<ComponentPreview title="fill, in a dialog">
					<FillDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Sizes</h2>
				<ComponentPreview title="sm, md, lg">
					<div className="w-full max-w-xl space-y-4">
						{(
							[
								'sm',
								'md',
								'lg',
							] as const
						).map((size) => (
							<RichTextInput
								ariaLabel={`Description, ${size}`}
								key={size}
								placeholder={size}
								rows={2}
								size={size}
							/>
						))}
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">States</h2>
				<ComponentPreview title="disabled, readOnly">
					<div className="w-full max-w-xl space-y-4">
						<RichTextInput
							ariaLabel="Policy, disabled"
							defaultValue={POLICY}
							disabled
						/>
						<RichTextInput
							ariaLabel="Policy, read-only"
							defaultValue={POLICY}
							readOnly
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Keyboard and pasting
				</h2>
				<ul className="max-w-prose list-disc space-y-1 pl-5 text-muted-foreground text-sm">
					<li>
						Ctrl/Cmd with B, I and K for bold, italic and a link; with Alt and
						1, 2 or 3 for a title; with Shift and 7 or 8 for a list.
					</li>
					<li>
						Typing “# ”, “1. ”, “- ” or “&gt; ” starts a title, a list or a
						quote.
					</li>
					<li>
						Alt+F10 goes to the toolbar, where the arrows move from button to
						button.
					</li>
					<li>
						A paste from Word or Google Docs keeps titles, lists, bold, italic
						and links. Colours, images and tables are left out.
					</li>
				</ul>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Loaded when needed
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The editor is a file of its own, downloaded by the first field on
					screen, behind a skeleton of the same size. If it cannot be loaded, a
					plain field with the same value takes its place.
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

export const Route = createFileRoute(
	'/libs/react-ui/components/rich-text-input',
)({
	component: Page,
})
