import {
	BellOffIcon,
	CheckCheckIcon,
	CheckIcon,
	Trash2Icon,
} from '@turystack/react-icons'
import {
	ActionMenu,
	Button,
	Card,
	Confirm,
	EmptyState,
	Flex,
	FormatProvider,
	Grid,
	NotificationCenter,
	type NotificationCenterTriggerSize,
	type NotificationCenterTriggerVariant,
	type NotificationCenterViewAll,
	NotificationFilter,
	type NotificationFilterStatus,
	type NotificationItem,
	NotificationList,
	Page,
	Typography,
	toast,
} from '@turystack/react-ui'
import { type ReactNode, useEffect, useRef, useState } from 'react'

/**
 * The notification plumbing the Backoffice, B2B and Customer audiences share:
 * one piece of local state (what is read, muted, deleted, loaded), the bell every
 * shell puts in its header, and the inbox page. Each audience brings its own
 * notifications, kinds and shell; everything painted is react-ui's
 * NotificationCenter, NotificationFilter and NotificationList.
 */

/**
 * One notification as these screens keep it: react-ui's `NotificationItem`
 * plus its category (`kind`, the filter's chip) and its topic (what the row's
 * "Mute" silences — "Payout paid", not every payout), with a plain-text title
 * and description so the search can match them.
 */
export type InboxEntry = NotificationItem & {
	description?: string
	kind: string
	title: string
	topic: string
}

export type InboxCategory = {
	label: string // plural, as the filter chip reads it: "Payouts"
	value: string // the entry kind it collects
}

/**
 * The category whose notifications cannot be muted — a new sign-in has to
 * reach the person — so its rows keep "Mute", inert, with the reason.
 */
const UNMUTABLE_KIND = 'security'

const UNMUTABLE_REASON =
	'Security notifications always reach you, so they cannot be muted.'

/**
 * The inbox's counts read (CTL-13): `GET /notifications/counts?by=read_state`.
 * `by` holds both values, zero included, and `total` is the All tab. The
 * bell, the card and the filter read these numbers — never the rows loaded,
 * which are only the first page.
 */
export type InboxCounts = {
	by: {
		read: number
		unread: number
	}
	field: 'read_state'
	total: number
}

/** What a server holding exactly `entries` would answer to the counts read. */
export function countsOf(entries: InboxEntry[]): InboxCounts {
	const unread = entries.filter((entry) => !entry.read).length

	return {
		by: {
			read: entries.length - unread,
			unread,
		},
		field: 'read_state',
		total: entries.length,
	}
}

const numberFormat = new Intl.NumberFormat('en')

/** "3 unread" — the count in the locale's digits; zero is its own sentence. */
function unreadLabel(value: number): string {
	return value === 0 ? 'Nothing unread' : `${numberFormat.format(value)} unread`
}

/** A moment `days` back at `hours:minutes` — so "Today" is always today. */
export function daysAgo(days: number, hours: number, minutes = 0): Date {
	const at = new Date()
	at.setDate(at.getDate() - days)
	at.setHours(hours, minutes, 0, 0)
	return at
}

/** A moment `minutes` before the screen was opened. */
export function minutesAgo(minutes: number): Date {
	return new Date(Date.now() - minutes * 60_000)
}

/**
 * Every notification component here reads times in English words and a 24-hour
 * clock ("5 minutes ago", "Yesterday, 14:30", "22 Sept, 09:00"), the same
 * locale as the copy around them and as every shell that mounts the inbox.
 */
const NOTIFICATION_FORMAT = {
	locale: 'en-GB',
} as const

const LOAD_MORE_DELAY_MILLISECONDS = 800

export type NotificationInboxState = {
	categories: InboxCategory[]
	/** The counts read, kept in step with each write the way a refetch would. */
	counts: InboxCounts
	hasMore: boolean
	items: InboxEntry[]
	loadingMore: boolean
	loadMore: () => void
	markAllRead: () => void
	markRead: (id: string, read?: boolean) => void
	mute: (topic: string) => void
	remove: (id: string) => void
}

