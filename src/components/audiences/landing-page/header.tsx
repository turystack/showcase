import { MenuIcon } from '@turystack/react-icons'
import {
	Box,
	Button,
	Flex,
	Layout,
	Separator,
	Sheet,
	useIsMobile,
} from '@turystack/react-ui'
import { useEffect, useState } from 'react'

import { AcmeLogo } from '@/components/audiences/acme-logo'
import { Features } from '@/components/audiences/landing-page/features'
import { Hero } from '@/components/audiences/landing-page/hero'
import {
	HREF,
	PRIMARY_CTA,
	pathOf,
	SIGN_IN,
} from '@/components/audiences/landing-page/section'
import { SocialProof } from '@/components/audiences/landing-page/social-proof'

/**
 * The marketing header: the logo, four links, "Sign in" as a text link
 * (tertiary) and the page's one action outlined — the hero below holds the
 * screen's filled button, so the bar repeats the label without competing
 * with it. No mega-menu, no search, no language picker: whatever is cut from
 * here lives in the footer.
 *
 * Every variant is sticky and condenses once the page scrolls
 * (`condenseOnScroll`): the bar drops from 64 to 48px and shows its border.
 * Its background is always the page's solid colour (`bg-background`), so
 * nothing that scrolls under it shows through and the links keep their
 * contrast over any section.
 *
 * - `minimal` — links beside the logo, actions at the far end
 * - `centered` — links on the bar's true centre (`Layout.Header
 *   centerSection`), however wide the logo and the actions either side are
 * - `scrolled` — the minimal bar after the page has scrolled: condensed,
 *   bordered, solid, over the content
 * - `menu-open` — the phone menu, open. Below 768px (`md`) the four links and
 *   "Sign in" leave the bar (`hideBelow="md"`) and a 44px menu button takes
 *   their place (`hideAbove="md"`). It opens a sheet from the right whose
 *   backdrop dims the rest of the page — never a half-screen panel with the
 *   hero cut below it — that closes with ✕ and Esc and ends on the primary
 *   action. On a wide screen there is no menu: the links sit in the bar
 *
 * The bar sits outside `Layout.Content`, the one box that scrolls, so it stays
 * on screen without being sticky itself. The links are real links
 * (`Button href`): the three in-page ones jump to the sections of the full
 * page, Docs leaves it.
 */
export type HeaderVariant = 'minimal' | 'centered' | 'scrolled' | 'menu-open'

const LINKS = [
	{
		href: '#features',
		label: 'Product',
	},
	{
		href: '#pricing',
		label: 'Pricing',
	},
	{
		href: '#customers',
		label: 'Customers',
	},
	{
		href: pathOf('Docs'),
		label: 'Docs',
	},
]

function NavLinks() {
	return (
		<Flex
			align="center"
			gap="lg"
			hideBelow="md"
		>
			{LINKS.map(({ href, label }) => (
				<Button
					href={href}
					key={label}
					variant="link-muted"
				>
					{label}
				</Button>
			))}
		</Flex>
	)
}

/**
 * The phone menu: a 44px icon button that only exists below `md`, and the
 * sheet it opens with the same links as full-width 44px rows, then "Sign in"
 * and the primary action, filled — inside the sheet it is the one action.
 * Following a link closes the sheet, so an in-page jump lands on its section
 * instead of behind the backdrop.
 *
 * `startOpen` is the `menu-open` state: the sheet opens on arrival, but only
 * where the menu exists — on a wide screen the button is gone and there is
 * nothing to open.
 */
