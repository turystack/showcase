import {
	CloudOffIcon,
	CompassIcon,
	LockIcon,
	RefreshCwIcon,
	ServerIcon,
	SettingsIcon,
} from '@turystack/react-icons'
import {
	Alert,
	Box,
	Button,
	CopyButton,
	EmptyState,
	Flex,
	Layout,
	Page,
} from '@turystack/react-ui'

import {
	ConsumerShell,
	MinimalShell,
} from '@/components/audiences/customer/app-shell'
import { time, todayAt } from '@/components/audiences/customer/copy'
import { CUSTOMER, STORES } from '@/components/audiences/customer/data'
import { Shelf, StoreCard } from '@/components/audiences/customer/parts'

/**
 * The pages shown instead of the one asked for, all on the minimal shell:
 * a page that failed should not also offer twenty links that may fail too.
 *
 * - `forbidden` — for a consumer a 403 is almost always "you are not signed
 *   in", so it says that and offers the sign-in, not an error code
 * - `not-found` — the address points at nothing
 * - `server-error` — our fault, said plainly, with a retry and a reference
 *   support can look up, copyable — never the HTTP status
 * - `maintenance` — down on purpose, and until when
 * - `offline` — the connection, not the product (UST-12): what already loaded
 *   stays, dated, under a banner; every write on it is inert with "No
 *   connection"; nothing is queued, and the reads refresh on their own once
 *   the network is back
 */
export type SystemPagesVariant =
	| 'forbidden'
	| 'not-found'
	| 'server-error'
	| 'maintenance'
	| 'offline'

/** A reference support can look up, copied whole with one click. */
function Reference({ value }: { value: string }) {
	return (
		<Flex justify="center">
			<CopyButton
				label={`Reference ${value}`}
				size="sm"
				value={value}
			/>
		</Flex>
	)
}

/** The last time this page's reads landed, before the connection dropped. */
const LAST_UPDATED = todayAt(12, 31)

export function SystemPages({ variant }: { variant: SystemPagesVariant }) {
	if (variant === 'forbidden') {
		return (
			<MinimalShell
				centered
				signedIn={false}
			>
				<Layout.Content maxWidth="sm">
					<EmptyState
						action={
							<Flex
								align="stretch"
								direction="column"
								gap="sm"
							>
								<Button
									href="#"
									size="lg"
								>
									Sign in
								</Button>
								<Button
									href="#"
									variant="link"
								>
									Create an account
								</Button>
							</Flex>
						}
						description="Your orders, addresses and saved cards are only shown to you. Sign in and we’ll bring you straight back here."
						headingLevel={1}
						icon={<LockIcon />}
						size="lg"
						title="Sign in to continue"
					/>
				</Layout.Content>
			</MinimalShell>
		)
	}

	if (variant === 'not-found') {
		return (
			<MinimalShell centered>
				<Layout.Content maxWidth="sm">
					<EmptyState
						action={
							<Flex
								gap="sm"
								justify="center"
								wrap="wrap"
							>
								<Button href="#">Go to Home</Button>
								<Button
									href="#"
									variant="outline"
								>
									Search stores
								</Button>
							</Flex>
						}
						description="The link may be old, or the store may have left Acme. Nothing you did went wrong."
						headingLevel={1}
						icon={<CompassIcon />}
						size="lg"
						title="This page doesn’t exist"
					/>
				</Layout.Content>
			</MinimalShell>
		)
	}

	if (variant === 'server-error') {
		return (
			<MinimalShell centered>
				<Layout.Content maxWidth="sm">
					<EmptyState
						action={
							<Flex
								gap="sm"
								justify="center"
								wrap="wrap"
							>
								<Button leftSection={<RefreshCwIcon size={16} />}>
									Try again
								</Button>
								<Button
									href="#"
									variant="outline"
								>
									Contact support
								</Button>
							</Flex>
						}
						description="Something failed on our side. Your cart is saved and nothing was charged."
						headingLevel={1}
						icon={<ServerIcon />}
						size="lg"
						title="We couldn’t load this page"
					/>
					<Reference value="7f3a-91c2" />
				</Layout.Content>
			</MinimalShell>
		)
	}

	if (variant === 'maintenance') {
		return (
			<MinimalShell
				banner={
					<Alert
						layout="banner"
						variant="warning"
					>
						<Alert.Icon>
							<SettingsIcon />
						</Alert.Icon>
						<Alert.Title>Scheduled maintenance</Alert.Title>
						<Alert.Description>
							Ordering is paused from 03:00 to 04:30 (Brasília time).
						</Alert.Description>
					</Alert>
				}
				centered
			>
				<Layout.Content maxWidth="sm">
					<EmptyState
						action={
							<Button
								external
								href="https://example.com/acme"
								variant="outline"
							>
								Follow @acme for updates
							</Button>
						}
						description="We’re upgrading payments. Orders already on their way are not affected, and we’ll be back by 04:30."
						headingLevel={1}
						icon={<SettingsIcon />}
						size="lg"
						title="Back at 04:30"
					/>
				</Layout.Content>
			</MinimalShell>
		)
	}

	return (
		<ConsumerShell
			banner={
				<Alert
					layout="banner"
					variant="warning"
				>
					<Alert.Icon>
						<CloudOffIcon />
					</Alert.Icon>
					<Alert.Title>No connection</Alert.Title>
					<Alert.Description>
						{`Showing what loaded at ${time(LAST_UPDATED)}. Saving and ordering wait until you are back online; this page refreshes on its own then.`}
					</Alert.Description>
				</Alert>
			}
		>
			<Layout.Content maxWidth="lg">
				<Flex
					align="stretch"
					direction="column"
					gap="xl"
				>
					<Box paddingX="lg">
						<Page.Header
							description={`Delivering to ${CUSTOMER.address}`}
							title="Good evening, Melissa"
						/>
					</Box>
					<Shelf
						subtitle="The places you order from most"
						title="Order again"
					>
						{STORES.map((store) => (
							<StoreCard
								key={store.id}
								offline
								store={store}
							/>
						))}
					</Shelf>
				</Flex>
			</Layout.Content>
		</ConsumerShell>
	)
}
