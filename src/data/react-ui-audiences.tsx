import type { ReactNode } from 'react'

import codeStepSource from '@/components/audiences/auth/code-step.tsx?raw'
import {
	ForgotPassword,
	type ForgotPasswordVariant,
} from '@/components/audiences/auth/forgot-password'
import forgotPasswordSource from '@/components/audiences/auth/forgot-password.tsx?raw'
import {
	InviteAccept,
	type InviteAcceptVariant,
} from '@/components/audiences/auth/invite-accept'
import inviteAcceptSource from '@/components/audiences/auth/invite-accept.tsx?raw'
import {
	Passwordless,
	type PasswordlessVariant,
} from '@/components/audiences/auth/passwordless'
import passwordlessSource from '@/components/audiences/auth/passwordless.tsx?raw'
import { SignIn, type SignInVariant } from '@/components/audiences/auth/sign-in'
import signInSource from '@/components/audiences/auth/sign-in.tsx?raw'
import { SignUp, type SignUpVariant } from '@/components/audiences/auth/sign-up'
import signUpSource from '@/components/audiences/auth/sign-up.tsx?raw'
import {
	WorkspacePicker,
	type WorkspacePickerVariant,
} from '@/components/audiences/auth/workspace-picker'
import workspacePickerSource from '@/components/audiences/auth/workspace-picker.tsx?raw'
import {
	ActivityPage as B2bActivity,
	type ActivityVariant as B2bActivityVariant,
} from '@/components/audiences/b2b/activity'
import b2bActivitySource from '@/components/audiences/b2b/activity.tsx?raw'
import {
	AppShell as B2bAppShell,
	type AppShellVariant as B2bAppShellVariant,
} from '@/components/audiences/b2b/app-shell'
import b2bAppShellSource from '@/components/audiences/b2b/app-shell.tsx?raw'
import {
	Dashboard as B2bDashboard,
	type DashboardVariant as B2bDashboardVariant,
} from '@/components/audiences/b2b/dashboard'
import b2bDashboardSource from '@/components/audiences/b2b/dashboard.tsx?raw'
import {
	Details as B2bDetails,
	type DetailsVariant as B2bDetailsVariant,
} from '@/components/audiences/b2b/details'
import b2bDetailsSource from '@/components/audiences/b2b/details.tsx?raw'
import {
	EmptyStates as B2bEmptyState,
	type EmptyStateVariant as B2bEmptyStateVariant,
} from '@/components/audiences/b2b/empty-state'
import b2bEmptyStateSource from '@/components/audiences/b2b/empty-state.tsx?raw'
import {
	Forms as B2bForms,
	type FormsVariant as B2bFormsVariant,
} from '@/components/audiences/b2b/forms'
import b2bFormsSource from '@/components/audiences/b2b/forms.tsx?raw'
import {
	MainPage as B2bMainPage,
	type MainPageVariant as B2bMainPageVariant,
} from '@/components/audiences/b2b/main-page'
import b2bMainPageSource from '@/components/audiences/b2b/main-page.tsx?raw'
import {
	Notifications as B2bNotifications,
	type NotificationsVariant as B2bNotificationsVariant,
} from '@/components/audiences/b2b/notifications'
import b2bNotificationsSource from '@/components/audiences/b2b/notifications.tsx?raw'
import {
	Profile as B2bProfile,
	type ProfileVariant as B2bProfileVariant,
} from '@/components/audiences/b2b/profile'
import b2bProfileSource from '@/components/audiences/b2b/profile.tsx?raw'
import {
	SearchResults as B2bSearchResults,
	type SearchResultsVariant as B2bSearchResultsVariant,
} from '@/components/audiences/b2b/search-results'
import b2bSearchResultsSource from '@/components/audiences/b2b/search-results.tsx?raw'
import {
	Settings as B2bSettings,
	type SettingsVariant as B2bSettingsVariant,
} from '@/components/audiences/b2b/settings'
import b2bSettingsSource from '@/components/audiences/b2b/settings.tsx?raw'
import {
	SystemPages as B2bSystemPages,
	type SystemPagesVariant as B2bSystemPagesVariant,
} from '@/components/audiences/b2b/system-pages'
import b2bSystemPagesSource from '@/components/audiences/b2b/system-pages.tsx?raw'
import {
	Activity as BackofficeActivity,
	type ActivityVariant as BackofficeActivityVariant,
} from '@/components/audiences/backoffice/activity'
import backofficeActivitySource from '@/components/audiences/backoffice/activity.tsx?raw'
import {
	AppShell as BackofficeAppShell,
	type AppShellVariant as BackofficeAppShellVariant,
} from '@/components/audiences/backoffice/app-shell'
import backofficeAppShellSource from '@/components/audiences/backoffice/app-shell.tsx?raw'
import {
	Dashboard as BackofficeDashboard,
	type DashboardVariant as BackofficeDashboardVariant,
} from '@/components/audiences/backoffice/dashboard'
import backofficeDashboardSource from '@/components/audiences/backoffice/dashboard.tsx?raw'
import {
	Details as BackofficeDetails,
	type DetailsVariant as BackofficeDetailsVariant,
} from '@/components/audiences/backoffice/details'
import backofficeDetailsSource from '@/components/audiences/backoffice/details.tsx?raw'
import {
	EmptyStates as BackofficeEmptyStates,
	type EmptyStateVariant as BackofficeEmptyStateVariant,
} from '@/components/audiences/backoffice/empty-state'
import backofficeEmptyStateSource from '@/components/audiences/backoffice/empty-state.tsx?raw'
import {
	Forms as BackofficeForms,
	type FormsVariant as BackofficeFormsVariant,
} from '@/components/audiences/backoffice/forms'
import backofficeFormsSource from '@/components/audiences/backoffice/forms.tsx?raw'
import {
	MainPage as BackofficeMainPage,
	type MainPageVariant as BackofficeMainPageVariant,
} from '@/components/audiences/backoffice/main-page'
import backofficeMainPageSource from '@/components/audiences/backoffice/main-page.tsx?raw'
import {
	Notifications as BackofficeNotifications,
	type NotificationsVariant as BackofficeNotificationsVariant,
} from '@/components/audiences/backoffice/notifications'
import backofficeNotificationsSource from '@/components/audiences/backoffice/notifications.tsx?raw'
import {
	SearchResults as BackofficeSearchResults,
	type SearchResultsVariant as BackofficeSearchResultsVariant,
} from '@/components/audiences/backoffice/search-results'
import backofficeSearchResultsSource from '@/components/audiences/backoffice/search-results.tsx?raw'
import {
	Settings as BackofficeSettings,
	type SettingsVariant as BackofficeSettingsVariant,
} from '@/components/audiences/backoffice/settings'
import backofficeSettingsSource from '@/components/audiences/backoffice/settings.tsx?raw'
import {
	SystemPages as BackofficeSystemPages,
	type SystemPagesVariant as BackofficeSystemPagesVariant,
} from '@/components/audiences/backoffice/system-pages'
import backofficeSystemPagesSource from '@/components/audiences/backoffice/system-pages.tsx?raw'
import {
	BillingPortal,
	type BillingPortalVariant,
} from '@/components/audiences/checkout/billing-portal'
import billingPortalSource from '@/components/audiences/checkout/billing-portal.tsx?raw'
import {
	Checkout,
	type CheckoutVariant,
} from '@/components/audiences/checkout/checkout'
import checkoutSource from '@/components/audiences/checkout/checkout.tsx?raw'
import {
	CheckoutPending,
	type CheckoutPendingVariant,
} from '@/components/audiences/checkout/checkout-pending'
import checkoutPendingSource from '@/components/audiences/checkout/checkout-pending.tsx?raw'
import {
	CheckoutResult,
	type CheckoutResultVariant,
} from '@/components/audiences/checkout/checkout-result'
import checkoutResultSource from '@/components/audiences/checkout/checkout-result.tsx?raw'
import {
	Storefront,
	type StorefrontVariant,
} from '@/components/audiences/checkout/storefront'
import storefrontSource from '@/components/audiences/checkout/storefront.tsx?raw'
import {
	AppShell as CustomerAppShell,
	type AppShellVariant as CustomerAppShellVariant,
} from '@/components/audiences/customer/app-shell'
import customerAppShellSource from '@/components/audiences/customer/app-shell.tsx?raw'
import {
	Details as CustomerDetails,
	type DetailsVariant as CustomerDetailsVariant,
} from '@/components/audiences/customer/details'
import customerDetailsSource from '@/components/audiences/customer/details.tsx?raw'
import {
	EmptyState as CustomerEmptyState,
	type EmptyStateVariant as CustomerEmptyStateVariant,
} from '@/components/audiences/customer/empty-state'
import customerEmptyStateSource from '@/components/audiences/customer/empty-state.tsx?raw'
import {
	Forms as CustomerForms,
	type FormsVariant as CustomerFormsVariant,
} from '@/components/audiences/customer/forms'
import customerFormsSource from '@/components/audiences/customer/forms.tsx?raw'
import {
	Home as CustomerHome,
	type HomeVariant as CustomerHomeVariant,
} from '@/components/audiences/customer/home'
import customerHomeSource from '@/components/audiences/customer/home.tsx?raw'
import {
	MainPage as CustomerMainPage,
	type MainPageVariant as CustomerMainPageVariant,
} from '@/components/audiences/customer/main-page'
import customerMainPageSource from '@/components/audiences/customer/main-page.tsx?raw'
import {
	Notifications as CustomerNotifications,
	type NotificationsVariant as CustomerNotificationsVariant,
} from '@/components/audiences/customer/notifications'
import customerNotificationsSource from '@/components/audiences/customer/notifications.tsx?raw'
import {
	Profile as CustomerProfile,
	type ProfileVariant as CustomerProfileVariant,
} from '@/components/audiences/customer/profile'
import customerProfileSource from '@/components/audiences/customer/profile.tsx?raw'
import {
	SearchResults as CustomerSearchResults,
	type SearchResultsVariant as CustomerSearchResultsVariant,
} from '@/components/audiences/customer/search-results'
import customerSearchResultsSource from '@/components/audiences/customer/search-results.tsx?raw'
import {
	Settings as CustomerSettings,
	type SettingsVariant as CustomerSettingsVariant,
} from '@/components/audiences/customer/settings'
import customerSettingsSource from '@/components/audiences/customer/settings.tsx?raw'
import {
	SystemPages as CustomerSystemPages,
	type SystemPagesVariant as CustomerSystemPagesVariant,
} from '@/components/audiences/customer/system-pages'
import customerSystemPagesSource from '@/components/audiences/customer/system-pages.tsx?raw'
import {
	CallToAction,
	type CallToActionVariant,
} from '@/components/audiences/landing-page/call-to-action'
import callToActionSource from '@/components/audiences/landing-page/call-to-action.tsx?raw'
import { Faq, type FaqVariant } from '@/components/audiences/landing-page/faq'
import faqSource from '@/components/audiences/landing-page/faq.tsx?raw'
import {
	Features,
	type FeaturesVariant,
} from '@/components/audiences/landing-page/features'
import featuresSource from '@/components/audiences/landing-page/features.tsx?raw'
import {
	type FooterVariant,
	Footer as LandingFooter,
} from '@/components/audiences/landing-page/footer'
import landingFooterSource from '@/components/audiences/landing-page/footer.tsx?raw'
import {
	FullPage,
	type FullPageVariant,
} from '@/components/audiences/landing-page/full-page'
import fullPageSource from '@/components/audiences/landing-page/full-page.tsx?raw'
import {
	type HeaderVariant,
	Header as LandingHeader,
} from '@/components/audiences/landing-page/header'
import landingHeaderSource from '@/components/audiences/landing-page/header.tsx?raw'
import {
	Hero,
	type HeroVariant,
} from '@/components/audiences/landing-page/hero'
import heroSource from '@/components/audiences/landing-page/hero.tsx?raw'
import legalSource from '@/components/audiences/landing-page/legal.tsx?raw'
import notFoundSource from '@/components/audiences/landing-page/not-found.tsx?raw'
import {
	Pricing,
	type PricingVariant,
} from '@/components/audiences/landing-page/pricing'
import pricingSource from '@/components/audiences/landing-page/pricing.tsx?raw'
import {
	SocialProof,
	type SocialProofVariant,
} from '@/components/audiences/landing-page/social-proof'
import socialProofSource from '@/components/audiences/landing-page/social-proof.tsx?raw'
/**
 * The Audiences catalogue: whole layouts, grouped by the audience they serve.
 *
 * A layout is not a component demo. It is a screen a product actually ships,
 * and its `variants` are the competing ways to ship it — comparing them is why
 * this layer exists.
 *
 * Audiences with no layouts yet carry their scenario list instead of a
 * stand-in screen. Naming what is missing is honest; inventing a layout to
 * fill the page is not.
 */

