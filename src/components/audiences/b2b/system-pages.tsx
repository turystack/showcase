import {
	ArrowLeftIcon,
	DownloadIcon,
	HelpIcon,
	LockIcon,
	OfflineIcon,
	RotateCwIcon,
	ServerIcon,
	SettingsIcon,
} from '@turystack/react-icons'
import {
	Alert,
	Avatar,
	Button,
	Card,
	CopyButton,
	DateText,
	EmptyState,
	Flex,
	Identity,
	Layout,
	Page,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { DEAL_STAGE_COUNTS, DEALS, TODAY } from './crm-data'
import { CrmShell } from './crm-shell'
import {
	DEFAULT_DEAL_FILTERS,
	DealFilters,
	DealsHeader,
	DealsTable,
	StageTabs,
} from './deals'
import { useMockOutcome } from './outcome'

import { AcmeLogo } from '@/components/audiences/acme-logo'

/**
 * The pages shown instead of the one asked for.
 *
 * - `forbidden`    — 403: the role may not open Reports; names the admin who
 *   can grant it, one filled action
 * - `not-found`    — 404: the link points at nothing; the way back and a
 *   search, never a retry (retrying finds nothing)
 * - `server-error` — 500: failed on our side; a retry and a reference
 * - `maintenance`  — down on purpose, no shell, and until when
 * - `offline`      — the connection dropped: what loaded stays, dated, and
 *   every write is inert with "No connection"; nothing is queued (UST-12)
 */
export type SystemPagesVariant =
	| 'forbidden'
	| 'not-found'
	| 'server-error'
	| 'maintenance'
	| 'offline'

function Centred({ children }: { children: ReactNode }) {
	return (
		<Layout.Content maxWidth="sm">
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				{children}
			</Flex>
		</Layout.Content>
	)
}

function Forbidden() {
	return (
		<Centred>
			<EmptyState
				action={
					<Flex
						align="center"
						gap="sm"
					>
						<Button>Request access</Button>
						<Button
							href="#home"
							leftSection={<ArrowLeftIcon size={14} />}
							variant="ghost"
						>
							Back to Home
						</Button>
					</Flex>
				}
				description="Your role, Sales rep, can’t open Reports. An admin of Acme Logistics can give you access."
				headingLevel={1}
				icon={<LockIcon size={28} />}
				size="lg"
				title="You don’t have access to Reports"
			/>
			<Card size="sm">
				<Card.Content>
					<Identity
						description="Workspace admin · alice.ramos@acme.example"
						media={
							<Avatar
								alt=""
								size="sm"
							>
								AR
							</Avatar>
						}
						size="sm"
						title="Alice Ramos"
						variant="compact"
					/>
				</Card.Content>
			</Card>
		</Centred>
	)
}

function NotFound() {
	return (
		<Centred>
			<EmptyState
				action={
					<Flex
						align="center"
						gap="sm"
					>
						<Button href="#deals">Go to Deals</Button>
						<Button variant="ghost">Search for it</Button>
					</Flex>
				}
				description="This deal does not exist, or it is not in this organization. Deleted deals are gone for good."
				headingLevel={1}
				icon={<HelpIcon size={28} />}
				size="lg"
				title="We couldn’t find that deal"
			/>
		</Centred>
	)
}

function ServerError() {
	return (
		<Centred>
			<EmptyState
				action={
					<Flex
						align="center"
						gap="sm"
					>
						<Button leftSection={<RotateCwIcon size={14} />}>Try again</Button>
						<Button variant="ghost">Status page</Button>
					</Flex>
				}
				description="The page failed to load on our side. Your data is safe; trying again usually works."
				headingLevel={1}
				icon={<ServerIcon size={28} />}
				size="lg"
				title="Something went wrong"
			/>
			<Flex
				align="center"
				gap="xs"
				justify="center"
			>
				<Typography
					size="xs"
					variant="muted"
				>
					Reference for support: ERR-7F3A-2291
				</Typography>
				<CopyButton
					ariaLabel="Copy the reference"
					size="xs"
					value="ERR-7F3A-2291"
				/>
			</Flex>
		</Centred>
	)
}

function Maintenance() {
	return (
		<Layout
			height="fill"
			variant="centered"
		>
			<Layout.Main>
				<Layout.Content maxWidth="sm">
					<Flex
						align="stretch"
						direction="column"
						gap="lg"
					>
						<Flex justify="center">
							<AcmeLogo />
						</Flex>
						<Card>
							<Card.Content>
								<EmptyState
									action={
										<Button variant="outline">Follow on the status page</Button>
									}
									description="We’re upgrading the database. Acme is back by 03:00 (São Paulo time) on Saturday 27 September. Nothing you saved is affected."
									headingLevel={1}
									icon={<SettingsIcon size={28} />}
									title="Acme is down for scheduled maintenance"
								/>
							</Card.Content>
						</Card>
					</Flex>
				</Layout.Content>
			</Layout.Main>
		</Layout>
	)
}

/** When the list last arrived from the network: what the offline page dates. */
const LAST_UPDATED = new Date(
	TODAY.getFullYear(),
	TODAY.getMonth(),
	TODAY.getDate(),
	10,
	42,
)

const NO_CONNECTION = 'No connection'

/**
 * Offline keeps what the reader already saw: the deals list as it last
 * arrived, dated, with every write inert and saying why. Nothing is kept to
 * send later, and nothing is resent on its own when the connection returns —
 * the reads simply fetch again.
 */
function Offline() {
	const list = useMockOutcome(DEALS, 'success')
	const [filters, setFilters] = useState(DEFAULT_DEAL_FILTERS)

	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<DealsHeader
					display="table"
					lockReason={NO_CONNECTION}
				/>
				<Page.Toolbar>
					<StageTabs counts={DEAL_STAGE_COUNTS} />
					<DealFilters
						onChange={setFilters}
						trailing={
							<Button
								disabledReason={NO_CONNECTION}
								leftSection={<DownloadIcon size={14} />}
								size="sm"
								variant="outline"
							>
								Export
							</Button>
						}
						value={filters}
					/>
				</Page.Toolbar>
				<Page.Content>
					<Flex
						align="center"
						gap="xs"
					>
						<Typography
							size="xs"
							variant="muted"
						>
							Last updated
						</Typography>
						<DateText
							format="HH:mm"
							muted
							size="xs"
							value={LAST_UPDATED}
						/>
					</Flex>
					<DealsTable
						lockReason={NO_CONNECTION}
						outcome={list}
						total={DEAL_STAGE_COUNTS.total}
					/>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

export function SystemPages({ variant }: { variant: SystemPagesVariant }) {
	if (variant === 'maintenance') {
		return <Maintenance />
	}

	if (variant === 'offline') {
		return (
			<CrmShell
				active="deals"
				banner={
					<Alert
						layout="banner"
						variant="warning"
					>
						<Alert.Icon>
							<OfflineIcon />
						</Alert.Icon>
						<Alert.Title>You’re offline</Alert.Title>
						<Alert.Description>
							What you loaded stays; changes are paused until you reconnect.
						</Alert.Description>
					</Alert>
				}
			>
				<Offline />
			</CrmShell>
		)
	}

	return (
		<CrmShell active={variant === 'forbidden' ? 'reports' : 'deals'}>
			{variant === 'forbidden' && <Forbidden />}
			{variant === 'not-found' && <NotFound />}
			{variant === 'server-error' && <ServerError />}
		</CrmShell>
	)
}