/**
 * The inbox as a server would hold it, faked in memory: `initial` is the first
 * page, `older` the pages the infinite list fetches — `pageSize` at a time,
 * after a short wait — as the reader scrolls towards the end.
 *
 * `counts` is the counts read's answer. Without it, the fake server answers
 * for every notification it holds — `initial` and `older` together, loaded
 * or not — which is what the read would count. Each write then moves the
 * numbers as the refetch after it would.
 */
export function useNotificationInbox({
	categories = [],
	counts: countsRead,
	initial,
	older = [],
	pageSize = 3,
}: {
	categories?: InboxCategory[]
	counts?: InboxCounts
	initial: InboxEntry[]
	older?: InboxEntry[]
	pageSize?: number
}): NotificationInboxState {
	const [loaded, setLoaded] = useState(initial)
	const [pending, setPending] = useState(older)
	const [loadingMore, setLoadingMore] = useState(false)
	const [muted, setMuted] = useState<string[]>([])
	const [counts, setCounts] = useState<InboxCounts>(
		() =>
			countsRead ??
			countsOf([
				...initial,
				...older,
			]),
	)
	const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

	useEffect(() => () => clearTimeout(timer.current), [])

	// A muted topic leaves the inbox, the rows already in it included.
	const items = loaded.filter((entry) => !muted.includes(entry.topic))

	/** Takes `entries` out of the counts, as deleting or muting them would. */
	const subtract = (entries: InboxEntry[]) => {
		const gone = countsOf(entries)
		setCounts((current) => ({
			...current,
			by: {
				read: Math.max(0, current.by.read - gone.by.read),
				unread: Math.max(0, current.by.unread - gone.by.unread),
			},
			total: Math.max(0, current.total - gone.total),
		}))
	}

	return {
		categories,
		counts,
		hasMore: pending.length > 0,
		items,
		loadingMore,
		loadMore: () => {
			if (loadingMore || pending.length === 0) {
				return
			}
			setLoadingMore(true)
			timer.current = setTimeout(() => {
				setLoaded((current) => [
					...current,
					...pending.slice(0, pageSize),
				])
				setPending((current) => current.slice(pageSize))
				setLoadingMore(false)
			}, LOAD_MORE_DELAY_MILLISECONDS)
		},
		markAllRead: () => {
			const markRead = (current: InboxEntry[]) =>
				current.map((entry) => ({
					...entry,
					read: true,
				}))
			setLoaded(markRead)
			setPending(markRead)
			setCounts((current) => ({
				...current,
				by: {
					read: current.total,
					unread: 0,
				},
			}))
		},
		markRead: (id, read = true) => {
			const entry = loaded.find((candidate) => candidate.id === id)
			if (!entry || Boolean(entry.read) === read) {
				return
			}
			setLoaded((current) =>
				current.map((candidate) =>
					candidate.id === id
						? {
								...candidate,
								read,
							}
						: candidate,
				),
			)
			const step = read ? 1 : -1
			setCounts((current) => ({
				...current,
				by: {
					read: Math.max(0, current.by.read + step),
					unread: Math.max(0, current.by.unread - step),
				},
			}))
		},
		mute: (topic) => {
			subtract(
				[
					...loaded,
					...pending,
				].filter((entry) => entry.topic === topic && !muted.includes(topic)),
			)
			setMuted((current) => [
				...current,
				topic,
			])
			toast.success('Notifications like this muted', {
				description:
					'The ones already here leave too. Others of this kind still arrive.',
			})
		},
		remove: (id) => {
			subtract(loaded.filter((entry) => entry.id === id))
			setLoaded((current) => current.filter((entry) => entry.id !== id))
			toast.success('Notification deleted')
		},
	}
}

/**
 * A row's own "…" menu: read or unread, mute its topic, delete it. Every item
 * stays; "Mute" is inert with its reason on a security notification, and
 * Delete — last, after a divider — asks first.
 */