export type StageFit = 'fill' | 'center'

export type AudienceVariant = {
	id: string
	label: string
	description: string
	/** A compact family within one layout, such as Overlay or Page. */
	group?: string
	/** Overrides the layout's `stage` — see {@link AudienceLayout.stage}. */
	stage?: StageFit
	/**
	 * Overrides the layout's `source` when this variant is drawn by another file
	 * — a dispatcher layout would otherwise show its own switch, not the screen.
	 */
	source?: string
}

export type AudienceLayout = {
	id: string
	name: string
	description: string
	source: string
	/** A short, user-facing family for keeping the scenario picker compact. */
	group?: string
	variants: AudienceVariant[]
	render: (variant: string) => ReactNode
	/**
	 * How the screen behaves on a stage taller than it asks for.
	 *
	 * `center` — it keeps its natural height and sits in the middle. The default,
	 * because most of these screens are a card that is meant to be a card.
	 *
	 * `fill` — it stretches, and whatever centres inside it centres against the
	 * full height. A split panel needs this: shown at its own `min-h`, its
	 * branded half becomes a band with dead ground above and below.
	 *
	 * It is per variant as often as per layout: a layout whose variants are
	 * all `fill` declares it once, and a variant that differs overrides it.
	 */
	stage?: StageFit
}

/**
 * Audience routes are spelled out rather than built from the slug: the router
 * types every path it knows, and a template string is not one of them.
 */
export type AudiencePath =
	| '/libs/react-ui/audiences/auth'
	| '/libs/react-ui/audiences/b2b'
	| '/libs/react-ui/audiences/customer'
	| '/libs/react-ui/audiences/backoffice'
	| '/libs/react-ui/audiences/checkout'
	| '/libs/react-ui/audiences/landing-page'

export type Audience = {
	slug: string
	to: AudiencePath
	title: string
	tagline: string
	summary: string
	/** Screens this audience is expected to cover, shipped or not. */
	scenarios: string[]
	layouts: AudienceLayout[]
	/**
	 * A public surface that ships to phones as well as desktops. Its stage
	 * offers Phone · Tablet · Desktop widths; management audiences are
	 * desktop-only and render inline.
	 */
	responsive?: boolean
}

function variant(
	id: string,
	label: string,
	description: string,
	group?: string,
): AudienceVariant {
	return {
		description,
		group,
		id,
		label,
	}
}

/** An audience with no built screens expects exactly its skeletons. */
function scenariosOf(layouts: AudienceLayout[]): string[] {
	return layouts.map((layout) => layout.name)
}

/*
 * Backoffice, B2B and Customer share one set of page archetypes. Each is a page
 * any product ships, not a feature of one product; what changes between the three
 * audiences is the shell around it and how densely it is packed.
 */

const settingsVariants: AudienceVariant[] = [
	variant(
		'vertical-tabs',
		'Settings modal',
		'Sections in a rail of buttons, in a dialog over the account hub.',
	),
	variant(
		'anchored',
		'Anchored page',
		'Every section on one long page, with an anchor index.',
	),
]

/*
 * Backoffice follows the payments-dashboard archetype (see the UX research): it has its
 * own layouts rather than a set shared with B2B, because the two disagree on
 * which variants each page has — Details drops vertical tabs and the modal,
 * the list drops the card grid, Settings gains a hub, Activity becomes a log.
 */