function MobileMenu({ startOpen = false }: { startOpen?: boolean }) {
	const isMobile = useIsMobile()
	const [open, setOpen] = useState(false)
	const close = () => setOpen(false)

	useEffect(() => {
		setOpen(startOpen && isMobile)
	}, [
		startOpen,
		isMobile,
	])

	return (
		<Box hideAbove="md">
			<Button
				ariaLabel="Open menu"
				onClick={() => setOpen(true)}
				size="icon-lg"
				variant="ghost"
			>
				<MenuIcon size={22} />
			</Button>
			<Sheet
				onChange={setOpen}
				open={open}
				side="right"
				size="full"
			>
				<Sheet.Header
					bordered
					closable
				>
					<Sheet.Header.Title>Menu</Sheet.Header.Title>
				</Sheet.Header>
				<Sheet.Body>
					<Flex
						direction="column"
						gap="md"
					>
						<Flex
							direction="column"
							gap="xs"
						>
							{LINKS.map(({ href, label }) => (
								<Button
									align="start"
									block
									href={href}
									key={label}
									onClick={close}
									size="lg"
									variant="ghost"
								>
									{label}
								</Button>
							))}
						</Flex>
						<Separator />
						<Button
							block
							href={HREF.signIn}
							onClick={close}
							size="lg"
							variant="outline"
						>
							{SIGN_IN}
						</Button>
						<Button
							block
							href={HREF.signUp}
							onClick={close}
							size="lg"
						>
							{PRIMARY_CTA}
						</Button>
					</Flex>
				</Sheet.Body>
			</Sheet>
		</Box>
	)
}

function Actions({ menuOpen = false }: { menuOpen?: boolean }) {
	return (
		<Flex
			align="center"
			gap="sm"
			justify="end"
		>
			<Box hideBelow="md">
				<Button
					href={HREF.signIn}
					variant="link-muted"
				>
					{SIGN_IN}
				</Button>
			</Box>
			<Button
				href={HREF.signUp}
				size="lg"
				variant="outline"
			>
				{PRIMARY_CTA}
			</Button>
			<MobileMenu startOpen={menuOpen} />
		</Flex>
	)
}

/**
 * The bar alone, for the full page, the 404 and the legal page to reuse.
 *
 * The row variants cap the bar's content at the sections' width
 * (`maxWidth="lg"`, padding `md`), the same edges as every section's
 * `Container maxWidth="lg" paddingX="md"`, so the logo lines up with the
 * headings below. The centred one is the header's three-column bar, which
 * spans the whole width with the shell's gutter.
 *
 * On a phone the bar keeps the logo, the outlined action (44px tall) and the
 * menu button — 320px of a 390px screen, so nothing clips.
 */
export function SiteHeader({
	menuOpen = false,
	variant = 'minimal',
}: {
	menuOpen?: boolean
	variant?: 'minimal' | 'centered'
}) {
	if (variant === 'centered') {
		return (
			<Layout.Header
				centerSection={<NavLinks />}
				condenseOnScroll
				leftSection={<AcmeLogo />}
				rightSection={<Actions menuOpen={menuOpen} />}
				size="lg"
			/>
		)
	}

	return (
		<Layout.Header
			condenseOnScroll
			leftSection={
				<Flex
					align="center"
					gap="xl"
				>
					<AcmeLogo />
					<NavLinks />
				</Flex>
			}
			maxWidth="lg"
			padding="md"
			rightSection={<Actions menuOpen={menuOpen} />}
			size="lg"
		/>
	)
}

/** The pane the `scrolled` state starts part-way down. */
const SCROLLED_PANE = 'landing-header-scrolled'

/**
 * The `scrolled` state, reached the way a visitor reaches it: the pane is
 * moved down once on arrival, and the bar condenses on that scroll like on
 * any other. Scroll back to the top to see it restore.
 */
function useStartScrolled(enabled: boolean) {
	useEffect(() => {
		if (!enabled) {
			return
		}
		document.getElementById(SCROLLED_PANE)?.scrollTo({
			top: 720,
		})
	}, [
		enabled,
	])
}

/**
 * The header over the page it heads, so it is judged in place: over the
 * hero, with sections enough below it to scroll and watch it condense.
 */
export function Header({ variant }: { variant: HeaderVariant }) {
	useStartScrolled(variant === 'scrolled')

	return (
		<Layout height="fill">
			<SiteHeader
				menuOpen={variant === 'menu-open'}
				variant={variant === 'centered' ? 'centered' : 'minimal'}
			/>
			<Layout.Main>
				<Layout.Content
					id={SCROLLED_PANE}
					padding="none"
				>
					<Hero variant="centered" />
					<Features
						bg="muted"
						variant="grid"
					/>
					<SocialProof variant="testimonials" />
				</Layout.Content>
			</Layout.Main>
		</Layout>
	)
}
