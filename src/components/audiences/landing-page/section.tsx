import {
	Badge,
	Box,
	Container,
	Flex,
	FormatProvider,
	Typography,
} from '@turystack/react-ui'
import type { PropsWithChildren, ReactNode } from 'react'

/**
 * The landing page's one rhythm, shared by every section.
 *
 * A section is a full-width band (so a muted background reaches both edges)
 * holding the page's single `Container` — `lg`, 1152px, with the shell's 24px
 * gutter inside it — so every section's left edge is the same line, and the
 * same line as the header's logo.
 *
 * - `xl` — 96px a side, the hero's: the first screen breathes the most
 * - `lg` — 64px a side, the generous band every content section uses
 * - `md` — 32px a side, the tighter band of the logo strip and the footer
 *
 * `id` makes the band an in-page anchor, the target of the header's links.
 */
export type SectionSpacing = 'md' | 'lg' | 'xl'

/**
 * The site's one locale, for words and for figures alike (00-foundations ›
 * Formatação, TXT-8): the copy is English, so numbers, dates and money are
 * written the English way. Prices are reais — the currency changes the
 * symbol, never the locale: "R$990.00", not "R$ 990,00" beside English.
 */
export const LANDING_FORMAT = {
	currency: 'brl',
	locale: 'en-US',
} as const

const PADDING_Y = {
	lg: '2xl',
	md: 'xl',
	xl: '3xl',
} as const

export function Section({
	bg,
	children,
	id,
	spacing = 'lg',
}: PropsWithChildren<{
	bg?: 'muted'
	id?: string
	spacing?: SectionSpacing
}>) {
	return (
		<FormatProvider format={LANDING_FORMAT}>
			<Box
				bg={bg}
				id={id}
				paddingY={PADDING_Y[spacing]}
				width="full"
			>
				<Container
					maxWidth="lg"
					paddingX="md"
				>
					{children}
				</Container>
			</Box>
		</FormatProvider>
	)
}

/**
 * Eyebrow, H2 and one line of description, centred above a section's content.
 *
 * The title is set mobile-first: `3xl` on a phone, so a two-line heading
 * stays two lines at 390px, and `4xl` from `md`.
 */
export function SectionHeading({
	description,
	eyebrow,
	title,
}: {
	description?: ReactNode
	eyebrow?: ReactNode
	title: ReactNode
}) {
	return (
		<Flex
			align="center"
			direction="column"
			gap="md"
		>
			{eyebrow ? <Badge variant="outline">{eyebrow}</Badge> : null}
			<Typography
				align="center"
				component="h2"
				size={{
					base: '3xl',
					md: '4xl',
				}}
				weight="bold"
			>
				{title}
			</Typography>
			{description ? (
				<Typography
					align="center"
					centered
					component="p"
					maxWidth="lg"
					size={{
						base: 'base',
						md: 'lg',
					}}
					variant="muted"
				>
					{description}
				</Typography>
			) : null}
		</Flex>
	)
}

/**
 * The page's main action — the sign-up, no card — spelled the same in the
 * header, the hero, the phone menu and the closing call to action, and on the
 * full page, where all of them meet. A specific verb, not "Get started".
 * The plans' buttons are a different action, buying a plan in the checkout,
 * so they carry their own label: "Choose Acme Pro" (pricing.tsx).
 * Two labels for one action make a visitor wonder whether they are the same
 * thing (16-landing › one action, one label).
 *
 * One filled button per screen: the hero's, the recommended plan's and the
 * closing band's each own the screen they sit on. The header repeats the
 * label outlined, because it shares every screen with one of them.
 */
export const PRIMARY_CTA = 'Start free trial'

/**
 * The secondary path for a visitor not ready to sign up — at most one, always
 * outlined, and only beside the primary.
 */
export const SECONDARY_CTA = 'Book a demo'

/** The header's tertiary action, a text link. */
export const SIGN_IN = 'Sign in'

/** The address the FAQ, the legal page and the 404 point at. */
export const SUPPORT_EMAIL = 'help@acme.com.br'

/**
 * Where the actions go. They navigate — to the sign-up, the demo booking,
 * the sign-in — so each is a `Button href`, a real link, not a button with a
 * click handler.
 */
export const HREF = {
	contactSales: '/contact-sales',
	demo: '/demo',
	home: '/',
	signIn: '/sign-in',
	signUp: '/sign-up',
	support: `mailto:${SUPPORT_EMAIL}`,
} as const

/** The checkout's own cycle names, so the hand-off needs no translation. */
export type BillingCycle = 'monthly' | 'annual'

/**
 * A plan button's destination: the checkout, already on the plan and the
 * cycle the visitor picked, so it opens on the price they just read
 * (15-checkout) — `/checkout/acme-pro?cycle=annual`, the address the
 * checkout itself returns to after sign-in.
 */
export function checkoutHref(plan: string, cycle: BillingCycle) {
	return `/checkout/${plan}?cycle=${cycle}`
}

/** A link's path from its label: "API reference" → "/api-reference". */
export function pathOf(label: string) {
	return `/${label.toLowerCase().replaceAll(' ', '-')}`
}