const backofficeLayouts: AudienceLayout[] = [
	{
		description: 'Internal frame: hover rail, pin, operator row, ⌘K, bell.',
		group: 'Shell',
		id: 'app-shell',
		name: 'App shell',
		render: (variant) => (
			<BackofficeAppShell
				key={variant}
				variant={variant as BackofficeAppShellVariant}
			/>
		),
		source: backofficeAppShellSource,
		stage: 'fill',
		variants: [
			variant(
				'sidebar',
				'Sidebar',
				'The rail pinned open; the operator row at its foot.',
			),
			variant(
				'sidebar-collapsed',
				'Hover rail',
				'Unpinned: icons that open over the page on hover; the pin keeps it open.',
			),
			variant(
				'topbar-nav',
				'Topbar',
				'Navigation across the header — only for a small tool.',
			),
		],
	},
	{
		description: 'Home: what needs attention, then figures vs last period.',
		group: 'Pages',
		id: 'dashboard',
		name: 'Dashboard',
		render: (variant) => (
			<BackofficeDashboard
				key={variant}
				variant={variant as BackofficeDashboardVariant}
			/>
		),
		source: backofficeDashboardSource,
		stage: 'fill',
		variants: [
			variant(
				'overview',
				'Overview',
				'What needs you, KPI tiles with deltas, the chart against the previous period, and the modules beside it.',
			),
			variant(
				'block-states',
				'Block states',
				'Each block stands alone: the chart failed with a retry, payouts denied, recent payments loading.',
			),
			variant(
				'empty-period',
				'Empty period',
				'A period with no movement: real zeros, no deltas, the chart says so.',
			),
			variant(
				'customize',
				'Customize',
				'The same widgets unlocked: reorder, remove, add, then apply.',
			),
		],
	},
	{
		description: 'A collection with saved views, filter chips, bulk actions.',
		group: 'Pages',
		id: 'main-page',
		name: 'Main page',
		render: (variant) => (
			<BackofficeMainPage
				key={variant}
				variant={variant as BackofficeMainPageVariant}
			/>
		),
		source: backofficeMainPageSource,
		stage: 'fill',
		variants: [
			variant(
				'table',
				'Table',
				'Status tabs from the counts read, search and filter chips, pinned identity, row menu, bulk actions, pager with total.',
			),
			variant(
				'split',
				'Split view',
				'The collection beside a preview of the open row.',
			),
			variant(
				'loading',
				'Loading',
				'First load: skeleton rows, tabs without numbers, the frame in place.',
			),
			variant(
				'no-results',
				'No results',
				'Search and filters matched nothing: tabs at a real 0, Clear filters.',
			),
			variant(
				'error',
				'Error',
				'The read failed: header, tabs and columns stay; the body offers a retry.',
			),
		],
	},
	{
		description: 'Global search: dropdown, results page and action palette.',
		group: 'Pages',
		id: 'search-results',
		name: 'Search results',
		render: (variant) => (
			<BackofficeSearchResults
				key={variant}
				variant={variant as BackofficeSearchResultsVariant}
			/>
		),
		source: backofficeSearchResultsSource,
		stage: 'fill',
		variants: [
			variant(
				'instant',
				'Instant',
				'Top hits by kind under the header field, as you type.',
			),
			variant(
				'grouped',
				'Grouped',
				'The results page: scope, query operators, one section per kind.',
			),
			variant(
				'command',
				'Command palette',
				'Cmd+K over the page: actions and navigation, not records.',
			),
			variant(
				'loading',
				'Loading',
				'The results page while the search read is pending.',
			),
			variant(
				'no-results',
				'No results',
				'Nothing matches: what to try, and the way to clear the search.',
			),
			variant(
				'error',
				'Error',
				'The search read failed: the query stays, the body offers a retry.',
			),
		],
	},
	{
		description: 'Who did what, and when.',
		group: 'Pages',
		id: 'activity',
		name: 'Activity',
		render: (variant) => (
			<BackofficeActivity
				key={variant}
				variant={variant as BackofficeActivityVariant}
			/>
		),
		source: backofficeActivitySource,
		stage: 'fill',
		variants: [
			variant('timeline', 'Timeline', 'The history of one record.'),
			variant(
				'log',
				'Log',
				'A filterable request log with the payload inspector beside it.',
			),
			variant(
				'log-no-results',
				'Log, no results',
				'Filters that match no request: the columns stay, Clear filters.',
			),
		],
	},
	{
		description: 'Creating and editing a record without losing the place.',
		group: 'Records',
		id: 'forms',
		name: 'Forms',
		render: (variant) => (
			<BackofficeForms
				key={variant}
				variant={variant as BackofficeFormsVariant}
			/>
		),
		source: backofficeFormsSource,
		stage: 'fill',
		variants: [
			variant(
				'sheet',
				'Sheet',
				'Create in a side sheet — the default.',
				'Overlay',
			),
			variant(
				'sheet-unsaved',
				'Unsaved changes',
				'The sheet closed with changes in it asks first.',
				'Overlay',
			),
			variant(
				'modal',
				'Confirm modal',
				'Only a confirmation with one to three fields.',
				'Overlay',
			),
			variant(
				'sheet-stepper',
				'Modal',
				'A longer create in a tall modal: steps in a rail, one failing, one optional, progress over the footer.',
				'Stepper',
			),
			variant(
				'page',
				'Form page',
				'Editing on its own page: a narrow column, back link, one card, Cancel and Save on the right.',
				'Page',
			),
		],
	},
	{
		description: 'Reading one record.',
		group: 'Records',
		id: 'details',
		name: 'Details',
		render: (variant) => (
			<BackofficeDetails
				key={variant}
				variant={variant as BackofficeDetailsVariant}
			/>
		),
		source: backofficeDetailsSource,
		stage: 'fill',
		variants: [
			variant(
				'page',
				'Record page',
				'Narrow column: back link, ID with copy, the situation first, one action and a menu; sections stacked.',
				'Page',
			),
			variant(
				'page-horizontal-tabs',
				'Horizontal tabs',
				'Tabs with counts, for a record that owns collections — a customer.',
				'Page',
			),
			variant(
				'sheet',
				'Peek',
				'A side sheet over the list, with the way to the full page.',
				'Overlay',
			),
			variant(
				'loading',
				'Loading',
				'The record page while its read is pending: header and sections as skeletons.',
				'States',
			),
			variant(
				'not-found',
				'Not found',
				'The id resolves to nothing: the reason and the way back, no retry.',
				'States',
			),
			variant(
				'denied',
				'Denied',
				'The role may not see the record: the reason, no retry, no data.',
				'States',
			),
		],
	},
	{
		description: 'Preferences, grouped into sections that save on their own.',
		group: 'Account',
		id: 'settings',
		name: 'Settings',
		render: (variant) => (
			<BackofficeSettings
				key={variant}
				variant={variant as BackofficeSettingsVariant}
			/>
		),
		source: backofficeSettingsSource,
		stage: 'fill',
		variants: [
			variant(
				'hub',
				'Hub',
				'Every settings page as a link: personal, account, product.',
			),
			variant(
				'vertical-tabs',
				'Settings modal',
				'A tall modal over the page: sections in a rail, the open one named in the header.',
			),
			variant(
				'anchored',
				'Anchored page',
				'One area on one long page, with an anchor index.',
			),
		],
	},
	{
		description: 'What happened, on the channel that fits it.',
		group: 'Account',
		id: 'notifications',
		name: 'Notifications',
		render: (variant) => (
			<BackofficeNotifications
				key={variant}
				variant={variant as BackofficeNotificationsVariant}
			/>
		),
		source: backofficeNotificationsSource,
		stage: 'fill',
		variants: [
			variant('popover', 'Popover', 'Recent items from the header bell.'),
			variant(
				'popover-empty',
				'Caught up',
				'A plain bell, open on nothing new.',
			),
			variant(
				'sheet',
				'Sheet',
				'View all as a side sheet: every notification, by day, filterable.',
			),
			variant(
				'page',
				'Page',
				'The full inbox: filters, search, row actions, delivery settings.',
			),
			variant(
				'banner',
				'Banner and toast',
				'A banner for what needs action, a toast for what just happened.',
			),
		],
	},
	{
		description: 'A page, or part of one, with nothing to show.',
		group: 'States',
		id: 'empty-state',
		name: 'Empty state',
		render: (variant) => (
			<BackofficeEmptyStates
				key={variant}
				variant={variant as BackofficeEmptyStateVariant}
			/>
		),
		source: backofficeEmptyStateSource,
		stage: 'fill',
		variants: [
			variant(
				'first-run',
				'First run',
				'A setup checklist shown before there is anything to show.',
			),
			variant(
				'empty',
				'Empty',
				'Nothing here yet, and the action that fixes it.',
			),
			variant(
				'no-results',
				'No results',
				'Filters that matched nothing — the way out is the filters.',
			),
			variant(
				'section',
				'Section',
				'One empty block, dashed, inside a full page.',
			),
			variant(
				'error',
				'Error',
				'The read failed; the table stays and offers a retry.',
			),
			variant(
				'denied',
				'Denied',
				'The role may not read the list: the reason in the table, no retry.',
			),
		],
	},
	{
		description: 'Error and empty pages shown inside the shell.',
		group: 'States',
		id: 'system-pages',
		name: 'System pages',
		render: (variant) => (
			<BackofficeSystemPages
				key={variant}
				variant={variant as BackofficeSystemPagesVariant}
			/>
		),
		source: backofficeSystemPagesSource,
		stage: 'fill',
		variants: [
			variant('forbidden', 'Forbidden', 'Signed in, but not allowed here.'),
			variant('not-found', 'Not found', 'The address points at nothing.'),
			variant(
				'server-error',
				'Server error',
				'Our failure, with a copyable request ID.',
			),
			variant(
				'maintenance',
				'Maintenance',
				'A banner and read-only mode, not a page that blocks.',
			),
			variant(
				'offline',
				'Offline',
				'The connection dropped: loaded content stays, dated; writes wait, inert.',
			),
		],
	},
]

/*
 * B2B follows the CRM archetype: global search in
 * the middle of the header, the organisation's objects as the navigation, and
 * the record page as the centre of gravity. Every screen is the whole shell
 * (`CrmShell`, built once and reused), so every one fills the stage; overlay
 * variants open over the page they belong to.
 */
