import type { CaptureScreen } from '@/components/docs/NativeCaptures'
import type { CaptureVariant, NativePlatform } from '@/lib/native-captures'

/**
 * Who the native screens are for.
 *
 * The same idea cut for phones. Backoffice, the landing page and checkout stay
 * on the web, and so does sign-in: the app presents itself and hands off to the
 * web auth over OAuth. Each audience has a main animation and, per screen,
 * stills of every variant on iOS and on Android.
 */

export type NativeAudience = {
	slug: string
	title: string
	tagline: string
	summary: string
	screens: CaptureScreen[]
}

function variant(
	id: string,
	label: string,
	description: string,
	group = 'Variants',
	platforms?: NativePlatform[],
): CaptureVariant {
	return {
		description,
		group,
		id,
		label,
		platforms,
	}
}

const onboarding: CaptureScreen[] = [
	{
		description: 'From the icon to the first view.',
		group: 'Entry',
		id: 'launch',
		name: 'Launch',
		variants: [
			variant('light', 'Light', 'The system launch screen, then the brand.'),
			variant('dark', 'Dark', 'The same in the dark appearance.'),
		],
	},
	{
		description: 'What the app is, before asking for anything.',
		group: 'Entry',
		id: 'presentation',
		name: 'Presentation',
		variants: [
			variant(
				'slides',
				'Slides',
				'A full-screen Carousel that plays by itself, dots and a text-only Skip.',
			),
			variant(
				'last-slide',
				'Last slide',
				'Enter, full width, and Create account; a closed browser comes back here.',
			),
		],
	},
	{
		description: 'The system browser session that hosts the web auth.',
		group: 'Handoff',
		id: 'browser',
		name: 'Browser session',
		variants: [
			variant(
				'consent',
				'Consent prompt',
				'iOS asks before ASWebAuthenticationSession opens the site.',
				'Variants',
				[
					'ios',
				],
			),
			variant(
				'web-auth',
				'Web auth',
				'The web sign-in inside the session: a sheet on iOS, a Custom Tab on Android.',
			),
		],
	},
	{
		description: 'Back in the app with a code, or without one.',
		group: 'Handoff',
		id: 'callback',
		name: 'Callback',
		variants: [
			variant(
				'exchanging',
				'Exchanging',
				'Loader while the code becomes a session.',
			),
			variant(
				'failed',
				'Failed',
				'The reason above Enter, which is the retry.',
			),
			variant(
				'offline',
				'Offline',
				'No connection: Enter is inert and a tap says why.',
			),
		],
	},
]

