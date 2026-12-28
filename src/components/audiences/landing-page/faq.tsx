import { MailIcon } from '@turystack/react-icons'
import {
	Accordion,
	Badge,
	Button,
	Flex,
	Grid,
	Typography,
} from '@turystack/react-ui'

import {
	HREF,
	Section,
	SUPPORT_EMAIL,
} from '@/components/audiences/landing-page/section'

/**
 * The objections, answered — an accordion, one question open at a time
 * (`type="single"`), with the way to a person beside it: the support address
 * as a real `mailto:` link, so the visitor whose question is not on the list
 * still has somewhere to go.
 *
 * From `lg` the heading and the contact take the left third and the
 * questions the right two; on a phone they stack, heading and contact first.
 * `size="lg"` is the marketing scale: base-size questions and answers,
 * roomier rows that are well past 44px to tap.
 *
 * - `closed` — every question closed, the list scanned by its questions
 * - `one-open` — one answer open; opening another closes it
 */
export type FaqVariant = 'closed' | 'one-open'

const QUESTIONS = [
	{
		answer:
			'Fourteen days of Acme Pro, with every feature. No card is asked for, and nothing is charged when it ends unless you choose a plan.',
		question: 'How does the free trial work?',
	},
	{
		answer:
			'Yes. Upload a CSV of customers, products and open orders, or connect your store and we bring the last 12 months in.',
		question: 'Can I import from my spreadsheets?',
	},
	{
		answer:
			'Pix, card and boleto. Plans can be paid monthly or once a year, and a year costs ten months: two months free.',
		question: 'Which payment methods do you accept?',
	},
	{
		answer:
			'Any time, from the billing page. You keep access until the end of the period already paid, and can export all your data.',
		question: 'Can I cancel whenever I want?',
	},
	{
		answer:
			'Data is stored in São Paulo, encrypted at rest and in transit, and we follow the LGPD. Acme Business adds SSO and an audit trail.',
		question: 'Where is my data kept?',
	},
	{
		answer:
			'Email on every plan, priority chat on Acme Pro, and a named account manager on Acme Business.',
		question: 'What support do I get?',
	},
	{
		answer:
			'Yes. Change plans from the billing page; the difference is prorated to the day, up or down.',
		question: 'Can I change plans later?',
	},
	{
		answer:
			'The major store platforms, marketplaces and business messaging apps out of the box, and an API for anything else.',
		question: 'Which tools does Acme connect to?',
	},
]

function Contact() {
	return (
		<Flex
			align="start"
			direction="column"
			gap="md"
		>
			<Badge variant="outline">FAQ</Badge>
			<Typography
				component="h2"
				size={{
					base: '3xl',
					md: '4xl',
				}}
				weight="bold"
			>
				Questions before you start
			</Typography>
			<Typography
				component="p"
				variant="muted"
			>
				Not on the list? Write to us — a person answers within one business day.
			</Typography>
			<Button
				href={HREF.support}
				leftSection={<MailIcon />}
				size="lg"
				variant="outline"
			>
				{SUPPORT_EMAIL}
			</Button>
		</Flex>
	)
}

export function Faq({ id, variant }: { id?: string; variant: FaqVariant }) {
	return (
		<Section id={id}>
			<Grid
				columns={{
					base: 1,
					lg: 3,
				}}
				gap="xl"
			>
				<Contact />
				<Grid.Item
					span={{
						base: 1,
						lg: 2,
					}}
				>
					<Accordion
						collapsible
						defaultValue={
							variant === 'one-open' ? QUESTIONS[0]?.question : undefined
						}
						size="lg"
						type="single"
					>
						{QUESTIONS.map(({ answer, question }) => (
							<Accordion.Item
								key={question}
								value={question}
							>
								<Accordion.Trigger>{question}</Accordion.Trigger>
								<Accordion.Content>
									<Typography
										component="p"
										variant="muted"
									>
										{answer}
									</Typography>
								</Accordion.Content>
							</Accordion.Item>
						))}
					</Accordion>
				</Grid.Item>
			</Grid>
		</Section>
	)
}
