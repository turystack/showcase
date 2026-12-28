import { CheckIcon, ChevronDownIcon } from '@turystack/react-icons'
import {
	Badge,
	BooleanText,
	Button,
	Card,
	Collapsible,
	Container,
	Flex,
	Grid,
	MoneyText,
	SegmentedControl,
	Separator,
	Table,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import {
	type BillingCycle,
	checkoutHref,
	HREF,
	Section,
	SectionHeading,
} from '@/components/audiences/landing-page/section'

/**
 * Plans and what each costs — and, on every plan, the button that buys it.
 *
 * Every price is a `MoneyText` in reais under the Section's
 * `FormatProvider`, in the page's one locale (`TXT-8`); every saving is
 * written in money, not only a percent; every card says how it recurs in a
 * sentence ("R$990.00 charged every year, renewed automatically") — the
 * plan, price and recurrence the checkout sells (00-foundations › the same
 * name, the same value); and every plan has its own button, "Choose Acme
 * Pro", which hands the visitor to the checkout on that plan and the cycle
 * they were looking at (`checkoutHref`) — nobody scrolls back up to find it
 * (16-landing › price with a button, 15-checkout). Buying a plan is not the
 * trial: the checkout charges today, so a plan button never says "Start free
 * trial" or "days free" — that label is the sign-up's, with no card
 * (16-landing › one action, one label).
 *
 * - `tiers` — three plan cards, the middle one recommended (ringed, and
 *   badged "Recommended" in words too), with the monthly or yearly switch
 *   above them. Business is sold by a person: "Talk to sales". From `md` the
 *   cards sit side by side; on a phone they stack in reading order
 * - `cycles` — one plan, its two cycles side by side from `md` and stacked
 *   on a phone, the yearly one with the saving in money
 * - `comparison` — the feature-by-plan table, for the visitor who reads every
 *   row before paying; its last row carries each plan's button
 *
 * The section is a screen of its own, so the recommended plan's button is
 * the screen's one filled button; the others are outlined.
 */
export type PricingVariant = 'tiers' | 'cycles' | 'comparison'

/** A plan as the catalogue returns it; prices in BRL cents. */
type Tier = {
	id: string
	name: string
	description: string
	features: string[]
	/** The recommended plan: ringed, badged, and its button filled. */
	highlighted: boolean
	/** Bought on the site; otherwise sold by a person. */
	selfServe: boolean
	monthly: number
	/** The price of a year, paid once. */
	yearly: number
}

const TIERS: Tier[] = [
	{
		description: 'For a small team leaving spreadsheets.',
		features: [
			'Up to 3 users',
			'500 orders a month',
			'Invoices and reminders',
			'Email support',
		],
		highlighted: false,
		id: 'acme-starter',
		monthly: 4900,
		name: 'Acme Starter',
		selfServe: true,
		yearly: 49_000,
	},
	{
		description: 'For teams selling on several channels.',
		features: [
			'Up to 10 users',
			'Unlimited orders',
			'Marketplace and messaging channels',
			'Automations and advanced reports',
			'Priority chat support',
		],
		highlighted: true,
		id: 'acme-pro',
		monthly: 9900,
		name: 'Acme Pro',
		selfServe: true,
		yearly: 99_000,
	},
	{
		description: 'For teams that need audit and a contract.',
		features: [
			'Unlimited users',
			'Roles, SSO and audit trail',
			'Custom integrations via API',
			'Dedicated account manager',
			'99.9% uptime SLA',
		],
		highlighted: false,
		id: 'acme-business',
		monthly: 34_900,
		name: 'Acme Business',
		selfServe: false,
		yearly: 349_000,
	},
]

const PRO = TIERS[1] as Tier

/** What a year paid at once saves against twelve months, in cents. */
function savingOf(tier: Tier): number {
	return tier.monthly * 12 - tier.yearly
}

/** The yearly price is ten months: two months free, as the checkout says. */
const CYCLES = [
	{
		label: 'Monthly',
		value: 'monthly',
	},
	{
		label: 'Yearly · 2 months free',
		value: 'annual',
	},
]

/** An amount inside a sentence, in the sentence's colour and size. */
function Money({ value }: { value: number }) {
	return (
		<MoneyText
			inheritColor
			size="inherit"
			value={value}
			weight="inherit"
		/>
	)
}

/**
 * The recurrence, in words: what is charged, how often, and that it can
 * stop — the same sentence the checkout repeats under its total.
 */
function Recurrence({ cycle, tier }: { cycle: BillingCycle; tier: Tier }) {
	return (
		<Typography
			component="p"
			size="sm"
			variant="muted"
		>
			{cycle === 'annual' ? (
				<>
					<Money value={tier.yearly} /> charged every year, renewed
					automatically. Cancel anytime.
				</>
			) : (
				<>
					<Money value={tier.monthly} /> charged every month, renewed
					automatically. Cancel anytime.
				</>
			)}
		</Typography>
	)
}

/**
 * The plan's own button: "Choose Acme Pro" into the checkout on this plan and
 * cycle, or "Talk to sales" for the plan a person sells.
 */
function PlanButton({
	cycle,
	filled,
	tier,
}: {
	cycle: BillingCycle
	filled: boolean
	tier: Tier
}) {
	return (
		<Button
			block
			href={tier.selfServe ? checkoutHref(tier.id, cycle) : HREF.contactSales}
			size="lg"
			variant={filled ? 'default' : 'outline'}
		>
			{tier.selfServe ? `Choose ${tier.name}` : 'Talk to sales'}
		</Button>
	)
}

/**
 * One plan: name and pitch, the price and its period, the recurrence
 * sentence, the saving in money, the button, and what it includes.
 */
function TierCard({ cycle, tier }: { cycle: BillingCycle; tier: Tier }) {
	const yearly = cycle === 'annual'

	return (
		<Card
			height="full"
			highlighted={tier.highlighted}
		>
			<Card.Header>
				<Flex
					align="center"
					gap="sm"
					justify="between"
				>
					<Card.Title headingLevel={3}>{tier.name}</Card.Title>
					{tier.highlighted && <Badge variant="solid">Recommended</Badge>}
				</Flex>
				<Card.Description>{tier.description}</Card.Description>
			</Card.Header>
			<Card.Content>
				<Flex
					direction="column"
					gap="lg"
				>
					<Flex
						direction="column"
						gap="sm"
					>
						<MoneyText
							rightSection={yearly ? '/ year' : '/ month'}
							size="4xl"
							value={yearly ? tier.yearly : tier.monthly}
							weight="bold"
						/>
						<Recurrence
							cycle={cycle}
							tier={tier}
						/>
						{yearly ? (
							<Flex>
								<Badge
									size="sm"
									variant="success"
								>
									Save <Money value={savingOf(tier)} /> a year
								</Badge>
							</Flex>
						) : null}
					</Flex>
					<PlanButton
						cycle={cycle}
						filled={tier.highlighted}
						tier={tier}
					/>
					<Separator />
					<Flex
						direction="column"
						gap="sm"
					>
						{tier.features.map((feature) => (
							<Flex
								align="center"
								gap="sm"
								key={feature}
							>
								<CheckIcon size={16} />
								<Typography
									component="span"
									size="sm"
								>
									{feature}
								</Typography>
							</Flex>
						))}
					</Flex>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/**
 * The monthly or yearly switch, and the three plans priced on it. Yearly is
 * where it starts: the switch is a choice, and the saving is the reason to
 * make it.
 */
function TierCards() {
	const [cycle, setCycle] = useState<BillingCycle>('annual')

	return (
		<Flex
			direction="column"
			gap="xl"
		>
			<Flex justify="center">
				<SegmentedControl
					ariaLabel="Billing cycle"
					onChange={(value) => setCycle(value as BillingCycle)}
					optionLabel="label"
					options={CYCLES}
					optionValue="value"
					value={cycle}
				/>
			</Flex>
			<Grid
				columns={{
					base: 1,
					md: 3,
				}}
				gap="lg"
			>
				{TIERS.map((tier) => (
					<TierCard
						cycle={cycle}
						key={tier.id}
						tier={tier}
					/>
				))}
			</Grid>
		</Flex>
	)
}

/**
 * One plan's two cycles, each a card with its own button. Yearly is ringed:
 * it is the one the page recommends, and its saving is written in money
 * against twelve monthly payments.
 */
function CycleCard({ cycle }: { cycle: BillingCycle }) {
	const yearly = cycle === 'annual'

	return (
		<Card
			height="full"
			highlighted={yearly}
		>
			<Card.Header>
				<Flex
					align="center"
					gap="sm"
					justify="between"
				>
					<Card.Title headingLevel={3}>
						{yearly ? 'Yearly' : 'Monthly'}
					</Card.Title>
					{yearly ? (
						<Badge variant="success">
							Save <Money value={savingOf(PRO)} />
						</Badge>
					) : null}
				</Flex>
			</Card.Header>
			<Card.Content>
				<Flex
					direction="column"
					gap="lg"
				>
					<Flex
						direction="column"
						gap="sm"
					>
						<MoneyText
							rightSection={yearly ? '/ year' : '/ month'}
							size="4xl"
							value={yearly ? PRO.yearly : PRO.monthly}
							weight="bold"
						/>
						<Recurrence
							cycle={cycle}
							tier={PRO}
						/>
						{yearly ? (
							<Typography
								component="p"
								size="sm"
							>
								Twelve monthly payments add up to{' '}
								<Money value={PRO.monthly * 12} />; the year costs{' '}
								<Money value={PRO.yearly} />.
							</Typography>
						) : (
							<Typography
								component="p"
								size="sm"
							>
								Pay as you go. Switch to yearly whenever you like.
							</Typography>
						)}
					</Flex>
					<PlanButton
						cycle={cycle}
						filled={yearly}
						tier={PRO}
					/>
				</Flex>
			</Card.Content>
		</Card>
	)
}

function Cycles() {
	return (
		<Container maxWidth="md">
			<Flex
				direction="column"
				gap="lg"
			>
				<Grid
					columns={{
						base: 1,
						md: 2,
					}}
					gap="lg"
				>
					<CycleCard cycle="monthly" />
					<CycleCard cycle="annual" />
				</Grid>
				<Typography
					align="center"
					component="p"
					size="sm"
					variant="muted"
				>
					Every feature of Acme Pro on both cycles. Prices in reais, taxes
					included.
				</Typography>
			</Flex>
		</Container>
	)
}

type Row = {
	business: ReactNode
	feature: string
	pro: ReactNode
	starter: ReactNode
}

/**
 * A yes or a no, as a tick or a cross (`BooleanText variant="check"`). The
 * icon sits in an inline box, so the centred plan columns (`align:
 * 'center'`) centre it, and it keeps the word for a screen reader — an icon
 * alone would leave the cell silent.
 */
const YES = (
	<BooleanText
		value
		variant="check"
	/>
)

const NO = (
	<BooleanText
		value={false}
		variant="check"
	/>
)

/** A monthly price in a table cell, its period beside it. */
function MonthlyPrice({ tier }: { tier: Tier }) {
	return (
		<MoneyText
			rightSection="/ month"
			value={tier.monthly}
			weight="semibold"
		/>
	)
}

/** The table's last row: each plan's own button, monthly by default. */
function ButtonCell({ tier }: { tier: Tier }) {
	return (
		<PlanButton
			cycle="monthly"
			filled={tier.highlighted}
			tier={tier}
		/>
	)
}

const [STARTER, , BUSINESS] = TIERS as [
	Tier,
	Tier,
	Tier,
]

const COMPARISON: Row[] = [
	{
		business: <MonthlyPrice tier={BUSINESS} />,
		feature: 'Price',
		pro: <MonthlyPrice tier={PRO} />,
		starter: <MonthlyPrice tier={STARTER} />,
	},
	{
		business: 'Unlimited',
		feature: 'Users',
		pro: '10',
		starter: '3',
	},
	{
		business: 'Unlimited',
		feature: 'Orders a month',
		pro: 'Unlimited',
		starter: '500',
	},
	{
		business: YES,
		feature: 'Invoices and reminders',
		pro: YES,
		starter: YES,
	},
	{
		business: YES,
		feature: 'Marketplace and messaging channels',
		pro: YES,
		starter: NO,
	},
	{
		business: YES,
		feature: 'Automations',
		pro: '50 rules',
		starter: NO,
	},
	{
		business: YES,
		feature: 'Reports and CSV export',
		pro: YES,
		starter: 'Basic',
	},
	{
		business: YES,
		feature: 'Roles and permissions',
		pro: YES,
		starter: NO,
	},
	{
		business: YES,
		feature: 'SSO and audit trail',
		pro: NO,
		starter: NO,
	},
	{
		business: YES,
		feature: 'API access',
		pro: 'Read only',
		starter: NO,
	},
	{
		business: 'Dedicated manager',
		feature: 'Support',
		pro: 'Priority chat',
		starter: 'Email',
	},
	{
		business: <ButtonCell tier={BUSINESS} />,
		feature: 'Choose a plan',
		pro: <ButtonCell tier={PRO} />,
		starter: <ButtonCell tier={STARTER} />,
	},
]

/**
 * Column widths are shares, sized in pixels so they can also set a floor: the
 * feature names take 240, each plan 170 — room for a 44px plan button — so
 * the three plan columns are equal at any width. `layoutWidth` is their sum —
 * below it (a phone) the table scrolls sideways instead of crushing the
 * plans, and the feature column is pinned (`sticky: 'left'`) so every row
 * keeps its name while the plans scroll under it (`RSP-3`).
 */
const FEATURE_WIDTH = 240
const PLAN_WIDTH = 170
function ComparisonTable() {
	return (
		<Table
			columns={[
				{
					key: 'feature',
					label: 'Feature',
					sticky: 'left',
					width: FEATURE_WIDTH,
				},
				{
					align: 'center',
					key: 'starter',
					label: 'Acme Starter',
					selector: (row) => row.starter,
					width: PLAN_WIDTH,
				},
				{
					align: 'center',
					key: 'pro',
					label: 'Acme Pro',
					selector: (row) => row.pro,
					width: PLAN_WIDTH,
				},
				{
					align: 'center',
					key: 'business',
					label: 'Acme Business',
					selector: (row) => row.business,
					width: PLAN_WIDTH,
				},
			]}
			itemKey="feature"
			items={COMPARISON}
			layoutWidth={FEATURE_WIDTH + PLAN_WIDTH * 3}
		/>
	)
}

function Tiers({ compare }: { compare: boolean }) {
	return (
		<Flex
			direction="column"
			gap="xl"
		>
			<TierCards />
			{compare ? (
				<Collapsible>
					<Flex
						direction="column"
						gap="lg"
					>
						<Flex justify="center">
							<Collapsible.Trigger asChild>
								<Button
									rightSection={<ChevronDownIcon />}
									size="lg"
									variant="ghost"
								>
									Compare every feature
								</Button>
							</Collapsible.Trigger>
						</Flex>
						<Collapsible.Panel>
							<ComparisonTable />
						</Collapsible.Panel>
					</Flex>
				</Collapsible>
			) : null}
		</Flex>
	)
}

const HEADING = {
	comparison: {
		description: 'Every limit and every feature, plan by plan.',
		title: 'Compare the plans',
	},
	cycles: {
		description:
			'One plan with every feature. Pay monthly, or yearly and save.',
		title: 'One price for the whole team',
	},
	tiers: {
		description: 'Prices in reais, taxes included, no setup fee.',
		title: 'Pay for the size of your team',
	},
} as const

export function Pricing({
	compare = false,
	id,
	variant,
}: {
	/** Folds the comparison table under the tiers. */
	compare?: boolean
	id?: string
	variant: PricingVariant
}) {
	return (
		<Section id={id}>
			<Flex
				direction="column"
				gap="xl"
			>
				<SectionHeading
					description={HEADING[variant].description}
					eyebrow="Pricing"
					title={HEADING[variant].title}
				/>
				{/* Section's FormatProvider writes the reais in the page's locale. */}
				{variant === 'tiers' ? <Tiers compare={compare} /> : null}
				{variant === 'cycles' ? <Cycles /> : null}
				{variant === 'comparison' ? <ComparisonTable /> : null}
			</Flex>
		</Section>
	)
}
