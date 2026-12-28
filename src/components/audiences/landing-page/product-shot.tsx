import { Chart } from '@turystack/react-charts'
import {
	BarChart3Icon,
	LayoutDashboardIcon,
	ReceiptIcon,
	SettingsIcon,
	ShoppingCartIcon,
	UsersIcon,
} from '@turystack/react-icons'
import {
	Avatar,
	Badge,
	Box,
	Card,
	Flex,
	FormatProvider,
	Grid,
	MoneyText,
	NumberText,
	Stat,
	Typography,
} from '@turystack/react-ui'
import type { ReactNode } from 'react'

import { AcmeMark } from '@/components/audiences/acme-logo'
import { LANDING_FORMAT } from '@/components/audiences/landing-page/section'

/**
 * The hero's "product screenshot".
 *
 * The shot is the product itself, not a picture of it: a small overview
 * screen composed from real components inside a Card. react-ui's `Image`
 * could frame a PNG here, but a composition is live, follows the light and
 * dark theme, stays sharp at any width and needs no asset kept in step with
 * the product — and it is honest about being a composition. A product with
 * a real marketing render would swap this Card for
 * `<Image alt="…" loading="eager" ratio="16/9" src={shot} />`.
 *
 * It is a public page's picture, so it is mobile-first like the page: on a
 * phone it drops the navigation rail and keeps the revenue figure over the
 * chart, so no value is cut; the second figure joins from `sm`, and from
 * `md` it is the whole desktop screen. Figures are written by the formatters in reais
 * (`TXT-8`), compact so they fit a card: "R$ 284,1 mil".
 */

const REVENUE = [
	{
		last: 151_200,
		month: 'Apr',
		revenue: 168_400,
	},
	{
		last: 158_900,
		month: 'May',
		revenue: 181_700,
	},
	{
		last: 162_300,
		month: 'Jun',
		revenue: 204_900,
	},
	{
		last: 171_800,
		month: 'Jul',
		revenue: 226_300,
	},
	{
		last: 176_400,
		month: 'Aug',
		revenue: 251_800,
	},
	{
		last: 183_100,
		month: 'Sep',
		revenue: 284_120,
	},
]

const NAV = [
	{
		icon: LayoutDashboardIcon,
		label: 'Overview',
	},
	{
		icon: ShoppingCartIcon,
		label: 'Orders',
	},
	{
		icon: UsersIcon,
		label: 'Customers',
	},
	{
		icon: ReceiptIcon,
		label: 'Invoices',
	},
	{
		icon: BarChart3Icon,
		label: 'Reports',
	},
	{
		icon: SettingsIcon,
		label: 'Settings',
	},
]

const STATS: {
	label: string
	trend: ReactNode
	value: ReactNode
}[] = [
	{
		label: 'Revenue',
		trend: (
			<NumberText
				inheritColor
				signDisplay="always"
				size="inherit"
				value={0.124}
				variant="percent"
			/>
		),
		value: (
			<MoneyText
				inheritColor
				size="inherit"
				value={28_412_000}
				variant="compact"
				weight="inherit"
			/>
		),
	},
	{
		label: 'Orders',
		trend: (
			<NumberText
				inheritColor
				signDisplay="always"
				size="inherit"
				value={0.031}
				variant="percent"
			/>
		),
		value: (
			<NumberText
				inheritColor
				size="inherit"
				value={1284}
				weight="inherit"
			/>
		),
	},
	{
		label: 'New customers',
		trend: (
			<NumberText
				inheritColor
				signDisplay="always"
				size="inherit"
				value={0.086}
				variant="percent"
			/>
		),
		value: (
			<NumberText
				inheritColor
				size="inherit"
				value={316}
				weight="inherit"
			/>
		),
	},
]

/**
 * How many figures fit the width: the revenue alone on a phone, two from
 * `sm`, all three from `md` — a figure is never cut to fit.
 */
const HIDE_BELOW = [
	undefined,
	'sm',
	'md',
] as const

// Reais in the page's one locale (00-foundations › Formatação): BRL changes
// the symbol, never the locale — "R$1.3M", not "R$ 1,3 mi" in English copy.
const COMPACT_REAIS = new Intl.NumberFormat('en-US', {
	currency: 'BRL',
	maximumFractionDigits: 0,
	notation: 'compact',
	style: 'currency',
})

function formatThousands(value: number) {
	return COMPACT_REAIS.format(value)
}

/** `compact` drops the navigation rail at every width, for a narrow column. */
export function ProductShot({ compact = false }: { compact?: boolean }) {
	return (
		<FormatProvider format={LANDING_FORMAT}>
			<Card>
				<Card.Header bordered>
					<Flex
						align="center"
						justify="between"
					>
						<Flex
							align="center"
							gap="sm"
						>
							<AcmeMark size={18} />
							<Typography
								size="sm"
								weight="semibold"
							>
								Acme
							</Typography>
							<Typography
								size="sm"
								variant="muted"
							>
								/ Overview
							</Typography>
						</Flex>
						<Flex
							align="center"
							gap="sm"
						>
							<Badge
								size="sm"
								variant="success"
							>
								Live
							</Badge>
							<Avatar size="sm">MS</Avatar>
						</Flex>
					</Flex>
				</Card.Header>
				<Card.Content>
					<Grid
						columns={
							compact
								? 1
								: {
										base: 1,
										md: 4,
									}
						}
						gap="lg"
					>
						{compact ? null : (
							<Flex
								direction="column"
								gap="md"
								hideBelow="md"
							>
								{NAV.map(({ icon: Icon, label }, index) => (
									<Typography
										component="div"
										key={label}
										size="sm"
										variant={index === 0 ? 'default' : 'muted'}
										weight={index === 0 ? 'semibold' : 'normal'}
									>
										<Flex
											align="center"
											gap="sm"
										>
											<Icon size={16} />
											{label}
										</Flex>
									</Typography>
								))}
							</Flex>
						)}
						<Grid.Item
							span={
								compact
									? 1
									: {
											base: 1,
											md: 3,
										}
							}
						>
							<Flex
								direction="column"
								gap="md"
							>
								<Grid
									columns={
										compact
											? {
													base: 1,
													sm: 2,
												}
											: {
													base: 1,
													md: 3,
													sm: 2,
												}
									}
									gap="md"
								>
									{(compact ? STATS.slice(0, 2) : STATS).map((stat, index) => (
										<Box
											hideBelow={HIDE_BELOW[index]}
											key={stat.label}
										>
											<Card size="sm">
												<Card.Content>
													<Stat
														label={stat.label}
														trend={
															<Badge
																size="sm"
																variant="success"
															>
																{stat.trend}
															</Badge>
														}
														value={stat.value}
													/>
												</Card.Content>
											</Card>
										</Box>
									))}
								</Grid>
								<Chart
									compare={{
										key: 'last',
										label: 'Last year',
									}}
									data={REVENUE}
									emptyText="No revenue yet"
									height="sm"
									loadingText="Loading revenue"
									series={[
										{
											color: 1,
											key: 'revenue',
											label: 'Revenue',
										},
									]}
									title="Revenue by month"
									type="area"
									valueFormat={formatThousands}
									xKey="month"
								/>
							</Flex>
						</Grid.Item>
					</Grid>
				</Card.Content>
			</Card>
		</FormatProvider>
	)
}
