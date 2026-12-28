import { LogOutIcon, PlusIcon } from '@turystack/react-icons'
import {
	ActionMenu,
	type ActionMenuItem,
	Avatar,
	Button,
	Card,
	Confirm,
	Flex,
	Grid,
	Identity,
	List,
	Typography,
} from '@turystack/react-ui'
import { type MouseEvent, useState } from 'react'

import { stay, useSubmit } from '@/components/audiences/auth/auth-form'
import {
	AuthHeading,
	AuthPrompt,
	AuthShell,
} from '@/components/audiences/auth/auth-shell'

/**
 * After signing in, before any screen: which workspace to open (IAM-7, step
 * two). `cards` is the reference layout — one card per workspace, a "+" to
 * create another, Sign out under them; `list` is the same choice as rows, for
 * the person who belongs to many. Both say the choice is not final: the
 * product switches workspaces from its `ScopeSwitcher`.
 *
 * Each card is a link to the workspace (the title stretched over the card),
 * so its "…" menu sits above the link and acts on its own. Leaving is
 * destructive: the last item, divided, and confirmed. Accounts with zero or
 * one membership skip this screen; that decision is the app's.
 */
export type WorkspacePickerVariant = 'cards' | 'list'

const SIGNED_IN_AS = 'rafael.moreira@example.com'

/** Each `membership` row with the workspace and role it points at. */
type Membership = {
	membership_id: string
	role: {
		name: string
	}
	workspace: {
		name: string
		slug: string
	}
}

const MEMBERSHIPS: Membership[] = [
	{
		membership_id: 'mbr_00VdDB0dsdaRWy9LTQo0tdko',
		role: {
			name: 'Owner',
		},
		workspace: {
			name: 'Rafael Moreira',
			slug: 'rafael-moreira',
		},
	},
	{
		membership_id: 'mbr_00VdDB0dsdaRWy9LTQo0tdkp',
		role: {
			name: 'Operations manager',
		},
		workspace: {
			name: 'Acme Logistics',
			slug: 'acme-logistics',
		},
	},
	{
		membership_id: 'mbr_00VdDB0dsdaRWy9LTQo0tdkq',
		role: {
			name: 'Viewer',
		},
		workspace: {
			name: 'Northwind Finance',
			slug: 'northwind-finance',
		},
	},
]

/** Up to two initials, for the avatar. */
function initials(name: string): string {
	return name
		.split(/\s+/)
		.slice(0, 2)
		.map((word) => word.charAt(0).toUpperCase())
		.join('')
}

function useWorkspaceChoice() {
	const open = useSubmit()
	const [opening, setOpening] = useState<string>()
	const [leaving, setLeaving] = useState<Membership | null>(null)
	const [memberships, setMemberships] = useState(MEMBERSHIPS)

	const choose =
		(membership: Membership) => (event: MouseEvent<HTMLElement>) => {
			event.preventDefault()
			setOpening(membership.membership_id)
			void open.send()
		}

	const actionsOf = (membership: Membership): ActionMenuItem[] => [
		{
			id: 'default',
			label: 'Open this one by default',
			onSelect: stay,
		},
		{
			divided: true,
			id: 'leave',
			label: 'Leave workspace',
			onSelect: () => setLeaving(membership),
			variant: 'destructive',
		},
	]

	const confirm = (
		<Confirm
			confirmProps={{
				variant: 'destructive',
			}}
			confirmText="Leave workspace"
			description={`You lose access to ${leaving?.workspace.name ?? 'it'} until someone invites you again.`}
			onClose={() => setLeaving(null)}
			onConfirm={() =>
				setMemberships((current) =>
					current.filter((row) => row.membership_id !== leaving?.membership_id),
				)
			}
			open={leaving !== null}
			title={`Leave ${leaving?.workspace.name ?? 'workspace'}?`}
		/>
	)

	return {
		actionsOf,
		busy: (membership: Membership) =>
			open.pending && opening === membership.membership_id,
		choose,
		confirm,
		memberships,
	}
}