const customer: CaptureScreen[] = [
	{
		description: 'The frame every page sits in.',
		group: 'Shell',
		id: 'app-shell',
		name: 'App shell',
		variants: [
			variant(
				'tabs',
				'Tabs',
				'Four destinations, a central + and the unread count on the bell.',
			),
			variant(
				'create-menu',
				'Create menu',
				'The + opens what can be created; an option with nothing to act on says why.',
			),
			variant(
				'tablet',
				'Tablet',
				'Sidebar on iPad, navigation rail on Android tablets.',
			),
			variant(
				'offline',
				'Offline',
				'Banner under the bar, the time of the last update, numbers as — and writes inert.',
			),
		],
	},
	{
		description: 'The first page after signing in.',
		group: 'Pages',
		id: 'home',
		name: 'Home',
		variants: [
			variant(
				'overview',
				'Overview',
				'Greeting, what needs attention and order counts that open the list.',
			),
			variant(
				'first-run',
				'First run',
				'Empty account: a checklist of first steps.',
			),
			variant('loading', 'Loading', 'Skeleton in the shape of the page.'),
		],
	},
	{
		description: 'A collection, with search and filters.',
		group: 'Pages',
		id: 'main-page',
		name: 'Main page',
		variants: [
			variant(
				'list',
				'List',
				'Category chips with counts; a Badge only on the exception.',
				'Views',
			),
			variant(
				'filter-sheet',
				'Filter sheet',
				'Chip groups with counts per option and See N results.',
				'Views',
			),
			variant(
				'filtered',
				'Filtered',
				'Applied filters as removable chips, and Clear filters.',
				'States',
			),
			variant(
				'row-menu',
				'Row menu',
				'The … of a row from its can; an action not allowed says why.',
				'States',
			),
			variant('loading', 'Loading', 'Skeleton rows.', 'States'),
			variant(
				'empty',
				'Empty',
				'An empty catalogue: what will appear, no button.',
				'States',
			),
			variant('error', 'Error', 'ErrorState with Try again.', 'States'),
			variant(
				'offline',
				'Offline',
				'Cached rows with the time of the last update; Add to cart inert.',
				'States',
			),
		],
	},
	{
		description: 'Find something across the app.',
		group: 'Pages',
		id: 'search',
		name: 'Search',
		variants: [
			variant('recent', 'Recent', 'Recent searches before typing.'),
			variant('results', 'Results', 'Results as the user types.'),
			variant('no-results', 'No results', 'What to try, and Clear search.'),
		],
	},
	{
		description: 'One record, its facts and its actions.',
		group: 'Records',
		id: 'details',
		name: 'Details',
		variants: [
			variant(
				'overview',
				'Overview',
				'Header, SKU to copy, DescriptionList, the CTA pinned at the bottom.',
			),
			variant(
				'menu',
				'Menu open',
				'The more Menu; an action not available says why.',
			),
			variant(
				'gallery',
				'Gallery',
				'Photos full screen with the position and Close on top.',
			),
			variant(
				'not-found',
				'Not found',
				'A link to a product that is gone: not found and the way back.',
			),
		],
	},
	{
		description: 'What the customer bought, and what each order allows.',
		group: 'Records',
		id: 'orders',
		name: 'Orders',
		variants: [
			variant(
				'list',
				'List',
				'Chips with counts from the counts read; a Badge for in progress and cancelled.',
				'List',
			),
			variant('filtered', 'Filtered', 'The Delivered chip selected.', 'List'),
			variant(
				'detail',
				'Detail',
				'Items, total, address and the delivery Timeline; Schedule pinned.',
				'Detail',
			),
			variant(
				'delivered',
				'Delivered',
				'The whole Timeline done; Review pinned.',
				'Detail',
			),
			variant(
				'menu',
				'Menu open',
				'Every action with the reason when it does not apply; Cancel last.',
				'Detail',
			),
			variant(
				'from-notification',
				'From a notification',
				'A push opens the order over Notifications.',
				'Detail',
			),
			variant(
				'cancel-confirm',
				'Cancel confirm',
				'Destructive Confirm that says what happens to the money.',
				'Cancel',
			),
			variant(
				'cancel-failed',
				'Cancel failed',
				'The failure inside the Confirm.',
				'Cancel',
			),
			variant(
				'schedule-step',
				'Schedule: step',
				'Wizard 1/3: Continue inert until a choice, with the reason.',
				'Schedule',
			),
			variant(
				'schedule-review',
				'Schedule: review',
				'The last step, absolute date and window.',
				'Schedule',
			),
			variant(
				'schedule-finished',
				'Schedule: done',
				'Lands on the order with its new step and a Toast.',
				'Schedule',
			),
		],
	},
	{
		description: 'Create and edit.',
		group: 'Records',
		id: 'forms',
		name: 'Forms',
		variants: [
			variant(
				'single-field',
				'One-field editor',
				'A row of Edit profile opens the editor of its one field.',
				'Editor',
			),
			variant(
				'single-field-error',
				'Editor with error',
				'The error under the field after Save.',
				'Editor',
			),
			variant(
				'discard-changes',
				'Discard changes',
				'Closing with unsaved text asks first.',
				'Editor',
			),
			variant(
				'address-step',
				'Address: step',
				'New address as a wizard: the postal code finds the street.',
				'Wizard',
			),
			variant(
				'address-review',
				'Address: review',
				'The last step before saving.',
				'Wizard',
			),
			variant(
				'file-picker',
				'File picker',
				'Library, camera or files.',
				'Media',
			),
			variant(
				'uploading',
				'Uploading',
				'Progress per file; Send inert until they finish.',
				'Media',
			),
			variant(
				'upload-failed',
				'Upload failed',
				'A file that failed, with its retry.',
				'Media',
			),
		],
	},
	{
		description: 'The person behind the account.',
		group: 'Account',
		id: 'profile',
		name: 'Profile',
		variants: [
			variant(
				'view',
				'View',
				'Avatar, Edit profile and Share side by side, the facts and the rows.',
			),
			variant(
				'edit',
				'Edit',
				'A list of rows, each opening its one-field editor.',
			),
			variant(
				'share',
				'Share',
				'The profile link through the system share sheet.',
			),
		],
	},
	{
		description: 'The password and the devices signed in.',
		group: 'Account',
		id: 'security',
		name: 'Security',
		variants: [
			variant(
				'index',
				'Index',
				'Change password, the devices, and signing the others out.',
			),
			variant(
				'change-password',
				'Change password',
				'Current and new password with its strength; Save waits for the rules.',
			),
		],
	},
	{
		description: 'Where orders go.',
		group: 'Account',
		id: 'addresses',
		name: 'Addresses',
		variants: [
			variant('list', 'List', 'The main address marked; New address pinned.'),
			variant(
				'row-menu',
				'Row menu',
				'Edit, Make main and Delete, destructive and last.',
			),
			variant(
				'delete-confirm',
				'Delete confirm',
				'Destructive Confirm naming what is lost.',
			),
		],
	},
	{
		description: 'What the app told the user.',
		group: 'Account',
		id: 'notifications',
		name: 'Notifications',
		variants: [
			variant(
				'unread',
				'Unread',
				'New first; a notice opens what it is about.',
			),
			variant(
				'empty',
				'Empty',
				'All caught up, with a way to the preferences.',
			),
			variant(
				'preferences',
				'Preferences',
				'The system permission first, then a switch per kind.',
			),
			variant(
				'permission-denied',
				'Permission denied',
				'Open Settings; the switches inert with the reason.',
			),
		],
	},
	{
		description: 'The account, its preferences and the way out.',
		group: 'Account',
		id: 'settings',
		name: 'Settings',
		variants: [
			variant(
				'index',
				'Index',
				'Who is signed in on top; account, preferences, about.',
			),
			variant('sign-out', 'Sign out', 'The destructive row and its Confirm.'),
		],
	},
]

