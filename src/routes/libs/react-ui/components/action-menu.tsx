import { createFileRoute, Link } from '@tanstack/react-router'
import { CopyIcon, DeleteIcon, EditIcon } from '@turystack/react-icons'
import {
	ActionMenu,
	type ActionMenuItem,
	Button,
	Modal,
} from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from `react-ui/src/components/action-menu/action-menu.types.ts`.
 * `max` exists only with `as="buttons"`: the modes are a union in the type.
 */
const actionMenuProps = [
	{
		description: 'The entity’s actions, in reading order.',
		name: 'actions',
		required: true,
		type: 'ActionMenuItem[]',
	},
	{
		default: '"dropdown"',
		description: 'A kebab menu, or quick buttons plus a kebab.',
		name: 'as',
		type: '"dropdown" | "buttons"',
	},
	{
		default: '2',
		description: 'With as="buttons": how many become buttons.',
		name: 'max',
		type: 'number',
	},
	{
		description: 'Names the kebab. Defaults to actionMenu.more.',
		name: 'ariaLabel',
		type: 'string',
	},
]

const itemProps = [
	{
		description: 'Stable key of the action.',
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'What the action does.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		description: 'Icon before the label.',
		name: 'leftSection',
		type: 'React.ReactNode',
	},
	{
		default: '"default"',
		description: 'destructive paints it as dangerous.',
		name: 'variant',
		type: '"default" | "destructive"',
	},
	{
		description: 'A separator above it in the menu.',
		name: 'divided',
		type: 'boolean',
	},
	{
		description: 'Blocks it and says why in a tooltip.',
		name: 'disabledReason',
		type: 'string',
	},
	{
		description: 'Runs the action; in a menu, after it closes.',
		name: 'onSelect',
		required: true,
		type: '() => void',
	},
]

const usageCode = `import { ActionMenu, type ActionMenuItem } from '@turystack/react-ui'

// Defined once, passed to the table row, the panel and the page
const actions: ActionMenuItem[] = [
  { id: 'edit', label: 'Editar', leftSection: <EditIcon />, onSelect: edit },
  { id: 'copy', label: 'Duplicar', leftSection: <CopyIcon />, onSelect: duplicate },
  {
    id: 'delete',
    label: 'Excluir',
    variant: 'destructive',
    divided: true,
    disabledReason: reasonOf(order.can.delete),
    onSelect: askDelete, // opens a Confirm; the menu confirms nothing
  },
]

<ActionMenu actions={actions} />                       // kebab in a table row
<ActionMenu actions={actions} as="buttons" max={2} />  // detail page header`

function useActions(onDelete: () => void): ActionMenuItem[] {
	return [
		{
			id: 'edit',
			label: 'Editar',
			leftSection: <EditIcon />,
			onSelect: () => undefined,
		},
		{
			id: 'copy',
			label: 'Duplicar',
			leftSection: <CopyIcon />,
			onSelect: () => undefined,
		},
		{
			divided: true,
			id: 'delete',
			label: 'Excluir',
			leftSection: <DeleteIcon />,
			onSelect: onDelete,
			variant: 'destructive',
		},
	]
}

function DialogDemo() {
	const [open, setOpen] = useState(false)
	const actions = useActions(() => setOpen(true))

	return (
		<>
			<ActionMenu actions={actions} />
			<Modal
				onChange={setOpen}
				open={open}
			>
				<Modal.Header>
					<Modal.Header.Title>Excluir reserva</Modal.Header.Title>
				</Modal.Header>
				<Modal.Body>A reserva e os pagamentos dela somem do painel.</Modal.Body>
				<Modal.Footer>
					<Button
						onClick={() => setOpen(false)}
						variant="outline"
					>
						Cancelar
					</Button>
				</Modal.Footer>
			</Modal>
		</>
	)
}

function Page() {
	const actions = useActions(() => undefined)
	const blocked: ActionMenuItem[] = [
		actions[0],
		{
			...actions[2],
			disabledReason: 'Só o dono da conta pode excluir',
		},
	]

	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Actions
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					ActionMenu
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					One list of actions, drawn as a kebab menu or as quick buttons.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={actionMenuProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">ActionMenuItem</h2>
				<PropsTable props={itemProps} />
			</section>

			<SlotsSection slug="action-menu" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Dropdown</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The default: a ghost kebab. The menu opens under an “Options” heading;
					a divided destructive action closes the list.
				</p>
				<ComponentPreview title="Kebab with a destructive action">
					<ActionMenu actions={actions} />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Buttons</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The first{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">max</code>{' '}
					actions become small outline buttons; the rest fold into the kebab.
				</p>
				<ComponentPreview title="Two quick actions and an overflow">
					<ActionMenu
						actions={actions}
						as="buttons"
						max={2}
					/>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Disabled with a reason
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						disabledReason
					</code>{' '}
					keeps the action reachable and says why it is blocked.
				</p>
				<ComponentPreview title="A blocked delete">
					<ActionMenu actions={blocked} />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Opening a dialog</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					onSelect runs once the menu has closed, so a dialog it opens keeps
					focus.
				</p>
				<ComponentPreview title="Delete opens a modal">
					<DialogDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Labels</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The kebab’s name is{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						actionMenu.more
					</code>{' '}
					and the menu’s heading{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						actionMenu.label
					</code>
					, in{' '}
					<Link
						className="text-lib underline underline-offset-4"
						to="/libs/react-ui/components/tury-messages-provider"
					>
						TuryMessagesProvider
					</Link>
					.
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

export const Route = createFileRoute('/libs/react-ui/components/action-menu')({
	component: Page,
})