function EntryActions({
	entry,
	inbox,
}: {
	entry: NotificationItem
	inbox: NotificationInboxState
}) {
	const [deleting, setDeleting] = useState(false)
	const listed = inbox.items.find((item) => item.id === entry.id)
	const title = String(entry.title)

	return (
		<>
			<ActionMenu
				actions={[
					{
						id: 'read',
						label: entry.read ? 'Mark as unread' : 'Mark as read',
						leftSection: <CheckIcon size={16} />,
						onSelect: () => inbox.markRead(entry.id, !entry.read),
					},
					{
						disabledReason:
							listed?.kind === UNMUTABLE_KIND ? UNMUTABLE_REASON : undefined,
						id: 'mute',
						label: 'Mute notifications like this',
						leftSection: <BellOffIcon size={16} />,
						onSelect: () => {
							if (listed) {
								inbox.mute(listed.topic)
							}
						},
					},
					{
						divided: true,
						id: 'delete',
						label: 'Delete',
						leftSection: <Trash2Icon size={16} />,
						onSelect: () => setDeleting(true),
						variant: 'destructive',
					},
				]}
				ariaLabel={`Options for “${title}”`}
			/>
			<Confirm
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Delete notification"
				description="It leaves your inbox for good. Others like it still arrive."
				onClose={() => setDeleting(false)}
				onConfirm={() => inbox.remove(entry.id)}
				open={deleting}
				title={`Delete “${title}”?`}
			/>
		</>
	)
}

/** Opens the bell's popover on mount, or — for `sheet` — its whole-inbox sheet. */
export type InboxBellOpen = 'popover' | 'sheet'

/**
 * The header bell of a shell: react-ui's NotificationCenter over the inbox
 * state. Clicking a notification marks it read (the app's decision, not the
 * component's); the sheet's rows carry the same "…" menu as the inbox page.
 */
export function InboxBell({
	emptySection,
	inbox,
	openOnMount,
	triggerSize,
	triggerVariant,
	viewAll = {
		href: '#notifications',
	},
}: {
	emptySection?: ReactNode
	inbox: NotificationInboxState
	openOnMount?: InboxBellOpen
	triggerSize?: NotificationCenterTriggerSize
	triggerVariant?: NotificationCenterTriggerVariant
	viewAll?: NotificationCenterViewAll
}) {
	const [open, setOpen] = useState(false)
	const [sheetOpen, setSheetOpen] = useState(false)

	// Open after the click that mounted the screen, or that click closes it.
	useEffect(() => {
		if (!openOnMount) {
			return
		}
		const timer = setTimeout(
			() =>
				openOnMount === 'sheet' && viewAll === 'sheet'
					? setSheetOpen(true)
					: setOpen(true),
			300,
		)
		return () => clearTimeout(timer)
	}, [
		openOnMount,
		viewAll,
	])

	return (
		<FormatProvider format={NOTIFICATION_FORMAT}>
			<NotificationCenter
				counts={{
					all: inbox.counts.total,
					unread: inbox.counts.by.unread,
				}}
				emptySection={emptySection}
				endReachedSection={<EndOfInbox />}
				hasMore={inbox.hasMore}
				itemActions={(entry) => (
					<EntryActions
						entry={entry}
						inbox={inbox}
					/>
				)}
				items={inbox.items}
				loadingMore={inbox.loadingMore}
				onItemClick={(entry) => inbox.markRead(entry.id)}
				onLoadMore={inbox.loadMore}
				onMarkAllRead={inbox.markAllRead}
				onOpenChange={setOpen}
				onSheetOpenChange={setSheetOpen}
				open={open}
				sheetOpen={sheetOpen}
				triggerSize={triggerSize}
				triggerVariant={triggerVariant}
				viewAll={viewAll}
			/>
		</FormatProvider>
	)
}

/** Under the last page, in the bell's sheet and on the inbox page alike. */
function EndOfInbox() {
	return (
		<Typography
			align="center"
			size="xs"
			variant="muted"
		>
			That is everything.
		</Typography>
	)
}

function matches(entry: InboxEntry, query: string): boolean {
	const needle = query.trim().toLowerCase()
	const inTitle = entry.title.toLowerCase().includes(needle)
	const inDescription = (entry.description ?? '').toLowerCase().includes(needle)
	return needle === '' || inTitle || inDescription
}

