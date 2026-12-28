import {
	CompassIcon,
	OfflineIcon,
	PlusIcon,
	ServerIcon,
	SettingsIcon,
} from '@turystack/react-icons'
import {
	Alert,
	Button,
	Card,
	DateText,
	DescriptionList,
	EmptyState,
	Flex,
	Layout,
	Page,
	Typography,
	Unavailable,
} from '@turystack/react-ui'
import type { ReactNode } from 'react'

import { PAYMENT_STATUS_COUNTS, PAYMENTS } from './data'
import { PaymentsTable } from './payments-table'
import { BackofficeShell, SandboxBanner } from './shell'

/**
 * - `forbidden`    — signed in, not allowed here: the reason, no retry
 * - `not-found`    — the address points at nothing: the way back, no retry
 * - `server-error` — our failure, with the request ID support asks for
 * - `maintenance`  — a banner and read-only mode, not a page that blocks
 * - `offline`      — the connection dropped: what loaded stays, dated, and
 *   every write waits, inert, with the reason
 */
export type SystemPagesVariant =
	| 'forbidden'
	| 'not-found'
	| 'server-error'
	| 'maintenance'
	| 'offline'

const REQUEST_ID = 'req_7wD3yK6nGt9Uc4'

/**
 * The page the shell holds instead of the one asked for, centred in it. No
 * status code on screen: the words say what happened, the code is for logs.
 */
function SystemPage({ children }: { children: ReactNode }) {
	return (
		<Layout.Content maxWidth="sm">
			<Flex
				align="center"
				direction="column"
				gap="md"
				justify="center"
				minHeight="lg"
			>
				{children}
			</Flex>
		</Layout.Content>
	)
}

function Forbidden() {
	return (
		<SystemPage>
			<Unavailable
				action={
					<Flex
						align="center"
						gap="sm"
						justify="center"
					>
						<Button>Request access</Button>
						<Button
							href="#home"
							variant="ghost"
						>
							Back to Home
						</Button>
					</Flex>
				}
				headingLevel={1}
				reason="Your role, Support specialist, cannot view payouts. An administrator — Alice Ramos or Carla Menezes — can change that."
				size="lg"
				title="You don't have access to Payouts"
			/>
		</SystemPage>
	)
}

function NotFound() {
	return (
		<SystemPage>
			<EmptyState
				action={
					<Flex
						align="center"
						gap="sm"
						justify="center"
					>
						<Button href="#home">Back to Home</Button>
						<Button variant="outline">Search payments</Button>
					</Flex>
				}
				description="The link may be old, the record deleted, or it belongs to another account. Search finds a payment by its ID."
				headingLevel={1}
				icon={<CompassIcon size={28} />}
				size="lg"
				title="This page doesn't exist"
			/>
		</SystemPage>
	)
}

function ServerError() {
	return (
		<SystemPage>
			<EmptyState
				action={
					<Flex
						align="center"
						gap="sm"
						justify="center"
					>
						<Button>Try again</Button>
						<Button
							href="mailto:ajuda@acme.example"
							variant="outline"
						>
							Contact support
						</Button>
					</Flex>
				}
				description="Nothing you did caused this, and nothing was changed. It usually passes in a minute."
				headingLevel={1}
				icon={<ServerIcon size={28} />}
				size="lg"
				title="Something went wrong on our side"
			/>
			<Card size="sm">
				<Card.Content>
					<DescriptionList
						items={[
							{
								copyable: true,
								label: 'Request ID — give this to support',
								value: REQUEST_ID,
							},
						]}
					/>
				</Card.Content>
			</Card>
		</SystemPage>
	)
}

/** The payments page under a read-only banner: reads stay, writes wait. */
function ReadOnlyPayments({ reason }: { reason: string }) {
	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<Page.Header
					action={
						<Button
							disabledReason={reason}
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
						items={PAYMENTS}
						lockReason={reason}
						total={PAYMENT_STATUS_COUNTS.total}
					/>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/** Both banners stacked: the environment first, then what is happening now. */
function Banners({ children }: { children: ReactNode }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="none"
		>
			<SandboxBanner />
			{children}
		</Flex>
	)
}

/**
 * Maintenance is not a page: the banner says what is paused and until when,
 * and the pages still read — every action that would write stays on screen,
 * inert, and says why.
 */
function Maintenance() {
	return (
		<BackofficeShell
			active="payments"
			banner={
				<Banners>
					<Alert
						layout="banner"
						variant="info"
					>
						<Alert.Icon>
							<SettingsIcon size={16} />
						</Alert.Icon>
						<Alert.Title>Scheduled maintenance until 04:00</Alert.Title>
						<Alert.Description>
							You can read everything; creating and refunding payments is
							paused.
						</Alert.Description>
						<Alert.Action>
							<Button
								external
								href="https://status.acme.example"
								size="sm"
								variant="link"
							>
								Status page
							</Button>
						</Alert.Action>
					</Alert>
				</Banners>
			}
		>
			<ReadOnlyPayments reason="Paused during maintenance, until 04:00." />
		</BackofficeShell>
	)
}

/** When the page last heard from the server, before the connection dropped. */
const LAST_SYNC = new Date(Date.now() - 4 * 60_000)

/**
 * Offline (UST-12): what loaded stays on screen, with when it was loaded;
 * every write is inert with "No connection"; nothing is queued or sent on
 * its own, and the reads come back by themselves when the network does.
 */
function Offline() {
	return (
		<BackofficeShell
			active="payments"
			banner={
				<Banners>
					<Alert
						layout="banner"
						variant="warning"
					>
						<Alert.Icon>
							<OfflineIcon size={16} />
						</Alert.Icon>
						<Alert.Title>No connection</Alert.Title>
						<Alert.Description>
							<Flex
								align="center"
								gap="xs"
							>
								<Typography
									size="inherit"
									variant="inherit"
								>
									Showing what loaded
								</Typography>
								<DateText
									size="inherit"
									value={LAST_SYNC}
									variant="relative"
								/>
								<Typography
									size="inherit"
									variant="inherit"
								>
									· changes wait until you are back online
								</Typography>
							</Flex>
						</Alert.Description>
					</Alert>
				</Banners>
			}
		>
			<ReadOnlyPayments reason="No connection. Try again when you are back online." />
		</BackofficeShell>
	)
}

/**
 * The pages shown instead of the one asked for. They stay inside the shell,
 * so the way out — the rail, search — is still there. Denied and not found
 * offer the way back, never a retry; the server error carries the request ID
 * with a copy control. Maintenance and offline are a banner and a read-only
 * mode, because a transient problem does not deserve a page that blocks.
 */
export function SystemPages({ variant }: { variant: SystemPagesVariant }) {
	if (variant === 'maintenance') {
		return <Maintenance />
	}

	if (variant === 'offline') {
		return <Offline />
	}

	return (
		<BackofficeShell active={variant === 'forbidden' ? 'payouts' : 'payments'}>
			{variant === 'forbidden' && <Forbidden />}
			{variant === 'not-found' && <NotFound />}
			{variant === 'server-error' && <ServerError />}
		</BackofficeShell>
	)
}