const b2bLayouts: AudienceLayout[] = [
	{
		description: 'B2B frame: centred search, global actions, objects as nav.',
		group: 'Shell',
		id: 'app-shell',
		name: 'App shell',
		render: (variant) => (
			<B2bAppShell
				key={variant}
				variant={variant as B2bAppShellVariant}
			/>
		),
		source: b2bAppShellSource,
		stage: 'fill',
		variants: [
			variant(
				'sidebar',
				'Sidebar',
				'Pinned rail: workspace switcher, objects, task count from the counts read, plan card.',
			),
			variant(
				'sidebar-collapsed',
				'Hover sidebar',
				'Unpinned: icons that open over the page on hover; the pin keeps it open.',
			),
			variant(
				'topbar-context-bar',
				'Topbar + context bar',
				'A global header, and full-width object tabs under it.',
			),
		],
	},
	{
		description:
			'Home: what needs you, the figures, then blocks that load alone.',
		group: 'Pages',
		id: 'dashboard',
		name: 'Dashboard',
		render: (variant) => (
			<B2bDashboard
				key={variant}
				variant={variant as B2bDashboardVariant}
			/>
		),
		source: b2bDashboardSource,
		stage: 'fill',
		variants: [
			variant(
				'metrics',
				'Metrics',
				'Attention strip, KPIs with deltas from a summary read, then the charts.',
			),
			variant(
				'activity',
				'Activity',
				'Recent activity first; open pipeline and closing soon on the side.',
			),
			variant(
				'my-work',
				'My work',
				'The seller’s tasks, open deals, setup checklist and today’s meetings.',
			),
			variant(
				'block-states',
				'Block states',
				'One chart failed with a retry, one denied for the role, one loading.',
			),
			variant(
				'empty-period',
				'Empty period',
				'Real zeros, no deltas, the charts say there was no movement.',
			),
		],
	},
	{
		description: 'Deals: stage tabs, filters, table, split view or board.',
		group: 'Pages',
		id: 'main-page',
		name: 'Main page',
		render: (variant) => (
			<B2bMainPage
				key={variant}
				variant={variant as B2bMainPageVariant}
			/>
		),
		source: b2bMainPageSource,
		stage: 'fill',
		variants: [
			variant(
				'table',
				'Table',
				'Stage tabs from the counts read, filter chips, pinned deal, row menu, bulk bar, pager with total.',
			),
			variant(
				'split',
				'Split view',
				'The list beside the open deal: one primary to move it on, the rest in its menu.',
			),
			variant(
				'kanban',
				'Kanban',
				'The pipeline by stage; column sums from the summary read, a menu per card.',
			),
			variant(
				'loading',
				'Loading',
				'First load: skeleton rows, tabs without numbers, the frame in place.',
			),
			variant(
				'no-results',
				'No results',
				'Search and filters matched nothing: tabs at a real 0, Clear filters.',
			),
			variant(
				'error',
				'Error',
				'The read failed: header, tabs and filters stay; the body offers a retry.',
			),
		],
	},
	{
		description: 'Find a record: dropdown, results page, action palette.',
		group: 'Pages',
		id: 'search-results',
		name: 'Search results',
		render: (variant) => (
			<B2bSearchResults
				key={variant}
				variant={variant as B2bSearchResultsVariant}
			/>
		),
		source: b2bSearchResultsSource,
		stage: 'fill',
		variants: [
			variant(
				'instant',
				'Instant',
				'Results under the header search as you type.',
			),
			variant(
				'top-results',
				'Top results',
				'Object scopes with search totals on the left, the best of each on the right.',
			),
			variant(
				'command',
				'Command palette',
				'A keyboard overlay with actions as well as records.',
			),
			variant(
				'loading',
				'Loading',
				'The results page while the search read is pending.',
			),
			variant(
				'no-results',
				'No results',
				'Nothing matches: what to try, and Clear search.',
			),
			variant(
				'error',
				'Error',
				'The search read failed: the query stays, the body offers a retry.',
			),
		],
	},
	{
		description: 'Who did what, and when.',
		group: 'Pages',
		id: 'activity',
		name: 'Activity',
		render: (variant) => (
			<B2bActivity
				key={variant}
				variant={variant as B2bActivityVariant}
			/>
		),
		source: b2bActivitySource,
		stage: 'fill',
		variants: [
			variant(
				'timeline',
				'Timeline',
				'A deal’s activity: back link, composer, overdue and upcoming, then by month.',
			),
			variant(
				'feed',
				'Activity log',
				'One event per row pinned left, filter chips, a cursor pager with no total.',
			),
			variant(
				'feed-no-results',
				'Log, no results',
				'Filters that match nothing: the columns stay, Clear filters.',
			),
		],
	},
	{
		description: 'Create and edit: a panel for long forms, a modal for short.',
		group: 'Records',
		id: 'forms',
		name: 'Forms',
		render: (variant) => (
			<B2bForms
				key={variant}
				variant={variant as B2bFormsVariant}
			/>
		),
		source: b2bFormsSource,
		stage: 'fill',
		variants: [
			variant(
				'panel',
				'Panel',
				'A long form in a side sheet; Cancel, Create and add another, Create deal.',
				'Overlay',
			),
			variant(
				'modal',
				'Modal',
				'A short form (log a call); success is a toast.',
				'Overlay',
			),
			variant(
				'confirm-danger',
				'Danger confirm',
				'Delete reads its impact from the backend and asks to tick first.',
				'Overlay',
			),
			variant(
				'panel-stepper',
				'Panel',
				'Steps in a side sheet; Cancel on step 1, Back after; Next on the right.',
				'Stepper',
			),
			variant(
				'modal-stepper',
				'Modal',
				'Tall modal: steps in a rail, one failing with a reason, one optional.',
				'Stepper',
			),
			variant(
				'page',
				'Page',
				'Form-width column, back link, Cancel and Create deal on the right.',
				'Page',
			),
			variant(
				'page-server-error',
				'Save failed',
				'The save failed: error above the fields, typed data kept, Try again.',
				'Page',
			),
		],
	},
	{
		description:
			'Record page: back link, situation first, one action and a menu.',
		group: 'Records',
		id: 'details',
		name: 'Details',
		render: (variant) => (
			<B2bDetails
				key={variant}
				variant={variant as B2bDetailsVariant}
			/>
		),
		source: b2bDetailsSource,
		stage: 'fill',
		variants: [
			variant(
				'page-horizontal-tabs',
				'Record page',
				'Back link, ID with copy, situation first; tabs with counts from the record read.',
				'Page',
			),
			variant(
				'three-column',
				'Three columns',
				'The path across the top; properties, tabs and associated records side by side.',
				'Page',
			),
			variant(
				'page',
				'No tabs',
				'Every section stacked in one wide column, the path whole.',
				'Page',
			),
			variant(
				'preview-panel',
				'Preview panel',
				'A compact side sheet over the list; Open deal leads to the full page.',
				'Overlay',
			),
			variant(
				'loading',
				'Loading',
				'The record read is pending: header and sections as skeletons.',
				'States',
			),
			variant(
				'not-found',
				'Not found',
				'The id resolves to nothing: the reason and Back to deals, no retry.',
				'States',
			),
			variant(
				'denied',
				'Denied',
				'The role may not see this deal: the reason, no retry.',
				'States',
			),
		],
	},
	{
		description:
			'Settings in a tall modal: a rail of sections, the open one in the pane.',
		group: 'Account',
		id: 'settings',
		name: 'Settings',
		render: (variant) => (
			<B2bSettings
				key={variant}
				variant={variant as B2bSettingsVariant}
			/>
		),
		source: b2bSettingsSource,
		stage: 'fill',
		variants: [
			variant(
				'users',
				'Users',
				'Seats line, one filled Invite, tabs counted from the counts read, a menu per row.',
			),
			variant(
				'company-profile',
				'Company profile',
				'One form saved from the footer; Delete workspace goes through the impact.',
			),
			variant(
				'system',
				'System',
				'Theme cards apply at once, and this device’s language and time zone.',
			),
		],
	},
	{
		description: 'What happened that needs attention.',
		group: 'Account',
		id: 'notifications',
		name: 'Notifications',
		render: (variant) => (
			<B2bNotifications
				key={variant}
				variant={variant as B2bNotificationsVariant}
			/>
		),
		source: b2bNotificationsSource,
		stage: 'fill',
		variants: [
			variant('popover', 'New', 'The bell with a count, open on what is new.'),
			variant(
				'popover-empty',
				'Caught up',
				'A plain bell, open on nothing new.',
			),
			variant(
				'sheet',
				'Sheet',
				'View all as a side sheet: every notice, by day, filterable.',
			),
			variant(
				'page',
				'Page',
				'The full inbox: filters by kind, search, row actions.',
			),
		],
	},
	{
		description: 'Account: details, password, sessions and the user menu.',
		group: 'Account',
		id: 'profile',
		name: 'Profile',
		render: (variant) => (
			<B2bProfile
				key={variant}
				variant={variant as B2bProfileVariant}
			/>
		),
		source: b2bProfileSource,
		stage: 'fill',
		variants: [
			variant(
				'page',
				'Page',
				'My profile with a back link; sessions with a menu that confirms before signing out.',
			),
			variant(
				'account-menu',
				'Account menu',
				'The avatar menu open: greeting, Profile, Settings and sign out.',
			),
		],
	},
	{
		description: 'Nothing to show, at the size of a page and of a section.',
		group: 'States',
		id: 'empty-state',
		name: 'Empty state',
		render: (variant) => (
			<B2bEmptyState
				key={variant}
				variant={variant as B2bEmptyStateVariant}
			/>
		),
		source: b2bEmptyStateSource,
		stage: 'fill',
		variants: [
			variant(
				'empty',
				'Empty',
				'No deals yet: columns stay, New deal stays the one primary.',
				'Page',
			),
			variant(
				'first-run',
				'First run',
				'The setup checklist before there is anything to show.',
				'Page',
			),
			variant(
				'in-card',
				'In a card',
				'Small dashed empties inside a company page with a back link.',
				'Section',
			),
			variant(
				'no-results',
				'No results',
				'Tabs at a real 0, filter chips, Clear filters.',
				'Section',
			),
			variant(
				'fetch-error',
				'Fetch error',
				'The read failed: header and tabs stay, the body offers Try again.',
				'Section',
			),
			variant(
				'denied',
				'Denied',
				'The role may not read deals: the reason in the table frame, no retry.',
				'Section',
			),
		],
	},
	{
		description: 'The pages shown instead of the one asked for.',
		group: 'States',
		id: 'system-pages',
		name: 'System pages',
		render: (variant) => (
			<B2bSystemPages
				key={variant}
				variant={variant as B2bSystemPagesVariant}
			/>
		),
		source: b2bSystemPagesSource,
		stage: 'fill',
		variants: [
			variant(
				'forbidden',
				'403',
				'Not allowed here, and the admin who can grant it.',
			),
			variant(
				'not-found',
				'404',
				'The record the link points at is gone; the way back, no retry.',
			),
			variant(
				'server-error',
				'500',
				'Failed on our side, with a retry and a reference.',
			),
			variant('maintenance', 'Maintenance', 'Down on purpose, and until when.'),
			variant(
				'offline',
				'Offline',
				'Loaded deals stay, dated; every write is inert with No connection.',
			),
		],
	},
]

