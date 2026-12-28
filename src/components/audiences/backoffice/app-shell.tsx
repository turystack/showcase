import {
	Button,
	Card,
	DateText,
	Flex,
	Grid,
	Layout,
	MoneyText,
	NumberText,
	Page,
	Stat,
	Typography,
} from '@turystack/react-ui'

import { day } from './copy'
import { PAYMENT_STATUS_COUNTS, PAYMENTS } from './data'
import { PaymentsTable } from './payments-table'
import { BackofficeShell, CreateMenu } from './shell'

/**
 * - `sidebar`           — the rail pinned open, the default for an internal tool
 * - `sidebar-collapsed` — the rail unpinned: icons that open over the page on hover
 * - `topbar-nav`        — navigation in the header, only for a small tool
 */
export type AppShellVariant = 'sidebar' | 'sidebar-collapsed' | 'topbar-nav'

const NAV = {
	sidebar: 'sidebar',
	'sidebar-collapsed': 'collapsed',
	'topbar-nav': 'topbar',
} as const

/** The moment the page's figures were read, and the day they describe. */
const TODAY = new Date(2026, 8, 26, 10, 53)
/** The last refresh, a minute before the page was opened. */
const REFRESHED = new Date(Date.now() - 60_000)
const NEXT_PAYOUT = new Date(2026, 8, 29)
const DISPUTE_DEADLINE = new Date(2026, 9, 3)

/**
 * The page the shell is shown around: today's figures and latest payments.
 * A top-level page reached from the rail, so its header has no breadcrumb
 * and no back link — the title, the day, and one filled action.
 */
export function AppShellHome() {
	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<Page.Header
					action={
						<Flex
							align="center"
							gap="sm"
						>
							<Button
								href="#payments"
								size="sm"
								variant="outline"
							>
								View all payments
							</Button>
							<CreateMenu />
						</Flex>
					}
					description={
						<Flex
							align="center"
							gap="xs"
						>
							<DateText
								format="EEEE, d MMMM"
								muted
								size="sm"
								value={TODAY}
							/>
							<Typography
								size="sm"
								variant="muted"
							>
								· updated
							</Typography>
							<DateText
								muted
								size="sm"
								value={REFRESHED}
								variant="relative"
							/>
						</Flex>
					}
					title="Today"
				/>
				<Page.Content>
					<Grid
						columns={3}
						gap="md"
					>
						<Card size="sm">
							<Card.Content>
								<Stat
									delta={0.084}
									hint="Since midnight, vs. a week ago"
									label="Gross volume"
									value={
										<MoneyText
											size="inherit"
											value={4_218_390}
											weight="inherit"
										/>
									}
								/>
							</Card.Content>
						</Card>
						<Card size="sm">
							<Card.Content>
								<Stat
									hint={`Arrives ${day(NEXT_PAYOUT)}`}
									label="Next payout"
									value={
										<MoneyText
											size="inherit"
											value={3_912_004}
											weight="inherit"
										/>
									}
								/>
							</Card.Content>
						</Card>
						<Card size="sm">
							<Card.Content>
								<Stat
									hint={`Respond by ${day(DISPUTE_DEADLINE)}`}
									label="Open disputes"
									tone="warning"
									value={
										<NumberText
											size="inherit"
											value={PAYMENT_STATUS_COUNTS.by.disputed}
											weight="inherit"
										/>
									}
								/>
							</Card.Content>
						</Card>
					</Grid>
					<PaymentsTable items={PAYMENTS.slice(0, 7)} />
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}

/**
 * The frame, shown around the page it most often holds: today's figures and
 * the payments that just came in.
 *
 * All three variants carry the sandbox banner over the whole shell and the
 * same header — the ⌘K search and the bell. What changes is only where the
 * navigation lives: a pinned rail, the hover rail, or across the header. The
 * frame is desktop-only and fluid: it never morphs by width.
 */
export function AppShell({ variant }: { variant: AppShellVariant }) {
	return (
		<BackofficeShell
			active="home"
			nav={NAV[variant]}
		>
			<AppShellHome />
		</BackofficeShell>
	)
}
