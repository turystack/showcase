import {
	FacebookIcon,
	GlobeIcon,
	InstagramIcon,
	XSocialIcon,
} from '@turystack/react-icons'
import {
	Button,
	Flex,
	Grid,
	Select,
	Separator,
	Typography,
} from '@turystack/react-ui'
import { useState } from 'react'

import { AcmeLogo } from '@/components/audiences/acme-logo'
import { pathOf, Section } from '@/components/audiences/landing-page/section'

/**
 * Links, legal, language and the socials — and where the links cut from the
 * header go. No call to action: the closing band above it is the page's last
 * ask, and a second "Ready to start?" here would stack two (16-landing).
 *
 * - `simple` — the logo, five links and the socials on one row, then the
 *   legal row: copyright, the three legal links and the language
 * - `columns` — the logo, a tagline and the socials, three groups of four
 *   links, then the same legal row. On a phone the groups fold to two a row,
 *   under the logo
 *
 * Every group heading and every link is the same size (`sm`), so no column
 * reads louder than another; the links are `link-muted` — muted text that
 * turns foreground on hover — with no padding of their own, so a column
 * starts on the same edge as its heading. The fine print is `sm` in the
 * muted foreground, the token pair the theme holds to contrast (`AXS-9`),
 * never a lighter grey.
 */
export type FooterVariant = 'simple' | 'columns'

const SIMPLE_LINKS = [
	'Product',
	'Pricing',
	'Customers',
	'Docs',
	'Status',
]

const GROUPS = [
	{
		links: [
			'Features',
			'Pricing',
			'Integrations',
			'Changelog',
		],
		title: 'Product',
	},
	{
		links: [
			'About',
			'Customers',
			'Careers',
			'Contact',
		],
		title: 'Company',
	},
	{
		links: [
			'Docs',
			'Guides',
			'API reference',
			'Status',
		],
		title: 'Resources',
	},
]

/** Terms, privacy and the way to delete an account — on every footer. */
const LEGAL = [
	{
		href: '/legal/terms',
		label: 'Terms of use',
	},
	{
		href: '/legal/privacy',
		label: 'Privacy policy',
	},
	{
		href: '/legal/delete-account',
		label: 'Delete account',
	},
]

const SOCIALS = [
	{
		href: 'https://instagram.com/acme.br',
		icon: InstagramIcon,
		label: 'Acme on Instagram',
	},
	{
		href: 'https://x.com/acme_br',
		icon: XSocialIcon,
		label: 'Acme on X',
	},
	{
		href: 'https://facebook.com/acme.br',
		icon: FacebookIcon,
		label: 'Acme on Facebook',
	},
]

/** Each language named in itself, so a reader finds theirs in any one. */
const LANGUAGES = [
	{
		label: 'English',
		value: 'en',
	},
	{
		label: 'Português (Brasil)',
		value: 'pt-BR',
	},
	{
		label: 'Español',
		value: 'es',
	},
]

const COPYRIGHT = '© 2026 Acme Tecnologia Ltda. · CNPJ 12.345.678/0001-90'

/** 44px icon buttons, each named for a screen reader and opening a new tab. */
function Socials() {
	return (
		<Flex
			align="center"
			gap="xs"
		>
			{SOCIALS.map(({ href, icon: Icon, label }) => (
				<Button
					ariaLabel={label}
					external
					href={href}
					key={label}
					size="icon-lg"
					variant="ghost"
				>
					<Icon size={20} />
				</Button>
			))}
		</Flex>
	)
}

export function LanguagePicker() {
	const [language, setLanguage] = useState('en')

	return (
		<Select
			ariaLabel="Language"
			clearable={false}
			leftSection={<GlobeIcon size={16} />}
			mode="single"
			onChange={(value) => setLanguage(value ?? 'en')}
			optionLabel="label"
			options={LANGUAGES}
			optionValue="value"
			value={language}
			width="auto"
		/>
	)
}

/** Copyright, the legal links and the language: the footer's last row. */
function LegalRow() {
	return (
		<Flex
			align="center"
			gap="lg"
			justify="between"
			wrap="wrap"
		>
			<Typography
				component="p"
				size="sm"
				variant="muted"
			>
				{COPYRIGHT}
			</Typography>
			<Flex
				align="center"
				gap="lg"
				wrap="wrap"
			>
				{LEGAL.map(({ href, label }) => (
					<Button
						href={href}
						key={label}
						variant="link-muted"
					>
						{label}
					</Button>
				))}
				<LanguagePicker />
			</Flex>
		</Flex>
	)
}

export function Footer({ variant }: { variant: FooterVariant }) {
	if (variant === 'simple') {
		return (
			<Flex direction="column">
				<Separator />
				<Section spacing="md">
					<Flex
						direction="column"
						gap="lg"
					>
						<Flex
							align="center"
							gap="lg"
							justify="between"
							wrap="wrap"
						>
							<AcmeLogo />
							<Flex
								align="center"
								gap="lg"
								wrap="wrap"
							>
								{SIMPLE_LINKS.map((label) => (
									<Button
										href={pathOf(label)}
										key={label}
										variant="link-muted"
									>
										{label}
									</Button>
								))}
							</Flex>
							<Socials />
						</Flex>
						<Separator />
						<LegalRow />
					</Flex>
				</Section>
			</Flex>
		)
	}

	return (
		<Flex direction="column">
			<Separator />
			<Section>
				<Flex
					direction="column"
					gap="xl"
				>
					<Grid
						columns={{
							base: 2,
							md: 5,
						}}
						gap="xl"
					>
						<Grid.Item span={2}>
							<Flex
								align="start"
								direction="column"
								gap="md"
							>
								<AcmeLogo />
								<Typography
									component="p"
									size="sm"
									variant="muted"
								>
									Orders, billing and customers for shops and distributors, in
									one workspace.
								</Typography>
								<Socials />
							</Flex>
						</Grid.Item>
						{GROUPS.map((group) => (
							<Flex
								align="start"
								direction="column"
								gap="md"
								key={group.title}
							>
								{/* h2: the footer is a landmark of its own, not a part of the
								    section above it. */}
								<Typography
									component="h2"
									size="sm"
									weight="semibold"
								>
									{group.title}
								</Typography>
								{group.links.map((label) => (
									<Button
										href={pathOf(label)}
										key={label}
										variant="link-muted"
									>
										{label}
									</Button>
								))}
							</Flex>
						))}
					</Grid>
					<Separator />
					<LegalRow />
				</Flex>
			</Section>
		</Flex>
	)
}