/*
 * Customer follows the consumer web of delivery and streaming apps: wider
 * pages, lists and cards instead of tables, media first. Every screen is a whole
 * shell, so every one fills the stage.
 */
const customerLayouts: AudienceLayout[] = [
	{
		description: 'Consumer frame, desktop only: header, nav header or rail.',
		group: 'Shell',
		id: 'app-shell',
		name: 'App shell',
		render: (variant) => (
			<CustomerAppShell
				key={variant}
				variant={variant as CustomerAppShellVariant}
			/>
		),
		source: customerAppShellSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'header',
				'Header',
				'Logo, delivery or pickup, address, search, cart, account; places in a menu sheet.',
			),
			variant(
				'header-nav',
				'Header + destinations',
				'The destinations as buttons in the header, the current one filled.',
			),
			variant('minimal', 'Minimal', 'Logo, help and account only.'),
			variant(
				'sidebar-bar',
				'Sidebar + persistent bar',
				'A library rail with the account at its foot, and the order in flight in a bar.',
			),
		],
	},
	{
		description: 'The first page after signing in, built for browsing.',
		group: 'Pages',
		id: 'home',
		name: 'Home',
		render: (variant) => (
			<CustomerHome
				key={variant}
				variant={variant as CustomerHomeVariant}
			/>
		),
		source: customerHomeSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'shelves',
				'Shelves',
				'Category shortcuts, titled rows with See all; one shelf still loading.',
			),
			variant(
				'hero',
				'Hero-led',
				'A promotion carousel leads; one shelf failed and offers a retry.',
			),
		],
	},
	{
		description: 'A collection of stores, never a table, with two views.',
		group: 'Pages',
		id: 'main-page',
		name: 'Main page',
		render: (variant) => (
			<CustomerMainPage
				key={variant}
				variant={variant as CustomerMainPageVariant}
			/>
		),
		source: customerMainPageSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'grid',
				'Grid',
				'Image-first cards, filter chips with counts, Load more.',
				'Views',
			),
			variant(
				'list',
				'List',
				'The same stores as rows, for scanning more at once.',
				'Views',
			),
			variant(
				'loading',
				'Loading',
				'The first read pending: header and chips stay, cards as skeletons.',
				'States',
			),
			variant(
				'no-results',
				'No results',
				'Filters that match no store: chips stay, Clear filters.',
				'States',
			),
			variant(
				'error',
				'Error',
				'The read failed: the frame stays, the stores retry in place.',
				'States',
			),
		],
	},
	{
		description: 'Search, before the query and after it.',
		group: 'Pages',
		id: 'search-results',
		name: 'Search results',
		render: (variant) => (
			<CustomerSearchResults
				key={variant}
				variant={variant as CustomerSearchResultsVariant}
			/>
		),
		source: customerSearchResultsSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'categories',
				'Categories',
				'An empty field: recent searches and every category to browse.',
				'Before typing',
			),
			variant(
				'top-result',
				'Top result',
				'The best match large, dishes beside it, kinds as pills with counts.',
				'Results',
			),
			variant(
				'sidebar-filters',
				'Side filters',
				'Filters always open in a column, each applied one a chip.',
				'Results',
			),
			variant(
				'sheet-filters',
				'Filter sheet',
				'Filters behind one button, in a side sheet; the cards keep the width.',
				'Results',
			),
			variant(
				'loading',
				'Loading',
				'The read pending: query and scopes stay, without numbers.',
				'States',
			),
			variant(
				'no-results',
				'No results',
				'A query nothing matches: what to try instead.',
				'States',
			),
			variant(
				'error',
				'Error',
				'The read failed: the frame stays, the results retry.',
				'States',
			),
		],
	},
	{
		description: 'Reading one item, with the key part kept on screen.',
		group: 'Records',
		id: 'details',
		name: 'Details',
		render: (variant) => (
			<CustomerDetails
				key={variant}
				variant={variant as CustomerDetailsVariant}
			/>
		),
		source: customerDetailsSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'media-top',
				'Store page',
				'Back link, identity and actions, banner, sticky categories, cart column.',
				'Pages',
			),
			variant(
				'media-side',
				'Product page',
				'Back link, identity and actions, media beside the price, then contents.',
				'Pages',
			),
			variant(
				'loading',
				'Loading',
				'The store read pending: header and sections as skeletons.',
				'States',
			),
			variant(
				'not-found',
				'Not found',
				'The id resolves to nothing: the reason and the way back, no retry.',
				'States',
			),
			variant(
				'denied',
				'Denied',
				'An adults-only store: the reason and the path that unlocks it.',
				'States',
			),
		],
	},
	{
		description: 'Filling something in, at three sizes.',
		group: 'Records',
		id: 'forms',
		name: 'Forms',
		render: (variant) => (
			<CustomerForms
				key={variant}
				variant={variant as CustomerFormsVariant}
			/>
		),
		source: customerFormsSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'page',
				'Page',
				'Placing an order as checkout does: summary and coupon left, method tabs and the total above Place order right.',
			),
			variant(
				'modal',
				'Modal',
				'A new address over the saved ones; each one’s menu from its verdict.',
			),
			variant(
				'stepper',
				'Stepper',
				'Reporting a problem with an order, in steps, "Step 2 of 3" on top.',
			),
		],
	},
	{
		description: 'A person, as they see themselves and as others see them.',
		group: 'Account',
		id: 'profile',
		name: 'Profile',
		render: (variant) => (
			<CustomerProfile
				key={variant}
				variant={variant as CustomerProfileVariant}
			/>
		),
		source: customerProfileSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'account-hub',
				'Account hub',
				'Who you are, then a menu of destinations.',
			),
			variant(
				'public',
				'Public',
				'Someone else: Follow and Share of one weight, the rest behind “…”.',
			),
		],
	},
	{
		description: 'Preferences, security and the account itself.',
		group: 'Account',
		id: 'settings',
		name: 'Settings',
		render: (variant) => (
			<CustomerSettings
				key={variant}
				variant={variant as CustomerSettingsVariant}
			/>
		),
		source: customerSettingsSource,
		stage: 'fill' as const,
		variants: settingsVariants,
	},
	{
		description: 'What happened that needs attention, and the order in flight.',
		group: 'Account',
		id: 'notifications',
		name: 'Notifications',
		render: (variant) => (
			<CustomerNotifications
				key={variant}
				variant={variant as CustomerNotificationsVariant}
			/>
		),
		source: customerNotificationsSource,
		stage: 'fill' as const,
		variants: [
			variant('popover', 'Popover', 'The latest few, from the header bell.'),
			variant(
				'popover-empty',
				'Caught up',
				'A plain bell, open on nothing new.',
			),
			variant(
				'sheet',
				'Sheet',
				'View all as a side sheet: every notification, by day, filterable.',
			),
			variant(
				'page',
				'Page',
				'The whole inbox by day: filters by kind, search, row actions.',
			),
			variant(
				'live-status',
				'Live status',
				'An order on its way: a banner across the shell and a tracker page.',
			),
		],
	},
	{
		description: 'A page with nothing to show, for five different reasons.',
		group: 'States',
		id: 'empty-state',
		name: 'Empty state',
		render: (variant) => (
			<CustomerEmptyState
				key={variant}
				variant={variant as CustomerEmptyStateVariant}
			/>
		),
		source: customerEmptyStateSource,
		stage: 'fill' as const,
		variants: [
			variant('empty', 'Empty', 'No orders yet, and the way to the first.'),
			variant('first-run', 'First run', 'A setup list before the first order.'),
			variant(
				'no-results',
				'No results',
				'A search the filters narrowed to nothing.',
			),
			variant('cleared', 'Cleared', 'Nothing left, and that is good news.'),
			variant('out-of-area', 'Out of area', 'The address is not served yet.'),
		],
	},
	{
		description: 'Error pages on the minimal shell; offline keeps the page.',
		group: 'States',
		id: 'system-pages',
		name: 'System pages',
		render: (variant) => (
			<CustomerSystemPages
				key={variant}
				variant={variant as CustomerSystemPagesVariant}
			/>
		),
		source: customerSystemPagesSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'forbidden',
				'Sign in',
				'A 403, which for a consumer means signed out.',
			),
			variant('not-found', '404', 'The address points at nothing.'),
			variant('server-error', '500', 'Something failed on our side.'),
			variant('maintenance', 'Maintenance', 'Down on purpose, and until when.'),
			variant(
				'offline',
				'Offline',
				'What loaded stays, dated; writes inert with No connection.',
			),
		],
	},
]

