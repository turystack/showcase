import { createFileRoute } from '@tanstack/react-router'
import { Button, FloatingBar, Form, Input } from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

const floatingBarProps = [
	{
		description: 'The start of the bar: Cancel.',
		name: 'leftSection',
		type: 'React.ReactNode',
	},
	{
		description: 'The middle, a short status. Takes the free space.',
		name: 'children',
		type: 'React.ReactNode',
	},
	{
		description: 'The end of the bar: the primary action.',
		name: 'rightSection',
		type: 'React.ReactNode',
	},
	{
		description: 'Accessible name; makes the bar a named group.',
		name: 'label',
		type: 'string',
	},
]

const usageCode = `import { Button, FloatingBar, Form, Input } from '@turystack/react-ui'

// The last thing in the form, so type="submit" submits it
<Form gap="lg" onSubmit={handleSubmit}>
  <Form.Field label="Name">
    <Input name="name" placeholder="Sunset kayak tour" />
  </Form.Field>
  {/* …the other fields */}

  <FloatingBar
    label="Form actions"
    leftSection={
      <Button onClick={onCancel} variant="ghost">
        Cancel
      </Button>
    }
    rightSection={<Button type="submit">Create</Button>}
  >
    Unsaved changes
  </FloatingBar>
</Form>`

const FIELDS = [
	{
		label: 'Name',
		placeholder: 'Sunset kayak tour',
	},
	{
		label: 'Meeting point',
		placeholder: 'North pier, gate 2',
	},
	{
		label: 'Duration',
		placeholder: '2 hours',
	},
	{
		label: 'Group size',
		placeholder: '12 people',
	},
	{
		label: 'Guide',
		placeholder: 'Ada Lovelace',
	},
	{
		label: 'Languages',
		placeholder: 'English, Portuguese',
	},
	{
		label: 'What to bring',
		placeholder: 'Towel, sunscreen',
	},
	{
		label: 'Contact',
		placeholder: 'ada@example.com',
	},
]

function FormExample() {
	const [status, setStatus] = useState<string | null>(null)

	return (
		<div
			className="h-96 w-full max-w-xl overflow-y-auto rounded-lg border border-border bg-background p-6"
			data-testid="floating-bar-form"
		>
			<Form
				gap="lg"
				onSubmit={(event) => {
					event.preventDefault()
					setStatus('Created')
				}}
			>
				{FIELDS.map((field) => (
					<Form.Field
						key={field.label}
						label={field.label}
					>
						<Input
							onChange={() => setStatus('Unsaved changes')}
							placeholder={field.placeholder}
						/>
					</Form.Field>
				))}
				<FloatingBar
					label="Form actions"
					leftSection={
						<Button
							onClick={() => setStatus(null)}
							variant="ghost"
						>
							Cancel
						</Button>
					}
					rightSection={<Button type="submit">Create</Button>}
				>
					{status}
				</FloatingBar>
			</Form>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Form
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					FloatingBar
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					The action bar of a page form that scrolls: a card near the bottom,
					with the fields passing behind it.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={floatingBarProps} />
			</section>

			<SlotsSection slug="floating-bar" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A form that scrolls
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Last in the form, it keeps its own room at the end. A focused field
					stops above it.
				</p>
				<ComponentPreview title="Scroll, or tab through the fields">
					<FormExample />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Where it goes</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					After the cards, not inside one: a Card clips its content and would
					hold the bar.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					For actions on selected rows, use BulkActions.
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

export const Route = createFileRoute('/libs/react-ui/components/floating-bar')({
	component: Page,
})
