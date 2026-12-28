import { createFileRoute } from '@tanstack/react-router'
import { PencilIcon, Trash2Icon } from '@turystack/react-icons'
import { Avatar, Layout, ScopeSwitcher } from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from
 * `react-ui/src/components/scope-switcher/scope-switcher.types.ts`.
 */
const scopeSwitcherProps = [
	{
		description: 'The app’s own scopes, ungrouped.',
		name: 'options',
		type: 'T[]',
	},
	{
		description: 'Labelled sections of scopes; listed: false hides one.',
		name: 'groups',
		type: '{ label: string; listed?: boolean; options: T[]; value?: string | null }[]',
	},
	{
		description: 'How to read a scope’s id.',
		name: 'optionValue',
		type: 'keyof T | ((option: T) => string)',
	},
	{
		description: 'How to read a scope’s name.',
		name: 'optionLabel',
		type: 'keyof T | ((option: T) => string)',
	},
	{
		description: 'Second line under the name, e.g. the role.',
		name: 'optionDescription',
		type: 'keyof T | ((option: T) => React.ReactNode)',
	},
	{
		description: 'Avatar or logo before the name.',
		name: 'optionMedia',
		type: 'keyof T | ((option: T) => React.ReactNode)',
	},
	{
		description: 'Blocks a scope; the tooltip says why.',
		name: 'optionDisabledReason',
		type: 'keyof T | ((option: T) => string | undefined)',
	},
	{
		description: 'Controlled scope.',
		name: 'value',
		type: 'string | null',
	},
	{
		description: 'Uncontrolled initial scope.',
		name: 'defaultValue',
		type: 'string | null',
	},
	{
		description: 'Fires with the picked scope’s value and object.',
		name: 'onChange',
		type: '(value: string, option: T) => void',
	},
	{
		description: 'Controlled menu visibility.',
		name: 'open',
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Uncontrolled initial menu visibility.',
		name: 'defaultOpen',
		type: 'boolean',
	},
	{
		description: 'Fires when the menu opens or closes.',
		name: 'onOpenChange',
		type: '(open: boolean) => void',
	},
	{
		description: 'Dashed "+" row; onSelect runs after the menu closes.',
		name: 'createAction',
		type: '{ label: string; onSelect: () => void; disabledReason?: string }',
	},
	{
		description: 'Rows after the scopes: icon, destructive, divided.',
		name: 'actions',
		type: 'ActionMenuItem[]',
	},
	{
		default: '"card"',
		description: 'card is a bordered button; inline sits in text.',
		name: 'variant',
		type: '"card" | "inline"',
	},
	{
		default: 'false',
		description: 'Media alone, for the icon rail.',
		name: 'collapsed',
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Groups nest: shows the first’s name over the last’s.',
		name: 'nested',
		type: 'boolean',
	},
	{
		default: 'messages.scopeSwitcher.placeholder',
		description: 'Trigger text while nothing is chosen.',
		name: 'placeholder',
		type: 'string',
	},
	{
		default: 'messages.scopeSwitcher.trigger',
		description: 'Names the trigger for assistive tech.',
		name: 'ariaLabel',
		type: 'string',
	},
]

/** The organization is the brand; these are its workspaces. */
const ORGANIZATION_NAME = 'Acme Logistics'

type Workspace = {
	archived?: boolean
	id: string
	name: string
	role: string
}

const MY_WORKSPACES: Workspace[] = [
	{
		id: 'sales',
		name: 'Sales',
		role: 'Owner',
	},
	{
		id: 'enterprise',
		name: 'Enterprise',
		role: 'Sales manager',
	},
]

const OTHER_WORKSPACES: Workspace[] = [
	{
		id: 'mid-market',
		name: 'Mid-market',
		role: 'Member',
	},
	{
		archived: true,
		id: 'legacy',
		name: 'Legacy accounts',
		role: 'Member',
	},
]

const WORKSPACES = [
	...MY_WORKSPACES,
	...OTHER_WORKSPACES,
]

const GROUPS = [
	{
		label: 'Your workspaces',
		options: MY_WORKSPACES,
	},
	{
		label: 'Other workspaces',
		options: OTHER_WORKSPACES,
	},
]

/** "Mid-market" → "MI"; two words give their first letters. */
function initialsOf(name: string) {
	const words = name.trim().split(/\s+/)
	return (
		words.length > 1
			? `${words[0][0]}${words[words.length - 1][0]}`
			: words[0].slice(0, 2)
	).toUpperCase()
}

function media(workspace: Workspace) {
	return (
		<Avatar
			alt=""
			size="sm"
			variant="square"
		>
			{initialsOf(workspace.name)}
		</Avatar>
	)
}