/*
 * The landing follows 16-landing: a public surface, so every section is
 * mobile-first (RSP-1) with 44px targets on a phone (RSP-4), and one action
 * with one label — "Start free trial", the sign-up — in the header, the hero
 * and the closing band; each plan's button buys it ("Choose Acme Pro").
 * Sections sit centred on the stage; the header and the pages fill it,
 * because they are whole shells that scroll.
 */
const LANDING_STATES = 'States'

const landingPageLayouts: AudienceLayout[] = [
	{
		description:
			'Logo, four links, "Sign in" and the action; sticky and solid on scroll.',
		group: 'Sections',
		id: 'header',
		name: 'Header',
		render: (variant) => <LandingHeader variant={variant as HeaderVariant} />,
		source: landingHeaderSource,
		stage: 'fill',
		variants: [
			variant(
				'minimal',
				'Minimal',
				'Links beside the logo, actions at the end.',
			),
			variant('centered', 'Centered', 'Links in the true centre of the bar.'),
			variant(
				'scrolled',
				'Scrolled',
				'Condensed, bordered and solid over the content.',
				LANDING_STATES,
			),
			variant(
				'menu-open',
				'Menu open',
				'Phone menu: covers the screen, closes with ✕ or Esc, ends on the action.',
				LANDING_STATES,
			),
		],
	},
	{
		description: 'One-idea headline, two short lines, the action and proof.',
		group: 'Sections',
		id: 'hero',
		name: 'Hero',
		render: (variant) => <Hero variant={variant as HeroVariant} />,
		source: heroSource,
		stage: 'center',
		variants: [
			variant(
				'centered-with-screenshot',
				'Product shot',
				'Copy centred above the product. The SaaS default.',
			),
			variant('centered', 'Centered', 'Headline and actions, centred.'),
			variant('split', 'Split', 'Copy beside the product.'),
		],
	},
	{
		description: 'What the product does, shown with the product.',
		group: 'Sections',
		id: 'features',
		name: 'Features',
		render: (variant) => <Features variant={variant as FeaturesVariant} />,
		source: featuresSource,
		stage: 'center',
		variants: [
			variant('grid', 'Grid', 'Icon, title and line, three by two.'),
			variant(
				'alternating',
				'Alternating',
				'Copy and a product fragment, swapping sides.',
			),
			variant('bento', 'Bento', 'Unequal tiles, each a working fragment.'),
		],
	},
	{
		description: 'Why to believe it: named people, companies and cities.',
		group: 'Sections',
		id: 'social-proof',
		name: 'Social proof',
		render: (variant) => (
			<SocialProof variant={variant as SocialProofVariant} />
		),
		source: socialProofSource,
		stage: 'center',
		variants: [
			variant('logos', 'Logos', 'Six monochrome customer marks.'),
			variant('featured', 'Featured quote', 'One long quote, large.'),
			variant(
				'testimonials',
				'Quote cards',
				'Three quotes with a name, a role and a city.',
			),
		],
	},
	{
		description: 'Prices in money, a button per plan into the checkout.',
		group: 'Sections',
		id: 'pricing',
		name: 'Pricing',
		render: (variant) => <Pricing variant={variant as PricingVariant} />,
		source: pricingSource,
		stage: 'center',
		variants: [
			variant(
				'tiers',
				'Tiers',
				'Three plans and the cycle switch; saving in money.',
			),
			variant('cycles', 'Cycles', 'One plan, monthly and yearly side by side.'),
			variant(
				'comparison',
				'Comparison',
				'Feature by plan, a button per plan.',
			),
		],
	},
	{
		description: 'The objections in an accordion, a person one click away.',
		group: 'Sections',
		id: 'faq',
		name: 'FAQ',
		render: (variant) => <Faq variant={variant as FaqVariant} />,
		source: faqSource,
		stage: 'center',
		variants: [
			variant('closed', 'Closed', 'Every question closed, scanned by title.'),
			variant(
				'one-open',
				'One open',
				'One answer open; opening another closes it.',
			),
		],
	},
	{
		description: "The last ask, with the hero's action and label.",
		group: 'Sections',
		id: 'call-to-action',
		name: 'Call to action',
		render: (variant) => (
			<CallToAction variant={variant as CallToActionVariant} />
		),
		source: callToActionSource,
		stage: 'center',
		variants: [
			variant('banner', 'Banner', 'A full-width band.'),
			variant('card', 'Card', 'A contained card.'),
		],
	},
	{
		description: 'Links, legal, language and socials; no second ask.',
		group: 'Sections',
		id: 'footer',
		name: 'Footer',
		render: (variant) => <LandingFooter variant={variant as FooterVariant} />,
		source: landingFooterSource,
		stage: 'center',
		variants: [
			variant('simple', 'Simple', 'One row, then the legal row.'),
			variant('columns', 'Columns', 'Grouped link columns.'),
		],
	},
	{
		description: "The site's pages, under one header and footer.",
		group: 'Page',
		id: 'full-page',
		name: 'Full page',
		render: (variant) => <FullPage variant={variant as FullPageVariant} />,
		source: fullPageSource,
		stage: 'fill',
		variants: [
			variant(
				'recommended',
				'Landing',
				'Every section in order; one action, one closing ask.',
			),
			{
				...variant(
					'not-found',
					'Not found',
					"The site's 404: brand, language and a way back.",
				),
				source: notFoundSource,
			},
			{
				...variant(
					'legal',
					'Legal page',
					'Dated, indexed with anchors, no sales ask at the end.',
				),
				source: legalSource,
			},
		],
	},
]

/*
 * Checkout follows 15-checkout: one page, the summary on the left and the
 * payment on the right, every state a variant of that page. Public surface,
 * so every variant is mobile-first (RSP-1): one column on a phone — the
 * compact summary first, the total repeated beside the pay button — and two
 * from `md`. There is no separate Mobile group: each variant is the phone
 * layout too. Nobody signs in on checkout: with no session the payment column
 * hands the person to `apps/auth` with the return path (PRM-3).
 */
const PAY = 'Pay'
const STATES = 'States'
const SIGNED_IN = 'Existing customer'
const PIX = 'Pix'
const FIRST_PURCHASE = 'First purchase'
const CANNOT_OPEN = 'Cannot open'