const b2b: CaptureScreen[] = [
	{
		description: 'The frame of an organisation admin.',
		group: 'Shell',
		id: 'app-shell',
		name: 'App shell',
		variants: [
			variant('tabs', 'Tabs', 'Home, Members, Statement, Settings.'),
			variant('tablet', 'Tablet', 'Sidebar on iPad, rail on Android tablets.'),
		],
	},
	{
		description: 'Change the organisation the app acts on.',
		group: 'Shell',
		id: 'switch-organisation',
		name: 'Switch organisation',
		variants: [
			variant(
				'account-sheet',
				'Account sheet',
				'The stores in a sheet, the current one checked.',
			),
			variant(
				'page',
				'Page',
				'Every store with search, for many organisations.',
			),
		],
	},
	{
		description: 'What a manager checks first.',
		group: 'Pages',
		id: 'dashboard',
		name: 'Dashboard',
		variants: [
			variant(
				'overview',
				'Overview',
				'Sales as the hero, what needs attention, the week agenda.',
			),
			variant(
				'block-error',
				'Block error',
				'The numbers failed; the rest of the page goes on.',
			),
			variant('loading', 'Loading', 'Skeleton in the shape of the page.'),
		],
	},
	{
		description: 'The people in the organisation.',
		group: 'Pages',
		id: 'members',
		name: 'Members',
		variants: [
			variant(
				'list',
				'List',
				'Chips with counts, the role as text, a … per row.',
			),
			variant(
				'row-menu',
				'Row menu',
				'As an administrator: Remove inert with the reason.',
			),
			variant(
				'invited',
				'Invited',
				'Pending invites: Resend, and Revoke last.',
			),
			variant(
				'revoke-confirm',
				'Revoke confirm',
				'Destructive Confirm with what happens next.',
			),
			variant('empty', 'Empty', 'Only the owner: invite the first.'),
		],
	},
	{
		description: 'Money in and out.',
		group: 'Pages',
		id: 'statement',
		name: 'Statement',
		variants: [
			variant(
				'list',
				'List',
				'Balance, filter chips on top, movements grouped by day.',
			),
			variant(
				'filters',
				'Filters',
				'A Sheet of chip groups with counts and See N results.',
			),
			variant(
				'denied',
				'Not allowed',
				'A member without access: the reason, no retry.',
			),
		],
	},
	{
		description: 'One member, and what an admin may do.',
		group: 'Records',
		id: 'member-detail',
		name: 'Member detail',
		variants: [
			variant(
				'overview',
				'Overview',
				'Avatar, DescriptionList, the actions in the … of the bar.',
			),
			variant(
				'role',
				'Change role',
				'Radio cards with what each role allows, saved from a Sheet.',
			),
			variant(
				'protected',
				'Not allowed',
				'Remove inert in the menu, the reason as its second line.',
			),
			variant(
				'remove',
				'Remove',
				'Destructive Confirm with the effect and the way back.',
			),
		],
	},
	{
		description: 'Bring someone in.',
		group: 'Records',
		id: 'invite',
		name: 'Invite',
		variants: [
			variant(
				'sheet',
				'Sheet',
				'E-mail and role in a Sheet, one primary in the bar.',
			),
			variant('share', 'Share link', 'The invite link through Share.'),
			variant('sent', 'Sent', 'Toast, the new invite on top and the count +1.'),
			variant(
				'already-invited',
				'Already invited',
				'The error under the e-mail field.',
			),
			variant(
				'failed',
				'Failed',
				'The failure inside the Sheet, the text kept.',
			),
		],
	},
	{
		description: 'The organisation itself.',
		group: 'Account',
		id: 'settings',
		name: 'Settings',
		variants: [
			variant(
				'index',
				'Index',
				'Store, plan, members; a locked option says why.',
			),
			variant(
				'brand',
				'Brand',
				'Logo with its limits, colour through ColorPicker; Save waits for a change.',
			),
		],
	},
]

