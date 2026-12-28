import {
	AnchorNav,
	Box,
	Button,
	Card,
	Container,
	DateText,
	Flex,
	FormatProvider,
	Grid,
	Layout,
	Separator,
	Typography,
} from '@turystack/react-ui'

import { Footer } from '@/components/audiences/landing-page/footer'
import { SiteHeader } from '@/components/audiences/landing-page/header'
import {
	HREF,
	LANDING_FORMAT,
	SUPPORT_EMAIL,
} from '@/components/audiences/landing-page/section'

/**
 * A legal page of the site — the privacy policy — under the same header and
 * footer as the landing.
 *
 * It opens with the title and the date it was last updated, written out by
 * the formatter (`DateText`, `TXT-8`), then an index of its sections with
 * anchors (`AnchorNav`, which follows the scroll). From `lg` the index is a
 * sticky column beside the text; on a phone it is a card above the text, so
 * the reader sees the whole outline before the first section. It ends with
 * the address that answers questions about it — never a sales call to action
 * (16-landing › legal pages).
 */
// A calendar day, built in local time: an ISO date string is read as UTC
// midnight and lands on the day before west of Greenwich.
const LAST_UPDATED = new Date(2026, 10, 12)

const SECTIONS = [
	{
		body: [
			'This policy explains what Acme Tecnologia Ltda. collects when you use the Acme website and app, why, and what you can ask us to do with it. It applies to every plan.',
		],
		id: 'scope',
		title: 'Who this policy covers',
	},
	{
		body: [
			'Your name, email and phone when you sign up; the company name and CNPJ for invoices; and the orders, customers and payments your team records in the workspace.',
			'We also keep technical logs — IP address, browser and the pages you open — for 90 days, to keep the service secure.',
		],
		id: 'data-we-collect',
		title: 'What we collect',
	},
	{
		body: [
			'To run the workspace, send the invoices and reminders you set up, answer support requests and charge your plan. We do not sell personal data, and we do not use your customers’ data for advertising.',
		],
		id: 'how-we-use-it',
		title: 'How we use it',
	},
	{
		body: [
			'Only with the processors that run the service — hosting in São Paulo, the payment provider and the email provider — under contracts that bind them to this policy.',
		],
		id: 'sharing',
		title: 'Who we share it with',
	},
	{
		body: [
			'Under the LGPD you can ask to see, correct, export or delete your data, and to withdraw a consent you gave. Deleting your account erases the workspace within 30 days; invoices are kept for the five years tax law requires.',
		],
		id: 'your-rights',
		title: 'Your rights',
	},
	{
		body: [
			'When this policy changes we update the date at the top and, for a change that affects you, email the workspace owner 30 days before it applies.',
		],
		id: 'changes',
		title: 'Changes to this policy',
	},
]

const INDEX = SECTIONS.map(({ id, title }) => ({
	id,
	label: title,
}))

function Index() {
	return <AnchorNav items={INDEX} />
}

function Body() {
	return (
		<Flex
			direction="column"
			gap="xl"
		>
			{SECTIONS.map(({ body, id, title }) => (
				<Flex
					direction="column"
					gap="sm"
					id={id}
					key={id}
				>
					<Typography
						component="h2"
						size={{
							base: 'xl',
							md: '2xl',
						}}
						weight="semibold"
					>
						{title}
					</Typography>
					{body.map((paragraph) => (
						<Typography
							component="p"
							key={paragraph}
							variant="muted"
						>
							{paragraph}
						</Typography>
					))}
				</Flex>
			))}
			<Separator />
			<Flex
				align="start"
				direction="column"
				gap="sm"
			>
				<Typography
					component="p"
					variant="muted"
				>
					Questions about this policy or your data? Our data protection officer
					answers at
				</Typography>
				<Button
					href={HREF.support}
					size="lg"
					variant="outline"
				>
					{SUPPORT_EMAIL}
				</Button>
			</Flex>
		</Flex>
	)
}

export function LegalPage() {
	return (
		<FormatProvider format={LANDING_FORMAT}>
			<Layout height="fill">
				<SiteHeader />
				<Layout.Main>
					<Layout.Content padding="none">
						<Box paddingY="2xl">
							<Container
								maxWidth="lg"
								paddingX="md"
							>
								<Flex
									direction="column"
									gap="xl"
								>
									<Flex
										direction="column"
										gap="sm"
									>
										<Typography
											component="h1"
											size={{
												base: '3xl',
												md: '5xl',
											}}
											weight="bold"
										>
											Privacy policy
										</Typography>
										<Typography
											component="p"
											variant="muted"
										>
											Last updated on{' '}
											{/* Spelled out, never 11/12/2026 (16-landing). */}
											<DateText
												format="MMMM d, yyyy"
												inheritColor
												size="inherit"
												value={LAST_UPDATED}
											/>
										</Typography>
									</Flex>
									<Grid
										align="start"
										columns={{
											base: 1,
											lg: 4,
										}}
										gap="xl"
									>
										<Box hideAbove="lg">
											<Card size="sm">
												<Card.Header>
													<Card.Title headingLevel={2}>On this page</Card.Title>
												</Card.Header>
												<Card.Content>
													<Index />
												</Card.Content>
											</Card>
										</Box>
										<Box
											hideBelow="lg"
											position="sticky"
										>
											<Index />
										</Box>
										<Grid.Item
											span={{
												base: 1,
												lg: 3,
											}}
										>
											<Body />
										</Grid.Item>
									</Grid>
								</Flex>
							</Container>
						</Box>
						<Footer variant="simple" />
					</Layout.Content>
				</Layout.Main>
			</Layout>
		</FormatProvider>
	)
}