const checkoutLayouts: AudienceLayout[] = [
	{
		description:
			'A small shop from the shelf to the order: catalogue, product, cart, checkout.',
		group: 'Shopping',
		id: 'storefront',
		name: 'Storefront',
		render: (variant) => <Storefront variant={variant as StorefrontVariant} />,
		source: storefrontSource,
		// A whole shell: the header stays, the content pane scrolls.
		stage: 'fill' as const,
		variants: [
			variant(
				'catalog',
				'Catalog',
				'Every product in a grid, with search, category pills and the count.',
			),
			variant(
				'category-filtered',
				'Category filtered',
				'One category picked, its products only, a breadcrumb back to all.',
			),
			variant(
				'search-empty',
				'Search empty',
				'A search that matches nothing, and a button to clear it.',
			),
			variant(
				'item-detail',
				'Item detail',
				'One product: price, rating, an option, quantity, Add to cart, related items.',
			),
			variant(
				'cart',
				'Cart',
				'Three lines; removing confirms, from the bin or from Decrease at 1. Totals, Finalizar compra.',
			),
			variant(
				'cart-empty',
				'Cart empty',
				'Nothing in the cart yet, and the way back to the products.',
			),
			variant(
				'cart-drawer',
				'Cart drawer',
				'The cart in a sheet over the catalog, with the totals and the way on.',
			),
			variant(
				'order-checkout',
				'Order checkout',
				'Split checkout: lines and totals, delivery address, shipping, card with installments.',
			),
			variant(
				'order-pix',
				'Order Pix',
				'Pix chosen: approval on the spot and 5% off the products in the totals.',
			),
			variant(
				'order-boleto',
				'Order boleto',
				'Boleto chosen: due in 3 business days, the order ships once it is paid.',
			),
			variant(
				'order-card-declined',
				'Order card declined',
				'The card refused above the pay button, nothing charged, Pix as the way out.',
			),
			variant(
				'order-pix-waiting',
				'Order Pix waiting',
				'Paid with Pix: the QR code, copia e cola, a countdown and the order number.',
			),
			variant(
				'order-confirmed',
				'Order confirmed',
				'Order placed: number, items, delivery address and estimate, payment summary.',
			),
		],
	},
	{
		description:
			'Summary and payment side by side; one column on a phone, the total by the button.',
		group: 'Purchase',
		id: 'checkout',
		name: 'Checkout',
		render: (variant) => <Checkout variant={variant as CheckoutVariant} />,
		source: checkoutSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'card',
				'Card',
				'Monthly, card tab: price, Total hoje, recurrence; Assinar waits for the card, saying why.',
				PAY,
			),
			variant(
				'annual',
				'Annual',
				'Cycle switch on: "2 meses grátis", the discount line and the new total.',
				PAY,
			),
			variant(
				'coupon-applied',
				'Coupon applied',
				'A removable coupon tag and its discount line, with the reason.',
				PAY,
			),
			variant(
				'pix',
				'Pix',
				'Pix tab on the annual: the code’s condition, no renewal, Gerar código Pix.',
				PAY,
			),
			variant(
				'pix-monthly',
				'Pix on monthly',
				'Monthly cycle: the Pix tab stays, inert, with why.',
				PAY,
			),
			variant(
				'boleto',
				'Boleto',
				'Boleto tab: name and CPF, due date, when access starts.',
				PAY,
			),
			variant(
				'sign-in-to-continue',
				'No session',
				'The reason and Entrar para continuar to auth, back to the same plan.',
				PAY,
			),
			variant(
				'loading',
				'Loading',
				'Skeleton of the price and the summary; no price before the real one.',
				STATES,
			),
			variant(
				'submitting',
				'Submitting',
				'Assinar shows the spinner, keeps its label and is inert.',
				STATES,
			),
			variant(
				'validation-errors',
				'Field errors',
				'Each error once, in its field; nothing repeated above the button.',
				STATES,
			),
			variant(
				'card-declined',
				'Card declined',
				'The reason at the top of the payment column, Pagar com Pix as the way out.',
				STATES,
			),
			variant(
				'too-many-attempts',
				'Too many attempts',
				'A 429: the sentence on top, Assinar inert with the reason.',
				STATES,
			),
			variant(
				'offline',
				'No connection',
				'Typed values stay; Assinar inert with "Sem conexão".',
				STATES,
			),
			variant(
				'invalid-cycle',
				'Invalid cycle',
				'The link asked for a cycle that does not exist: the default, saying so.',
				STATES,
			),
			variant(
				'summary-expanded',
				'Summary expanded',
				'At phone width, the folded summary opened: switch, totals, recurrence.',
				STATES,
			),
			variant(
				'upgrade-proration',
				'Upgrade',
				'Starter to Pro: credit for unused days, what is due today, saved cards.',
				SIGNED_IN,
			),
			variant(
				'downgrade-scheduled',
				'Downgrade',
				'Nothing charged today; the change lands at the period’s end, with what is lost.',
				SIGNED_IN,
			),
			variant(
				'interval-change',
				'Interval change',
				'Same plan to the annual, the month credited; off, the button says why.',
				SIGNED_IN,
			),
			variant(
				'saved-method',
				'Saved method',
				'Trial over: the cards on file preselected, the same quote.',
				SIGNED_IN,
			),
		],
	},
	{
		description: 'The checkout after the code or the boleto was issued.',
		group: 'After payment',
		id: 'checkout-pending',
		name: 'Pending',
		render: (variant) => (
			<CheckoutPending variant={variant as CheckoutPendingVariant} />
		),
		source: checkoutPendingSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'pix-waiting',
				'Waiting',
				'QR, amount, copia e cola, countdown, and the screen moving on by itself.',
				PIX,
			),
			variant(
				'pix-expired',
				'Expired',
				'The QR veiled and smaller, so Gerar novo código fits the first phone screen.',
				PIX,
			),
			variant(
				'pix-paid',
				'Paid',
				'The payment landed: active, receipt sent, Ir para o app.',
				PIX,
			),
			variant(
				'pix-error',
				'Error',
				'The code could not be generated: the reason, Tentar de novo, the card.',
				PIX,
			),
			variant(
				'boleto-issued',
				'Boleto issued',
				'Amount, due date, the line to copy, the PDF, when it confirms.',
				'Boleto',
			),
		],
	},
	{
		description: 'How it ended, and the pages that end it before it starts.',
		group: 'After payment',
		id: 'checkout-result',
		name: 'Result',
		render: (variant) => (
			<CheckoutResult variant={variant as CheckoutResultVariant} />
		),
		source: checkoutResultSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'confirmed',
				'Success',
				'Paid: the receipt, what was charged, Ir para o app.',
				FIRST_PURCHASE,
			),
			variant(
				'processing',
				'Processing',
				'The bank is still confirming: what to expect and when.',
				FIRST_PURCHASE,
			),
			variant(
				'error',
				'Error',
				'A transient failure: the reason, Tentar de novo, Trocar método.',
				FIRST_PURCHASE,
			),
			variant(
				'bank-verification',
				'Bank verification',
				'Back from 3-D Secure: Confirmando…, moving on by itself.',
				FIRST_PURCHASE,
			),
			variant(
				'boleto-awaiting',
				'Boleto awaiting',
				'The boleto is out; access starts when the bank confirms.',
				FIRST_PURCHASE,
			),
			variant(
				'already-subscribed',
				'Already subscribed',
				'Nothing charged: the plan is active, the way into the product.',
				SIGNED_IN,
			),
			variant(
				'upgrade-confirmed',
				'Upgrade confirmed',
				'The new plan is live, what was charged and the next charge.',
				SIGNED_IN,
			),
			variant(
				'downgrade-scheduled-confirmed',
				'Downgrade scheduled',
				'Nothing changes until the date; choose who stays, or undo it.',
				SIGNED_IN,
			),
			variant(
				'invalid-plan',
				'Plan not found',
				'The link names no plan: the reason and Ver planos.',
				CANNOT_OPEN,
			),
			variant(
				'unavailable',
				'Unavailable',
				'The reason, Tentar de novo and a contact to click.',
				CANNOT_OPEN,
			),
		],
	},
	{
		description: 'Plan, method, details, invoices and cancellation.',
		group: 'Subscription',
		id: 'billing-portal',
		name: 'Billing portal',
		render: (variant) => (
			<BillingPortal variant={variant as BillingPortalVariant} />
		),
		source: billingPortalSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'overview',
				'Overview',
				'Current plan, method, billing details, recent invoices.',
			),
			variant(
				'overview-past-due',
				'Past due',
				'The renewal failed: what to do, by when, and an open invoice to pay.',
			),
			variant(
				'update-method',
				'Update method',
				'Replacing the payment method for the next charges.',
			),
			variant(
				'update-billing-info',
				'Billing info',
				'CPF/CNPJ, company name and address for the invoices.',
			),
			variant('invoices', 'Invoices', 'Every charge, with its invoice.'),
			variant(
				'cancel-reason',
				'Cancel: reason',
				'Why they are leaving, and what happens after.',
			),
			variant(
				'cancel-retention-offer',
				'Cancel: offer',
				'A discount to stay, answering the reason given.',
			),
			variant(
				'cancel-confirm',
				'Cancel: confirm',
				'The impact: who loses Acme Pro, what expires; the dismiss reads Manter assinatura.',
			),
			variant(
				'canceled-grace',
				'Canceled, grace',
				'Canceled but active until the period ends, with Reactivate.',
			),
			variant(
				'canceled-final',
				'Canceled, final',
				'Ended: subscribe again, and the invoice history.',
			),
		],
	},
]

