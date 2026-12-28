import {
	AtomIcon,
	CompassIcon,
	LayersIcon,
	LeafIcon,
	MessageSquareIcon,
	SendIcon,
	SunIcon,
	WavesIcon,
} from '@turystack/react-icons'
import {
	Avatar,
	Card,
	Container,
	Flex,
	Grid,
	NumberText,
	Typography,
} from '@turystack/react-ui'

import {
	Section,
	SectionHeading,
} from '@/components/audiences/landing-page/section'

/**
 * Why to believe it.
 *
 * - `logos` — six monochrome customer marks under one line of context, right
 *   below the hero
 * - `featured` — one long quote, large, with the person and their company
 * - `testimonials` — three short quotes in cards, each with a face, a name and
 *   a role
 *
 * Every quote carries a full name, a role, the company and its city — proof
 * a visitor can place, never an anonymous "Happy customer". The customer
 * marks are not artwork: they are a react-icons glyph beside a wordmark, set
 * in the muted text colour so none shouts louder than another.
 */
export type SocialProofVariant = 'logos' | 'featured' | 'testimonials'

const CUSTOMERS = [
	{
		icon: CompassIcon,
		name: 'Moura Móveis',
	},
	{
		icon: LayersIcon,
		name: 'Vértice Peças',
	},
	{
		icon: SunIcon,
		name: 'Lume Cosméticos',
	},
	{
		icon: AtomIcon,
		name: 'Orla Livros',
	},
	{
		icon: LeafIcon,
		name: 'Pinhal Cafés',
	},
	{
		icon: SendIcon,
		name: 'Kairós Pet',
	},
]

function Logos() {
	return (
		<Flex
			direction="column"
			gap="lg"
		>
			<Typography
				align="center"
				component="p"
				size="sm"
				variant="muted"
			>
				Run on Acme by{' '}
				<NumberText
					inheritColor
					size="inherit"
					value={2140}
				/>{' '}
				shops and distributors across Brazil
			</Typography>
			<Flex
				align="center"
				gap="xl"
				justify="between"
				wrap="wrap"
			>
				{CUSTOMERS.map(({ icon: Icon, name }) => (
					<Typography
						component="div"
						key={name}
						size="xl"
						variant="muted"
						weight="semibold"
					>
						<Flex
							align="center"
							gap="sm"
						>
							<Icon size={22} />
							{name}
						</Flex>
					</Typography>
				))}
			</Flex>
		</Flex>
	)
}

function Person({
	initials,
	jobTitle,
	name,
}: {
	initials: string
	jobTitle: string
	name: string
}) {
	return (
		<Flex
			align="center"
			gap="sm"
		>
			<Avatar>{initials}</Avatar>
			<Flex direction="column">
				<Typography
					size="sm"
					weight="semibold"
				>
					{name}
				</Typography>
				<Typography
					size="sm"
					variant="muted"
				>
					{jobTitle}
				</Typography>
			</Flex>
		</Flex>
	)
}

function Featured() {
	return (
		<Container maxWidth="md">
			<Flex
				align="center"
				direction="column"
				gap="lg"
			>
				<Typography
					component="div"
					size="xl"
					variant="muted"
					weight="semibold"
				>
					<Flex
						align="center"
						gap="sm"
					>
						<WavesIcon size={22} />
						Cascata Bebidas
					</Flex>
				</Typography>
				<Typography
					align="center"
					component="p"
					size={{
						base: 'xl',
						md: '3xl',
					}}
					weight="medium"
				>
					“We closed September in two days instead of eight. Orders, invoices
					and the numbers finally live in the same place.”
				</Typography>
				<Person
					initials="CF"
					jobTitle="Head of operations, Cascata Bebidas · Joinville"
					name="Camila Ferreira"
				/>
			</Flex>
		</Container>
	)
}

const TESTIMONIALS = [
	{
		initials: 'RL',
		name: 'Renato Leal',
		quote:
			'Our store, the marketplace and WhatsApp used to mean three spreadsheets. Now it is one queue, and stock stopped going negative.',
		role: 'COO, Moura Móveis · Curitiba',
	},
	{
		initials: 'JP',
		name: 'Júlia Prado',
		quote:
			'Overdue invoices dropped by a third in the first quarter, and nobody on the team sends reminders by hand anymore.',
		role: 'Finance lead, Lume Cosméticos · Recife',
	},
	{
		initials: 'TN',
		name: 'Thiago Nunes',
		quote:
			'The audit trail sold it to our accountant. Every price change has a name and a time next to it.',
		role: 'Founder, Kairós Pet · Belo Horizonte',
	},
]

function Testimonials() {
	return (
		<Flex
			direction="column"
			gap="xl"
		>
			<SectionHeading
				description="Shops and distributors that moved their operation to Acme, in their own words."
				eyebrow="Customers"
				title="Less copying, more closing"
			/>
			<Grid
				columns={{
					base: 1,
					md: 3,
				}}
				gap="lg"
			>
				{TESTIMONIALS.map((testimonial) => (
					<Card key={testimonial.name}>
						<Card.Content>
							<Flex
								direction="column"
								gap="md"
							>
								<Typography
									component="div"
									variant="muted"
								>
									<MessageSquareIcon size={20} />
								</Typography>
								<Typography component="p">{testimonial.quote}</Typography>
							</Flex>
						</Card.Content>
						<Card.Footer>
							<Person
								initials={testimonial.initials}
								jobTitle={testimonial.role}
								name={testimonial.name}
							/>
						</Card.Footer>
					</Card>
				))}
			</Grid>
		</Flex>
	)
}

export function SocialProof({
	id,
	variant,
}: {
	id?: string
	variant: SocialProofVariant
}) {
	if (variant === 'logos') {
		return (
			<Section
				id={id}
				spacing="md"
			>
				<Logos />
			</Section>
		)
	}

	return (
		<Section id={id}>
			{variant === 'featured' ? <Featured /> : <Testimonials />}
		</Section>
	)
}
