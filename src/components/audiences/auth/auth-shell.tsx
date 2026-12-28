import {
	AppleColorIcon,
	ArrowLeftIcon,
	CircleAlertIcon,
	CloudOffIcon,
	GlobeIcon,
	GoogleColorIcon,
	MicrosoftColorIcon,
} from '@turystack/react-icons'
import {
	Alert,
	Button,
	Flex,
	Form,
	Grid,
	Layout,
	Select,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { AcmeLogo } from '@/components/audiences/acme-logo'
import {
	type AuthErrorCode,
	ERRORS,
	OFFLINE,
} from '@/components/audiences/auth/copy'

/** Each language named in itself, so a reader finds theirs in any UI. */
const LANGUAGES = [
	{
		label: 'English',
		value: 'en',
	},
	{
		label: 'Español',
		value: 'es',
	},
	{
		label: 'Português (Brasil)',
		value: 'pt-BR',
	},
]

/** The language a visitor reads the page in, before any account exists. */
function LanguageSelect() {
	const [language, setLanguage] = useState<string | null>('en')

	return (
		<Select
			ariaLabel="Language"
			clearable={false}
			leftSection={<GlobeIcon size={14} />}
			mode="single"
			onChange={setLanguage}
			optionLabel="label"
			options={LANGUAGES}
			optionValue="value"
			size="sm"
			value={language}
			variant="ghost"
			width="sm"
		/>
	)
}

/**
 * The page every auth screen shares (`apps/auth`): the logo in the top-left
 * corner, one thing in the middle, and a footer with the language and the
 * copyright. No navigation, nothing that leads elsewhere — the form is the
 * only thing to do.
 *
 * The column is the narrow one (`xs`, 384px) a form needs. `width="wide"`
 * is for the two screens that put two things side by side — the contextual
 * gate and the workspace cards — and they decide their own columns with a
 * responsive Grid, so a phone gets one column and a desktop two or three.
 * Mobile-first by construction (RSP-1): every width below is the Layout's
 * and the Grid's breakpoint tokens, never a width check in code.
 *
 * `arrangement="split"` is the one a product may choose instead: from `lg`,
 * a brand panel painted with the theme's gradient is the page's right side,
 * the whole height of the screen, 60/40 — the Layout's `aside`, so the
 * header and the footer stay over the form's column. Below `lg` — a tablet,
 * a phone — the panel is gone and the page is the centred column alone. The
 * panel takes no children: it holds the welcome and one line, never an
 * action or a field.
 */
export function AuthShell({
	arrangement = 'centered',
	children,
	width = 'narrow',
}: {
	arrangement?: 'centered' | 'split'
	children: ReactNode
	width?: 'narrow' | 'wide'
}) {
	return (
		<Layout
			aside={arrangement === 'split' ? <BrandPanel /> : undefined}
			asideFrom="lg"
			columnSpan={3}
			height="fill"
			variant="centered"
		>
			<Layout.Header
				leftSection={<AcmeLogo />}
				padding="lg"
				size="lg"
			/>
			<Layout.Main>
				<Layout.Content
					maxWidth={width === 'wide' ? 'lg' : 'xs'}
					paddingVertical="sm"
				>
					<Flex
						align="stretch"
						direction="column"
						gap="md"
					>
						{children}
					</Flex>
				</Layout.Content>
			</Layout.Main>
			<Layout.Footer
				padding="lg"
				size="lg"
			>
				<Flex
					align="center"
					block
					gap="md"
					justify="between"
				>
					<LanguageSelect />
					<Typography
						component="p"
						size="xs"
						variant="muted"
					>
						© 2026 Acme
					</Typography>
				</Flex>
			</Layout.Footer>
		</Layout>
	)
}

/**
 * The brand side of a split auth page, from `lg` only and the whole height
 * of the screen: the welcome and one muted line on the theme's gradient,
 * nothing to press and nothing to fill in.
 */
function BrandPanel() {
	return (
		<Layout.Content
			bg="gradient"
			maxWidth="sm"
			span={2}
		>
			<Flex
				align="center"
				direction="column"
				gap="md"
			>
				<Typography
					align="center"
					component="p"
					size="xl"
					weight="bold"
				>
					Welcome
				</Typography>
				<Typography
					align="center"
					component="p"
					size="sm"
					variant="muted"
				>
					Everything your team needs, in one place.
				</Typography>
			</Flex>
		</Layout.Content>
	)
}

/** The screen's title and its one-line subtitle, centred over the column. */
export function AuthHeading({
	children,
	level = 'h1',
	title,
}: {
	children?: ReactNode
	level?: 'h1' | 'h2'
	title: string
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="none"
		>
			<Typography
				align="center"
				component={level}
				size="xl"
				weight="semibold"
			>
				{title}
			</Typography>
			{children ? (
				<Typography
					align="center"
					component="p"
					size="sm"
					variant="muted"
				>
					{children}
				</Typography>
			) : null}
		</Flex>
	)
}

/**
 * The form-wide answer of the server, above the form (FRM-9): the
 * dictionary's sentence for the code (FRM-11), never a sentence written
 * here. `action` is the way out the code offers (Reset password, Contact
 * support), inside the alert: `actionPlacement="auto"` drops it under the
 * sentence in a 384px column, so it costs one row and no extra block.
 */
export function FormError({
	action,
	code,
	extra,
}: {
	action?: ReactNode
	code: AuthErrorCode
	extra?: ReactNode
}) {
	const text = ERRORS[code]

	return (
		<Alert
			actionPlacement="auto"
			variant="destructive"
		>
			<Alert.Icon>
				<CircleAlertIcon size={16} />
			</Alert.Icon>
			<Alert.Title>{text.title}</Alert.Title>
			<Alert.Description>
				{text.description}
				{extra}
			</Alert.Description>
			{action ? <Alert.Action>{action}</Alert.Action> : null}
		</Alert>
	)
}

/**
 * The offline state above the form (UST-12): what was typed stays on screen,
 * every write is inert with "No connection", and nothing is sent by itself
 * when the network comes back.
 */
export function OfflineNotice() {
	return (
		<Alert variant="warning">
			<Alert.Icon>
				<CloudOffIcon size={16} />
			</Alert.Icon>
			<Alert.Title>{OFFLINE.title}</Alert.Title>
			<Alert.Description>{OFFLINE.description}</Alert.Description>
		</Alert>
	)
}

/** `user_social_identity.provider` values, with the brand mark each shows. */
export type ProviderId = 'google' | 'apple' | 'microsoft'

/**
 * What this deployment turned on; Apple is off. Sign-in and sign-up read the
 * same list, so whoever signs up with a provider can sign in with it.
 */
export const CONFIGURED_PROVIDERS: ProviderId[] = [
	'google',
	'microsoft',
]

const PROVIDERS: Record<
	ProviderId,
	{
		icon: typeof GoogleColorIcon
		name: string
	}
> = {
	apple: {
		icon: AppleColorIcon,
		name: 'Apple',
	},
	google: {
		icon: GoogleColorIcon,
		name: 'Google',
	},
	microsoft: {
		icon: MicrosoftColorIcon,
		name: 'Microsoft',
	},
}

/**
 * The providers this deployment turned on, as outline buttons under an "or"
 * divider. Two fit side by side in the narrow column, each showing the
 * brand alone (its accessible name keeps "Continue with …"); three stack,
 * since three names do not fit a 384px row. `configured` is what the environment declares; a provider it
 * did not turn on is not drawn at all — it is not a capability blocked for
 * the person, it is one this deployment does not offer, so nothing about it
 * (and no configuration line) reaches the screen. With none configured the
 * divider goes too.
 *
 * `disabledReason` is the screen's reason no write can start now — no
 * connection, too many attempts.
 */
export function ProviderButtons({
	busy,
	configured,
	disabledReason,
	onPick,
	picked,
}: {
	busy: boolean
	configured: ProviderId[]
	disabledReason?: string
	onPick: (id: ProviderId) => void
	picked?: ProviderId
}) {
	if (configured.length === 0) {
		return null
	}
	const sideBySide = configured.length === 2

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="none"
		>
			{/* The divider brings its own 8px above and below. */}
			<Form.FieldSeparator surface="background">or</Form.FieldSeparator>
			<Grid
				columns={sideBySide ? 2 : 1}
				gap="sm"
			>
				{configured.map((id) => {
					const { icon: Icon, name } = PROVIDERS[id]
					const active = busy && picked === id
					return (
						<Button
							ariaLabel={sideBySide ? `Continue with ${name}` : undefined}
							block
							disabled={busy && !active}
							disabledReason={disabledReason}
							key={id}
							leftSection={<Icon size={18} />}
							loading={active}
							onClick={() => onPick(id)}
							variant="outline"
						>
							{sideBySide ? name : `Continue with ${name}`}
						</Button>
					)
				})}
			</Grid>
		</Flex>
	)
}

/** A muted line of text followed by a link-styled action, centred. */
export function AuthPrompt({
	action,
	children,
}: {
	action: ReactNode
	children: ReactNode
}) {
	return (
		<Flex
			align="center"
			gap="xs"
			justify="center"
			wrap="wrap"
		>
			<Typography
				component="span"
				size="sm"
				variant="muted"
			>
				{children}
			</Typography>
			{action}
		</Flex>
	)
}

/** The tertiary way back to the sign-in form, centred under the column. */
export function BackToSignIn({
	label = 'Back to sign in',
}: {
	label?: string
}) {
	return (
		<Flex justify="center">
			<Button
				leftSection={<ArrowLeftIcon size={16} />}
				onClick={() => undefined}
				variant="ghost"
			>
				{label}
			</Button>
		</Flex>
	)
}
