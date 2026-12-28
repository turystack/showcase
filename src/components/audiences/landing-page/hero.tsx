import {
	Button,
	Container,
	Flex,
	Grid,
	NumberText,
	Rating,
	Typography,
} from '@turystack/react-ui'

import { ProductShot } from '@/components/audiences/landing-page/product-shot'
import {
	HREF,
	PRIMARY_CTA,
	SECONDARY_CTA,
	Section,
} from '@/components/audiences/landing-page/section'

/**
 * The first screen: the promise and the primary action.
 *
 * Anatomy, in every variant: a headline of one idea, one or two short
 * support sentences, the primary action filled and one secondary outlined,
 * then the quick proof — the rating and how many teams gave it — and the
 * trial terms. No third action, no carousel, no announcement badge competing
 * with the headline.
 *
 * Mobile-first: the headline is `4xl` on a phone, three lines at 390px, and
 * grows from `md`; the buttons are 44px (`size="lg"`) and wrap under each
 * other when the row runs out.
 *
 * - `centered-with-screenshot` — the SaaS default: copy centred, the product
 *   underneath it
 * - `centered` — copy only, for a product that is hard to show in one frame
 * - `split` — copy beside the product, which keeps the action above the fold
 *   on a short screen; below 1024px the product drops under the copy
 */
export type HeroVariant = 'centered-with-screenshot' | 'centered' | 'split'

const HEADLINE = 'Your whole back office in one place'

const DESCRIPTION =
	'Orders, invoices and customers in one workspace. No more copying numbers between spreadsheets.'

/**
 * The quick proof: five stars, the score and the number of teams, written by
 * the formatter (`TXT-8`), then the trial terms.
 */
function Proof({ center }: { center: boolean }) {
	return (
		<Flex
			align={center ? 'center' : 'start'}
			direction="column"
			gap="sm"
		>
			<Flex
				align="center"
				gap="sm"
				justify={center ? 'center' : 'start'}
				wrap="wrap"
			>
				<Rating
					ariaLabel="Rated 4.8 out of 5"
					readOnly
					size={16}
					value={5}
				/>
				<Typography
					component="p"
					size="sm"
				>
					<NumberText
						inheritColor
						size="inherit"
						value={4.8}
						weight="semibold"
					/>{' '}
					from{' '}
					<NumberText
						inheritColor
						size="inherit"
						value={2140}
						weight="inherit"
					/>{' '}
					operations teams
				</Typography>
			</Flex>
			<Typography
				align={center ? 'center' : 'left'}
				component="p"
				size="sm"
				variant="muted"
			>
				14 days free · No card required · Cancel anytime
			</Typography>
		</Flex>
	)
}

function Actions({ center }: { center: boolean }) {
	return (
		<Flex
			direction="column"
			gap="lg"
		>
			<Flex
				gap="sm"
				justify={center ? 'center' : 'start'}
				wrap="wrap"
			>
				<Button
					href={HREF.signUp}
					size="lg"
				>
					{PRIMARY_CTA}
				</Button>
				<Button
					href={HREF.demo}
					size="lg"
					variant="outline"
				>
					{SECONDARY_CTA}
				</Button>
			</Flex>
			<Proof center={center} />
		</Flex>
	)
}

function CenteredCopy() {
	return (
		<Container
			maxWidth="md"
			textAlign="center"
		>
			<Flex
				align="center"
				direction="column"
				gap="lg"
			>
				<Typography
					align="center"
					component="h1"
					size={{
						base: '4xl',
						md: '6xl',
					}}
					weight="bold"
				>
					{HEADLINE}
				</Typography>
				<Typography
					align="center"
					centered
					component="p"
					maxWidth="lg"
					size={{
						base: 'lg',
						md: 'xl',
					}}
					variant="muted"
				>
					{DESCRIPTION}
				</Typography>
				<Actions center />
			</Flex>
		</Container>
	)
}

export function Hero({ variant }: { variant: HeroVariant }) {
	if (variant === 'split') {
		return (
			<Section spacing="xl">
				<Grid
					align="center"
					columns={{
						base: 1,
						lg: 2,
					}}
					gap="xl"
				>
					<Flex
						align="start"
						direction="column"
						gap="lg"
					>
						<Typography
							component="h1"
							size={{
								base: '4xl',
								lg: '5xl',
							}}
							weight="bold"
						>
							{HEADLINE}
						</Typography>
						<Typography
							component="p"
							size={{
								base: 'lg',
								md: 'xl',
							}}
							variant="muted"
						>
							{DESCRIPTION}
						</Typography>
						<Actions center={false} />
					</Flex>
					<ProductShot compact />
				</Grid>
			</Section>
		)
	}

	return (
		<Section spacing="xl">
			<Flex
				direction="column"
				gap="xl"
			>
				<CenteredCopy />
				{variant === 'centered-with-screenshot' ? <ProductShot /> : null}
			</Flex>
		</Section>
	)
}