/** Who is signed in, and the way out if it is the wrong account. */
function SignedInAs() {
	return (
		<AuthPrompt
			action={
				<Button
					leftSection={<LogOutIcon size={16} />}
					onClick={stay}
					size="sm"
					variant="link"
				>
					Sign out
				</Button>
			}
		>
			{`Signed in as ${SIGNED_IN_AS}`}
		</AuthPrompt>
	)
}

function Cards() {
	const choice = useWorkspaceChoice()

	return (
		<AuthShell width="wide">
			<AuthHeading title="Which workspace do you want to open?">
				You can switch any time from the workspace menu
			</AuthHeading>

			<Grid
				columns={{
					base: 2,
					lg: 4,
				}}
				gap="md"
			>
				{choice.memberships.map((membership) => (
					<Card
						ariaLabel={`Open ${membership.workspace.name}`}
						height="full"
						href={`/w/${membership.workspace.slug}`}
						key={membership.membership_id}
						onClick={choice.choose(membership)}
					>
						<Card.Content>
							<Flex
								align="center"
								direction="column"
								gap="sm"
							>
								<Avatar
									alt={membership.workspace.name}
									decorative
									size="lg"
									variant="circle"
								>
									{initials(membership.workspace.name)}
								</Avatar>
								<Typography
									align="center"
									component="h2"
									size="base"
									weight="medium"
								>
									{membership.workspace.name}
								</Typography>
								<Typography
									align="center"
									component="p"
									size="sm"
									variant="muted"
								>
									{membership.role.name}
								</Typography>
								{choice.busy(membership) ? (
									<Button
										loading
										size="sm"
										variant="ghost"
									>
										Opening
									</Button>
								) : (
									<ActionMenu
										actions={choice.actionsOf(membership)}
										ariaLabel={`Options for ${membership.workspace.name}`}
									/>
								)}
							</Flex>
						</Card.Content>
					</Card>
				))}
				<Card
					ariaLabel="Create a workspace"
					height="full"
					onClick={stay}
				>
					<Card.Content>
						<Flex
							align="center"
							direction="column"
							gap="sm"
							justify="center"
						>
							<PlusIcon size={28} />
							<Typography
								align="center"
								component="span"
								size="sm"
								weight="medium"
							>
								Create a workspace
							</Typography>
						</Flex>
					</Card.Content>
				</Card>
			</Grid>

			<SignedInAs />
			{choice.confirm}
		</AuthShell>
	)
}

function Rows() {
	const choice = useWorkspaceChoice()

	return (
		<AuthShell>
			<AuthHeading title="Which workspace do you want to open?">
				You can switch any time from the workspace menu
			</AuthHeading>

			<List
				ariaLabel="Your workspaces"
				gap="sm"
				itemKey="membership_id"
				items={choice.memberships}
				renderItem={(membership) => (
					<Card
						href={`/w/${membership.workspace.slug}`}
						onClick={choice.choose(membership)}
						size="sm"
					>
						<Card.Content>
							<Flex
								align="center"
								gap="sm"
								justify="between"
							>
								<Identity
									description={membership.role.name}
									media={
										<Avatar
											alt={membership.workspace.name}
											decorative
											size="md"
											variant="circle"
										>
											{initials(membership.workspace.name)}
										</Avatar>
									}
									title={<Card.Title>{membership.workspace.name}</Card.Title>}
								/>
								{choice.busy(membership) ? (
									<Button
										ariaLabel={`Opening ${membership.workspace.name}`}
										loading
										size="icon-sm"
										variant="ghost"
									/>
								) : (
									<ActionMenu
										actions={choice.actionsOf(membership)}
										ariaLabel={`Options for ${membership.workspace.name}`}
									/>
								)}
							</Flex>
						</Card.Content>
					</Card>
				)}
			/>

			<Button
				block
				leftSection={<PlusIcon size={16} />}
				onClick={stay}
				variant="dashed"
			>
				Create a workspace
			</Button>

			<SignedInAs />
			{choice.confirm}
		</AuthShell>
	)
}

export function WorkspacePicker({
	variant,
}: {
	variant: WorkspacePickerVariant
}) {
	return variant === 'list' ? <Rows /> : <Cards />
}