/*
 * Auth is `apps/auth`: the OAuth PKCE server's own screens. A product with no
 * session sends the person here with the return path and the reason (PRM-3,
 * RTE-7). Public surface, so every screen is mobile-first (RSP-1). Each
 * layout's Flow variants are the ways to ship it; its States variants are the
 * same screen in each answer the server can give.
 */
const authLayouts: AudienceLayout[] = [
	{
		description:
			'Email and password, with the providers the deployment turned on.',
		group: 'Sign in',
		id: 'sign-in',
		name: 'Sign in',
		render: (variant) => (
			<SignIn
				key={variant}
				variant={variant as SignInVariant}
			/>
		),
		source: signInSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'password',
				'Password only',
				'No provider configured: no divider, no buttons.',
				'Flow',
			),
			variant(
				'providers',
				'With providers',
				'Google and Microsoft under "or"; Apple is off, so absent.',
				'Flow',
			),
			variant(
				'split',
				'Brand panel',
				'From lg, the form beside a brand panel the full height of the screen; below lg, the column alone.',
				'Flow',
			),
			variant(
				'gate',
				'Contextual gate',
				'A protected link: "Sign in to see @melissa.campos", form beside.',
				'Flow',
			),
			variant(
				'session-expired',
				'Session ended',
				'Back after the session ended, told where they will land.',
				'Flow',
			),
			variant(
				'field-errors',
				'Field errors',
				'Each error under its field; the primary inert with the reason.',
				'States',
			),
			variant(
				'invalid-credentials',
				'Wrong credentials',
				'Above the form, from the dictionary; never says which field.',
				'States',
			),
			variant(
				'too-many-attempts',
				'Too many attempts',
				'A 429: the sentence, and every write inert until later.',
				'States',
			),
			variant(
				'locked',
				'Account locked',
				'Locked: reset the password or contact support.',
				'States',
			),
			variant(
				'offline',
				'No connection',
				'Typed values stay; every write inert with "No connection".',
				'States',
			),
			variant(
				'submitting',
				'Signing in',
				'The primary shows a spinner and keeps its label.',
				'States',
			),
		],
	},
	{
		description: 'Progressive sign-up: email, then the code, then the rest.',
		group: 'Sign up',
		id: 'sign-up',
		name: 'Sign up',
		render: (variant) => (
			<SignUp
				key={variant}
				variant={variant as SignUpVariant}
			/>
		),
		source: signUpSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'email',
				'Email',
				'Step one: the address alone, providers below.',
				'Flow',
			),
			variant(
				'split',
				'Brand panel',
				'From lg, step one beside a brand panel the full height of the screen; below lg, the column alone.',
				'Flow',
			),
			{
				...variant(
					'code',
					'Code',
					'Step two: six boxes, masked address, resend countdown, Cancel.',
					'Flow',
				),
				source: codeStepSource,
			},
			variant(
				'details',
				'Name and password',
				'Step three: two fields, one password with Show.',
				'Flow',
			),
			{
				...variant(
					'code-expired',
					'Code expired',
					'The code ran out: the error with Send a new code.',
					'States',
				),
				source: codeStepSource,
			},
		],
	},
	{
		description: 'Sign in with an email and a one-time code, on one page.',
		group: 'Sign in',
		id: 'passwordless',
		name: 'Passwordless',
		render: (variant) => (
			<Passwordless
				key={variant}
				variant={variant as PasswordlessVariant}
			/>
		),
		source: passwordlessSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'email',
				'Request code',
				'Step one: the address the code goes to.',
				'Flow',
			),
			{
				...variant(
					'code',
					'Enter code',
					'Step two: six boxes to a masked address, with a countdown.',
					'Flow',
				),
				source: codeStepSource,
			},
			{
				...variant(
					'wrong-code',
					'Wrong code',
					'The code refused: the error under the boxes.',
					'States',
				),
				source: codeStepSource,
			},
		],
	},
	{
		description: 'Pick a workspace after sign-in; switch later in the product.',
		group: 'Workspaces',
		id: 'workspace-picker',
		name: 'Choose workspace',
		render: (variant) => (
			<WorkspacePicker
				key={variant}
				variant={variant as WorkspacePickerVariant}
			/>
		),
		source: workspacePickerSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'cards',
				'Cards',
				'Avatar, name, role and "…" per card; + to create; Sign out.',
			),
			variant(
				'list',
				'List',
				'The same choice as rows, for someone in many workspaces.',
			),
		],
	},
	{
		description: 'Invitation link, by who opens it and the invite status.',
		group: 'Invitation',
		id: 'invite-accept',
		name: 'Accept invite',
		render: (variant) => (
			<InviteAccept
				key={variant}
				variant={variant as InviteAcceptVariant}
			/>
		),
		source: inviteAcceptSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'signed-in',
				'Signed in',
				'The invited account: Accept or Decline.',
				'Flow',
			),
			variant(
				'split',
				'Brand panel',
				'From lg, Accept or Decline beside a brand panel the full height of the screen; below lg, the column alone.',
				'Flow',
			),
			variant(
				'new-account',
				'New account',
				'Signed out: name and password, the address locked.',
				'Flow',
			),
			variant(
				'other-account',
				'Other account',
				'Another account: switch, or continue as who they are.',
				'Flow',
			),
			variant(
				'expired',
				'Expired',
				'Nothing to accept: email the inviter, or go to sign in.',
				'States',
			),
		],
	},
	{
		description: 'Password recovery: email, code, then a new password.',
		group: 'Forgot password',
		id: 'forgot-password',
		name: 'Forgot password',
		render: (variant) => (
			<ForgotPassword
				key={variant}
				variant={variant as ForgotPasswordVariant}
			/>
		),
		source: forgotPasswordSource,
		stage: 'fill' as const,
		variants: [
			variant(
				'request',
				'Request',
				'One field, one button, the way back.',
				'Flow',
			),
			{
				...variant(
					'verify',
					'Enter code',
					'"If an account exists", masked; countdown and Cancel.',
					'Flow',
				),
				source: codeStepSource,
			},
			variant(
				'reset',
				'New password',
				'One password with Show and strength; no confirmation.',
				'Flow',
			),
			variant(
				'too-many-attempts',
				'Too many attempts',
				'A 429 on Send code: the sentence, the primary inert.',
				'States',
			),
			{
				...variant(
					'code-expired',
					'Code expired',
					'The code ran out: the error with Send a new code.',
					'States',
				),
				source: codeStepSource,
			},
		],
	},
]

export const audiences: Audience[] = [
	{
		layouts: authLayouts,
		responsive: true,
		scenarios: scenariosOf(authLayouts),
		slug: 'auth',
		summary:
			'Everything between a stranger and a session. These screens are small, high-traffic, and where a design system is judged first.',
		tagline: 'Entering the product',
		title: 'Auth',
		to: '/libs/react-ui/audiences/auth',
	},
	{
		layouts: backofficeLayouts,
		scenarios: scenariosOf(backofficeLayouts),
		slug: 'backoffice',
		summary:
			'Internal tools for the team running the operation. Dense, keyboard-driven, and judged on how much it shows at once.',
		tagline: 'Running the operation',
		title: 'Backoffice',
		to: '/libs/react-ui/audiences/backoffice',
	},
	{
		layouts: b2bLayouts,
		scenarios: scenariosOf(b2bLayouts),
		slug: 'b2b',
		summary:
			'What a paying customer administers inside their own account. Same density as Backoffice, scoped to one organisation.',
		tagline: 'Administering an account',
		title: 'B2B Facing',
		to: '/libs/react-ui/audiences/b2b',
	},
	{
		layouts: customerLayouts,
		scenarios: scenariosOf(customerLayouts),
		slug: 'customer',
		summary:
			'The consumer surface. Wider layouts, lists instead of tables, and more room for media than for data.',
		tagline: 'Using the product',
		title: 'Customer Facing',
		to: '/libs/react-ui/audiences/customer',
	},
	{
		layouts: landingPageLayouts,
		responsive: true,
		scenarios: scenariosOf(landingPageLayouts),
		slug: 'landing-page',
		summary:
			'The page before the product. It is measured on conversion rather than on task completion, which makes it the one audience where the design system has to get out of the way.',
		tagline: 'Before the product',
		title: 'Landing Page',
		to: '/libs/react-ui/audiences/landing-page',
	},
	{
		layouts: checkoutLayouts,
		responsive: true,
		scenarios: scenariosOf(checkoutLayouts),
		slug: 'checkout',
		summary:
			'Where money changes hands, for a person buying a first plan and for a customer changing theirs. Every step is abandonable, and the unhappy paths matter more here than anywhere else.',
		tagline: 'Paying for it',
		title: 'Checkout',
		to: '/libs/react-ui/audiences/checkout',
	},
]

export function findAudience(slug: string): Audience | undefined {
	return audiences.find((audience) => audience.slug === slug)
}
