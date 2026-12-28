import { Layout } from '@turystack/react-ui'

import { CallToAction } from '@/components/audiences/landing-page/call-to-action'
import { Faq } from '@/components/audiences/landing-page/faq'
import { Features } from '@/components/audiences/landing-page/features'
import { Footer } from '@/components/audiences/landing-page/footer'
import { SiteHeader } from '@/components/audiences/landing-page/header'
import { Hero } from '@/components/audiences/landing-page/hero'
import { LegalPage } from '@/components/audiences/landing-page/legal'
import { NotFoundPage } from '@/components/audiences/landing-page/not-found'
import { Pricing } from '@/components/audiences/landing-page/pricing'
import { SocialProof } from '@/components/audiences/landing-page/social-proof'

/**
 * The site's pages, each under the same header and footer.
 *
 * - `recommended` — the landing: every section in the order the SaaS
 *   templates converge on — header, hero, logos, features, the long-form
 *   features, testimonials, pricing, FAQ, the closing call to action,
 *   footer. One action with one label throughout ("Start free trial", the
 *   sign-up, in the header, the hero and the closing band; each plan buys
 *   itself as "Choose Acme Pro"), and one closing ask: the footer adds none
 * - `not-found` — the site's 404 (not-found.tsx)
 * - `legal` — the privacy policy, dated and indexed (legal.tsx)
 *
 * The header is the shell's own `Layout.Header`, outside `Layout.Content` —
 * the one box that scrolls — so it stays on screen the whole way down, solid,
 * and condenses once the page leaves its top (`condenseOnScroll`). Its
 * Product, Pricing and Customers links are anchors to the sections carrying
 * those ids. Two sections carry the muted background (the feature grid and
 * the closing band); everything else sits on the page colour, so the
 * alternation reads as rhythm rather than stripes.
 */
export type FullPageVariant = 'recommended' | 'not-found' | 'legal'

export function FullPage({ variant }: { variant: FullPageVariant }) {
	if (variant === 'not-found') {
		return <NotFoundPage />
	}

	if (variant === 'legal') {
		return <LegalPage />
	}

	return (
		<Layout height="fill">
			<SiteHeader />
			<Layout.Main>
				<Layout.Content padding="none">
					<Hero variant="centered-with-screenshot" />
					<SocialProof variant="logos" />
					<Features
						bg="muted"
						id="features"
						variant="grid"
					/>
					<Features variant="alternating" />
					<SocialProof
						id="customers"
						variant="testimonials"
					/>
					<Pricing
						compare
						id="pricing"
						variant="tiers"
					/>
					<Faq
						id="faq"
						variant="one-open"
					/>
					<CallToAction variant="banner" />
					<Footer variant="columns" />
				</Layout.Content>
			</Layout.Main>
		</Layout>
	)
}