/**
 * The chat pattern, in the sample app: a conversation with the store about a listing (1:1) and the group of a
 * meeting (1:N), all local, with timers standing in for the other side and the realtime connection.
 */
const chat: CaptureScreen[] = [
	{
		description: 'Every conversation, the connection under the bar.',
		group: 'Inbox',
		id: 'conversations',
		name: 'Conversations',
		variants: [
			variant(
				'list',
				'List',
				'ConversationRow per conversation: avatar or AvatarGroup, last message, time, unread count.',
			),
			variant(
				'reconnecting',
				'Reconnecting',
				'ConnectionBanner while the realtime client reconnects; it leaves once connected.',
			),
		],
	},
	{
		description: 'One person, about a listing.',
		group: 'Conversations',
		id: 'direct',
		name: '1:1 about a listing',
		variants: [
			variant(
				'conversation',
				'Conversation',
				'Days, runs of one sender, read receipts and a failed message with its retry.',
			),
			variant(
				'typing',
				'Typing',
				'The other side typing under the last message.',
			),
			variant(
				'sending',
				'Sending',
				'An optimistic send: on screen at once, the clock until it is sent.',
			),
			variant(
				'sold',
				'Sold',
				'The listing sold: read-only, the reason in the composer.',
			),
		],
	},
	{
		description: 'The group of a meeting, staff marked.',
		group: 'Conversations',
		id: 'group',
		name: '1:N group',
		variants: [
			variant(
				'conversation',
				'Conversation',
				'Sender and badge ("Ana Lima · Vitrine") on the first of each run.',
			),
			variant('typing', 'Typing', 'Two people typing at once.'),
			variant(
				'new-messages',
				'New messages',
				'Scrolled up while messages arrive: the pill, the place kept.',
			),
			variant(
				'loading-older',
				'Loading older',
				'Older messages loading at the top, the place kept.',
			),
			variant(
				'reconnecting',
				'Reconnecting',
				'The banner under the bar while the connection comes back.',
			),
			variant(
				'closed',
				'Closed',
				'48 h after the meeting: read-only, the reason in the composer.',
			),
		],
	},
]

export const nativeAudiences: NativeAudience[] = [
	{
		screens: onboarding,
		slug: 'onboarding',
		summary:
			'Presents the app and hands sign-in to the web auth over OAuth. No password field on the phone.',
		tagline: 'Entering the app',
		title: 'Onboarding',
	},
	{
		screens: customer,
		slug: 'customer',
		summary:
			'The person using the product on their phone. Lists, media and one task per screen.',
		tagline: 'Using the product',
		title: 'Customer Facing',
	},
	{
		screens: b2b,
		slug: 'b2b',
		summary:
			'Someone running an organisation from the phone. Fewer columns than the web, same decisions.',
		tagline: 'Administering an account',
		title: 'B2B Facing',
	},
	{
		screens: chat,
		slug: 'chat',
		summary:
			'The chat pattern: a 1:1 conversation about a listing and the group of a meeting, optimistic sends, typing, the connection and read-only.',
		tagline: 'Pattern',
		title: 'Chat',
	},
]

export function findNativeAudience(slug: string): NativeAudience | undefined {
	return nativeAudiences.find((audience) => audience.slug === slug)
}

export function variantCount(audience: NativeAudience): number {
	return audience.screens.reduce(
		(total, screen) => total + screen.variants.length,
		0,
	)
}