const usageCode = `import { Avatar, ScopeSwitcher } from '@turystack/react-ui'

<ScopeSwitcher
  groups={[
    { label: 'Your workspaces', options: mine },
    { label: 'Other workspaces', options: others },
  ]}
  optionValue="id"
  optionLabel="name"
  optionDescription="role"
  optionMedia={(o) => <Avatar size="sm">{o.initials}</Avatar>}
  createAction={{ label: 'Create workspace', onSelect: openCreate }}
  value={workspaceId}
  onChange={setWorkspaceId}
/>

// In the sidebar brand: the organization is the fixed title,
// the workspace switcher is the subtitle
<Layout.Sidebar.Brand
  logo={<Mark />}
  subtitle={<ScopeSwitcher variant="inline" options={workspaces} … />}
>
  Acme Logistics
</Layout.Sidebar.Brand>`

export const Route = createFileRoute(
	'/libs/react-ui/components/scope-switcher',
)({
	component: Page,
})

function CardDemo() {
	const [value, setValue] = useState<string | null>('sales')

	return (
		<div className="w-72">
			<ScopeSwitcher<Workspace>
				createAction={{
					label: 'Create workspace',
					onSelect: () => undefined,
				}}
				groups={GROUPS}
				onChange={setValue}
				optionDescription="role"
				optionDisabledReason={(option) =>
					option.archived ? 'This workspace is archived.' : undefined
				}
				optionLabel="name"
				optionMedia={media}
				optionValue="id"
				value={value}
			/>
		</div>
	)
}

/** The organization and the workspace, each checked in its own group. */
const ORGANIZATIONS: Workspace[] = [
	{
		id: 'acme',
		name: 'Acme Logistics',
		role: 'Owner',
	},
	{
		id: 'borealis',
		name: 'Borealis Freight',
		role: 'Member',
	},
]

function ManagedDemo() {
	const [organizationId, setOrganizationId] = useState('acme')
	const [workspaceId, setWorkspaceId] = useState('sales')

	function handleChange(next: string) {
		const isOrganization = ORGANIZATIONS.some((option) => option.id === next)

		if (isOrganization) {
			setOrganizationId(next)
		} else {
			setWorkspaceId(next)
		}
	}

	return (
		<div className="w-72">
			<ScopeSwitcher<Workspace>
				actions={[
					{
						id: 'edit',
						label: 'Edit workspace',
						leftSection: <PencilIcon size={16} />,
						onSelect: () => undefined,
					},
					{
						divided: true,
						id: 'delete',
						label: 'Delete workspace',
						leftSection: <Trash2Icon size={16} />,
						onSelect: () => undefined,
						variant: 'destructive',
					},
				]}
				groups={[
					{
						label: 'Organizations',
						options: ORGANIZATIONS,
						value: organizationId,
					},
					{
						label: 'Workspaces',
						options: MY_WORKSPACES,
						value: workspaceId,
					},
				]}
				onChange={handleChange}
				optionDescription="role"
				optionLabel="name"
				optionMedia={media}
				optionValue="id"
				value={workspaceId}
			/>
		</div>
	)
}

function BrandDemo() {
	const [workspaceId, setWorkspaceId] = useState<string | null>('sales')

	return (
		<div
			className="h-56 w-full max-w-md overflow-clip rounded-lg border border-border"
			style={{
				transform: 'translate(0)',
			}}
		>
			<Layout.Sidebar.Provider height="fill">
				<Layout.Sidebar collapsible="icon">
					<Layout.Sidebar.Header>
						<Layout.Sidebar.Brand
							action={<Layout.Sidebar.Trigger />}
							subtitle={
								<ScopeSwitcher<Workspace>
									onChange={setWorkspaceId}
									optionLabel="name"
									options={WORKSPACES}
									optionValue="id"
									value={workspaceId}
									variant="inline"
								/>
							}
						>
							{ORGANIZATION_NAME}
						</Layout.Sidebar.Brand>
					</Layout.Sidebar.Header>
				</Layout.Sidebar>
				<Layout>
					<Layout.Main>
						<Layout.Content>
							<p className="text-muted-foreground text-sm">Orders</p>
						</Layout.Content>
					</Layout.Main>
				</Layout>
			</Layout.Sidebar.Provider>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Navigation
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					ScopeSwitcher
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Which workspace the session acts for, and the menu that switches it.
					The organization is the brand, never a choice.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={scopeSwitcherProps} />
			</section>

			<SlotsSection slug="scope-switcher" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Card</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A bordered button with the media, the name and a description line. The
					active scope is checked; a pick closes the menu.
				</p>
				<ComponentPreview title="Groups, an archived workspace, a create row">
					<CardDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Managed</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Each group checks its own row. Action rows edit or delete the scope;
					the destructive one comes last.
				</p>
				<ComponentPreview title="Group values and actions">
					<ManagedDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Inline</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Flat and in the type of where it sits: the brand’s title is the
					organization, its subtitle switches the workspace.
				</p>
				<ComponentPreview title="Inside Layout.Sidebar.Brand">
					<BrandDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Collapsed</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					On the icon rail only the media shows. The trigger keeps its name, and
					the menu is the same.
				</p>
				<ComponentPreview title="collapsed">
					<ScopeSwitcher<Workspace>
						collapsed
						defaultValue="sales"
						optionLabel="name"
						optionMedia={media}
						options={WORKSPACES}
						optionValue="id"
					/>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="workspace-switcher.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}