/**
 * The notifications page: the page header with "Mark all as read", and a card
 * holding the filter (status with counts, a search that filters as you type,
 * the kinds as a category chip) over the list grouped by day, with each row's
 * "…" menu and older pages loading as the end nears. `aside` puts a second
 * column beside it — delivery settings, say.
 *
 * The numbers come from the inbox's counts read. With a search or a kind
 * applied, the read would be asked again with that filter; until it answers
 * the options carry no number — the loaded rows are never counted instead.
 * "Mark all as read" stays when nothing is unread, inert, saying so.
 */
export function NotificationInbox({
	actions,
	aside,
	description,
	inbox,
	searchPlaceholder,
}: {
	actions?: ReactNode // buttons before "Mark all as read"
	aside?: ReactNode // a column beside the inbox from md up
	description?: ReactNode // the line under the page title
	inbox: NotificationInboxState
	searchPlaceholder?: string
}) {
	const [status, setStatus] = useState<NotificationFilterStatus>('all')
	const [query, setQuery] = useState('')
	const [category, setCategory] = useState<string>()

	const scoped = inbox.items.filter((entry) => {
		const matched = matches(entry, query)
		return matched && (!category || entry.kind === category)
	})
	const unread = scoped.filter((entry) => !entry.read)
	const shown = status === 'unread' ? unread : scoped
	const searching = query.trim() !== ''
	const filtered = searching || !!category
	const nothingUnread = inbox.counts.by.unread === 0
	const clearLabel = searching
		? category
			? 'Clear search and kind'
			: 'Clear search'
		: 'Show every kind'

	const inboxCard = (
		<Card size="sm">
			<Card.Header bordered>
				<Card.Title headingLevel={2}>Inbox</Card.Title>
				<Card.Description>
					{unreadLabel(inbox.counts.by.unread)}
				</Card.Description>
			</Card.Header>
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					<NotificationFilter
						categories={
							inbox.categories.length > 0 ? inbox.categories : undefined
						}
						category={category}
						counts={
							filtered
								? undefined
								: {
										all: inbox.counts.total,
										unread: inbox.counts.by.unread,
									}
						}
						onCategoryChange={setCategory}
						onStatusChange={setStatus}
						search={{
							onChange: setQuery,
							placeholder: searchPlaceholder,
							value: query,
						}}
						status={status}
					/>
					<NotificationList
						emptySection={
							filtered ? (
								<EmptyState
									action={
										<Button
											onClick={() => {
												setQuery('')
												setCategory(undefined)
											}}
											size="sm"
											variant="outline"
										>
											{clearLabel}
										</Button>
									}
									description="Try other words, or another kind of notification."
									size="sm"
									title="No notifications match"
								/>
							) : undefined
						}
						endReachedSection={<EndOfInbox />}
						groupBy="day"
						hasMore={inbox.hasMore}
						headingLevel={3}
						itemActions={(entry) => (
							<EntryActions
								entry={entry}
								inbox={inbox}
							/>
						)}
						items={shown}
						loadingMore={inbox.loadingMore}
						onItemClick={(entry) => inbox.markRead(entry.id)}
						onLoadMore={inbox.loadMore}
					/>
				</Flex>
			</Card.Content>
		</Card>
	)

	return (
		<FormatProvider format={NOTIFICATION_FORMAT}>
			<Page width="detail">
				<Page.Header
					action={
						<Flex
							align="center"
							gap="sm"
							wrap="wrap"
						>
							{actions}
							<Button
								disabledReason={nothingUnread ? 'Nothing unread' : undefined}
								leftSection={<CheckCheckIcon size={16} />}
								onClick={inbox.markAllRead}
								size="sm"
								variant="outline"
							>
								Mark all as read
							</Button>
						</Flex>
					}
					description={description}
					title="Notifications"
				/>
				<Page.Content>
					{aside ? (
						<Grid
							align="start"
							columns={{
								base: 1,
								lg: 3,
							}}
							gap="lg"
						>
							<Grid.Item
								span={{
									base: 1,
									lg: 2,
								}}
							>
								{inboxCard}
							</Grid.Item>
							{aside}
						</Grid>
					) : (
						inboxCard
					)}
				</Page.Content>
			</Page>
		</FormatProvider>
	)
}
