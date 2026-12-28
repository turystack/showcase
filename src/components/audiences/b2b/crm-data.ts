/**
 * The records every B2B screen reads.
 *
 * One small, consistent CRM: the same deals appear in the list, the board, the
 * record page and the search results, so moving between layouts reads as
 * moving around one product rather than between unrelated mock-ups. Amounts
 * are integer cents, the unit MoneyText expects.
 *
 * Each record carries the shapes the contract would hand the screen: a `can`
 * verdict per verb (ENT-9) that decides every action — enabled, or inert with
 * its reason, never hidden — and, beside the lists, the counts read
 * (`{ field, total, by }`, CTL-13) the tabs, KPIs and badges read their
 * numbers from. Nothing on a screen is counted from the rows it loaded.
 */

import { daysAgo, minutesAgo } from '@/components/audiences/notification-inbox'

/* ─── Contract shapes ───────────────────────────────────────────────────── */

/** One verb's verdict on one record: allowed, or refused with the reason. */
export type Verdict =
	| {
			allowed: true
	  }
	| {
			allowed: false
			reason: string
	  }

export const ALLOWED: Verdict = {
	allowed: true,
}

export const refused = (reason: string): Verdict => ({
	allowed: false,
	reason,
})

/** The reason an action is inert, or nothing when the verdict allows it. */
export function reasonOf(verdict: Verdict): string | undefined {
	return verdict.allowed ? undefined : verdict.reason
}

/**
 * The counts read of a list (CTL-13): `by` holds every value of the sliced
 * field, zero included, and `total` is the list without a filter on it.
 */
export type CountsRead<Value extends string> = {
	by: Record<Value, number>
	field: string
	total: number
}

/** The day this CRM is pinned to, so "overdue" reads the same every time. */
export const TODAY = new Date(2026, 8, 25)

/* ─── People ────────────────────────────────────────────────────────────── */

export type Person = {
	email: string
	initials: string
	name: string
	title: string
}

export const ME: Person = {
	email: 'melissa.campos@acme.example',
	initials: 'MC',
	name: 'Melissa Campos',
	title: 'Account executive',
}

/** "Alice Ramos" → "AR": the avatar of a person with no photo. */
export function initialsOf(name: string): string {
	const words = name.trim().split(/\s+/)

	return `${words[0]?.[0] ?? ''}${words.length > 1 ? (words[words.length - 1]?.[0] ?? '') : ''}`.toUpperCase()
}

/* ─── Deals ─────────────────────────────────────────────────────────────── */

/** The stage, as the contract spells it: a closed set, snake_case. */
export type DealStage =
	| 'prospecting'
	| 'qualification'
	| 'proposal'
	| 'negotiation'
	| 'closed_won'

export const STAGES: {
	id: DealStage
	label: string
}[] = [
	{
		id: 'prospecting',
		label: 'Prospecting',
	},
	{
		id: 'qualification',
		label: 'Qualification',
	},
	{
		id: 'proposal',
		label: 'Proposal',
	},
	{
		id: 'negotiation',
		label: 'Negotiation',
	},
	{
		id: 'closed_won',
		label: 'Closed won',
	},
]

export function stageLabel(stage: DealStage): string {
	return STAGES.find((item) => item.id === stage)?.label ?? stage
}

export function stageIndex(stage: DealStage): number {
	return STAGES.findIndex((item) => item.id === stage)
}

/** The verbs a deal publishes a verdict for. */
export type DealCan = {
	delete: Verdict
	edit: Verdict
	move: Verdict
	reassign: Verdict
}

export type Deal = {
	account: string
	amount: number // integer cents
	can: DealCan
	closeDate: Date
	contact: string
	id: string // the business identifier: shown in mono, with a copy button
	name: string
	owner: string
	probability: number
	stage: DealStage
}

type DealRow = Omit<Deal, 'can'>

const WON_LOCK = 'A won deal is locked for the forecast. Reopen it first.'

/** What the backend would answer for each deal: catalogue sentences. */
function dealCan(row: DealRow): DealCan {
	if (row.stage === 'closed_won') {
		return {
			delete: refused(
				'A won deal stays in the forecast. Reopen it before deleting it.',
			),
			edit: refused(WON_LOCK),
			move: refused(WON_LOCK),
			reassign: refused(WON_LOCK),
		}
	}

	return {
		delete:
			row.id === 'D-1039'
				? refused(
						'An accepted quote is linked. Withdraw the quote before deleting the deal.',
					)
				: ALLOWED,
		edit: ALLOWED,
		move:
			row.id === 'D-1049'
				? refused(
						'Add the decision maker before moving this deal past Qualification.',
					)
				: ALLOWED,
		reassign:
			row.owner === 'Alice Ramos'
				? refused(
						'Alice Ramos’s deals belong to the Enterprise workspace. Switch to it to reassign them.',
					)
				: ALLOWED,
	}
}

const DEAL_ROWS: DealRow[] = [
	{
		account: 'Northwind Logistics',
		amount: 18_400_000,
		closeDate: new Date(2026, 9, 30),
		contact: 'Rafael Menezes',
		id: 'D-1042',
		name: 'Northwind — 120 seats, annual',
		owner: 'Melissa Campos',
		probability: 60,
		stage: 'proposal',
	},
	{
		account: 'Globex Tours',
		amount: 7_250_000,
		closeDate: new Date(2026, 9, 14),
		contact: 'Helena Prado',
		id: 'D-1039',
		name: 'Globex — fleet expansion',
		owner: 'Melissa Campos',
		probability: 80,
		stage: 'negotiation',
	},
	{
		account: 'Initech Brasil',
		amount: 3_900_000,
		closeDate: new Date(2026, 10, 20),
		contact: 'Otávio Ramos',
		id: 'D-1051',
		name: 'Initech — onboarding package',
		owner: 'Diego Almeida',
		probability: 20,
		stage: 'qualification',
	},
	{
		account: 'Umbrella Saúde',
		amount: 26_000_000,
		closeDate: new Date(2026, 11, 5),
		contact: 'Camila Duarte',
		id: 'D-1055',
		name: 'Umbrella — enterprise rollout',
		owner: 'Melissa Campos',
		probability: 10,
		stage: 'prospecting',
	},
	{
		account: 'Wayne Varejo',
		amount: 5_600_000,
		closeDate: new Date(2026, 8, 18),
		contact: 'Juliana Freitas',
		id: 'D-1047',
		name: 'Wayne — 40 new stores',
		owner: 'Diego Almeida',
		probability: 60,
		stage: 'proposal',
	},
	{
		account: 'Hooli Pagamentos',
		amount: 9_800_000,
		closeDate: new Date(2026, 10, 3),
		contact: 'Lucas Barros',
		id: 'D-1049',
		name: 'Hooli — API tier upgrade',
		owner: 'Alice Ramos',
		probability: 20,
		stage: 'qualification',
	},
	{
		account: 'Solano Alimentos',
		amount: 2_400_000,
		closeDate: new Date(2026, 11, 12),
		contact: 'Patrícia Lopes',
		id: 'D-1057',
		name: 'Solano — pilot, 3 plants',
		owner: 'Melissa Campos',
		probability: 10,
		stage: 'prospecting',
	},
	{
		account: 'Vandelay Importação',
		amount: 14_200_000,
		closeDate: new Date(2026, 8, 22),
		contact: 'Fernando Souza',
		id: 'D-1036',
		name: 'Vandelay — multi-year deal',
		owner: 'Melissa Campos',
		probability: 80,
		stage: 'negotiation',
	},
	{
		account: 'Stark Engenharia',
		amount: 11_500_000,
		closeDate: new Date(2026, 8, 22),
		contact: 'Bruno Tavares',
		id: 'D-1028',
		name: 'Stark — renewal 2027',
		owner: 'Alice Ramos',
		probability: 100,
		stage: 'closed_won',
	},
	{
		account: 'Cyberdyne Sistemas',
		amount: 6_300_000,
		closeDate: new Date(2026, 8, 15),
		contact: 'Renata Gomes',
		id: 'D-1021',
		name: 'Cyberdyne — support add-on',
		owner: 'Diego Almeida',
		probability: 100,
		stage: 'closed_won',
	},
]

export const DEALS: Deal[] = DEAL_ROWS.map((row) => ({
	...row,
	can: dealCan(row),
}))

/** An open deal whose close date has passed: the exception the list shows. */
export function isOverdue(deal: Deal): boolean {
	return deal.stage !== 'closed_won' && deal.closeDate < TODAY
}

/** The deal the record page, the preview and the path are about. */
export const FOCUS_DEAL = DEALS[0] as Deal

/**
 * `GET /deals/counts?by=stage` under the list's other filters: every stage as
 * a key, zero included, and the unfiltered total for "All".
 */
export const DEAL_STAGE_COUNTS: CountsRead<DealStage> = {
	by: {
		closed_won: 29,
		negotiation: 24,
		proposal: 38,
		prospecting: 54,
		qualification: 41,
	},
	field: 'stage',
	total: 186,
}

/** The same read for a filter that matches nothing: every stage at a real 0. */
export const ZERO_STAGE_COUNTS: CountsRead<DealStage> = {
	by: {
		closed_won: 0,
		negotiation: 0,
		proposal: 0,
		prospecting: 0,
		qualification: 0,
	},
	field: 'stage',
	total: 0,
}

/** The deals list route's paging, as its query-dsl declaration publishes it. */
export const DEAL_PAGING = {
	defaultLimit: 25,
	limits: [
		25,
		50,
		100,
	],
}

/**
 * The pipeline summary the backend publishes (`GET /deals/summary?by=stage`):
 * the open amount per stage. The board's column sums and the dashboard's
 * chart read it — never a sum over the cards that happen to be loaded.
 */
export const PIPELINE_AMOUNT_BY_STAGE: Record<DealStage, number> = {
	closed_won: 41_600_000,
	negotiation: 61_350_000,
	proposal: 82_700_000,
	prospecting: 98_400_000,
	qualification: 47_100_000,
}

/**
 * The record read of one deal publishes how many records each of its
 * collections holds, so the tabs and card titles never count rows they loaded.
 */
export const DEAL_COLLECTION_COUNTS = {
	activities: 6,
	contacts: 3,
	files: 2,
	quotes: 0,
}

/* ─── Activity ──────────────────────────────────────────────────────────── */

export type ActivityKind =
	| 'call'
	| 'email'
	| 'meeting'
	| 'note'
	| 'task'
	| 'stage'

export const ACTIVITY_KIND_LABEL: Record<ActivityKind, string> = {
	call: 'Call',
	email: 'Email',
	meeting: 'Meeting',
	note: 'Note',
	stage: 'Stage change',
	task: 'Task',
}

export type Activity = {
	at: Date
	by: string
	detail: string
	id: string
	kind: ActivityKind
	record: string
	title: string
}

export const ACTIVITIES: Activity[] = [
	{
		at: new Date(2026, 8, 25, 16, 40),
		by: 'Melissa Campos',
		detail: 'Sent the revised proposal with the 12-month ramp.',
		id: 'a1',
		kind: 'email',
		record: 'Northwind — 120 seats, annual',
		title: 'Email: revised proposal v3',
	},
	{
		at: new Date(2026, 8, 25, 11, 15),
		by: 'Melissa Campos',
		detail: 'Rafael wants procurement on the next call.',
		id: 'a2',
		kind: 'call',
		record: 'Northwind — 120 seats, annual',
		title: 'Call with Rafael Menezes, 24 min',
	},
	{
		at: new Date(2026, 8, 24, 15, 0),
		by: 'Diego Almeida',
		detail: 'Qualification → Proposal',
		id: 'a3',
		kind: 'stage',
		record: 'Wayne — 40 new stores',
		title: 'Stage changed to Proposal',
	},
	{
		at: new Date(2026, 8, 24, 10, 30),
		by: 'Melissa Campos',
		detail: 'Demo for the operations team, 6 attendees.',
		id: 'a4',
		kind: 'meeting',
		record: 'Globex — fleet expansion',
		title: 'Meeting: product demo',
	},
	{
		at: new Date(2026, 8, 22, 17, 20),
		by: 'Alice Ramos',
		detail: 'Signed order form received.',
		id: 'a5',
		kind: 'stage',
		record: 'Stark — renewal 2027',
		title: 'Deal won',
	},
	{
		at: new Date(2026, 8, 22, 9, 5),
		by: 'Melissa Campos',
		detail: 'Legal asked for the DPA before redlines.',
		id: 'a6',
		kind: 'note',
		record: 'Vandelay — multi-year deal',
		title: 'Note added',
	},
	{
		at: new Date(2026, 7, 29, 14, 0),
		by: 'Melissa Campos',
		detail: 'Discovery call, budget confirmed for Q4.',
		id: 'a7',
		kind: 'call',
		record: 'Northwind — 120 seats, annual',
		title: 'Call with Rafael Menezes, 41 min',
	},
	{
		at: new Date(2026, 7, 27, 10, 0),
		by: 'Diego Almeida',
		detail: 'Completed',
		id: 'a8',
		kind: 'task',
		record: 'Hooli — API tier upgrade',
		title: 'Task: send security questionnaire',
	},
]

/** The activity log's paging: a cursor feed, so it promises no total. */
export const ACTIVITY_PAGING = {
	defaultLimit: 25,
	limits: [
		25,
		50,
		100,
	],
}

/** The history of the focus deal, for its record page and its timeline. */
export const DEAL_HISTORY: Activity[] = [
	{
		at: new Date(2026, 8, 25, 16, 40),
		by: 'Melissa Campos',
		detail:
			'Sent the revised proposal with the 12-month ramp and the volume discount.',
		id: 'h1',
		kind: 'email',
		record: FOCUS_DEAL.name,
		title: 'Email: revised proposal v3',
	},
	{
		at: new Date(2026, 8, 25, 11, 15),
		by: 'Melissa Campos',
		detail:
			'Rafael wants procurement on the next call. Budget holder is the CFO.',
		id: 'h2',
		kind: 'call',
		record: FOCUS_DEAL.name,
		title: 'Call with Rafael Menezes, 24 min',
	},
	{
		at: new Date(2026, 8, 18, 15, 0),
		by: 'Melissa Campos',
		detail: 'Qualification → Proposal',
		id: 'h3',
		kind: 'stage',
		record: FOCUS_DEAL.name,
		title: 'Stage changed to Proposal',
	},
	{
		at: new Date(2026, 8, 17, 10, 0),
		by: 'Melissa Campos',
		detail: 'Demo for 6 people from operations and IT.',
		id: 'h4',
		kind: 'meeting',
		record: FOCUS_DEAL.name,
		title: 'Meeting: product demo',
	},
	{
		at: new Date(2026, 7, 29, 14, 0),
		by: 'Melissa Campos',
		detail: 'Discovery call, budget confirmed for Q4.',
		id: 'h5',
		kind: 'call',
		record: FOCUS_DEAL.name,
		title: 'Call with Rafael Menezes, 41 min',
	},
	{
		at: new Date(2026, 7, 27, 9, 30),
		by: 'Diego Almeida',
		detail: 'Came in through the logistics webinar; 120 drivers today.',
		id: 'h6',
		kind: 'note',
		record: FOCUS_DEAL.name,
		title: 'Note added',
	},
]

/* ─── Tasks ─────────────────────────────────────────────────────────────── */

export type TaskCan = {
	complete: Verdict
}

export type Task = {
	assignee: string
	can: TaskCan
	due: Date
	id: string
	record: string
	title: string
}

type TaskRow = Omit<Task, 'can'>

const TASK_ROWS: TaskRow[] = [
	{
		assignee: 'Melissa Campos',
		due: new Date(2026, 8, 24),
		id: 't1',
		record: 'Globex — fleet expansion',
		title: 'Send pricing for 30 extra vehicles',
	},
	{
		assignee: 'Melissa Campos',
		due: new Date(2026, 8, 25),
		id: 't2',
		record: 'Northwind — 120 seats, annual',
		title: 'Book a call with procurement',
	},
	{
		assignee: 'Diego Almeida',
		due: new Date(2026, 8, 26),
		id: 't3',
		record: 'Vandelay — multi-year deal',
		title: 'Share the signed DPA with legal',
	},
	{
		assignee: 'Melissa Campos',
		due: new Date(2026, 8, 29),
		id: 't4',
		record: 'Umbrella — enterprise rollout',
		title: 'Intro email to Camila Duarte',
	},
	{
		assignee: 'Melissa Campos',
		due: new Date(2026, 9, 1),
		id: 't5',
		record: 'Northwind — 120 seats, annual',
		title: 'Send the security questionnaire',
	},
]

export const TASKS: Task[] = TASK_ROWS.map((row) => ({
	...row,
	can: {
		complete:
			row.assignee === ME.name
				? ALLOWED
				: refused(
						`Assigned to ${row.assignee}. Only the assignee can complete it.`,
					),
	},
}))

/** A task past its due day: the exception a task list shows in red. */
export function isTaskOverdue(task: Task): boolean {
	return task.due < TODAY
}

/**
 * `GET /tasks/counts?by=due` for the reader's open tasks: overdue, due today
 * and later — the numbers the home page, the rail and the attention strip
 * read.
 */
export const MY_TASK_COUNTS: CountsRead<'overdue' | 'today' | 'later'> = {
	by: {
		later: 2,
		overdue: 1,
		today: 1,
	},
	field: 'due',
	total: 4,
}

/* ─── Notifications ─────────────────────────────────────────────────────── */

/**
 * What the CRM tells a seller: replies, mentions, overdue tasks, won deals,
 * imports and invitations. Each notice comes from a person, shown as their
 * initials; `kind` feeds the inbox's category filter, `topic` its "Mute".
 */
export type NoticeKind =
	| 'email'
	| 'mention'
	| 'task'
	| 'deal'
	| 'import'
	| 'meeting'

export type Notice = {
	at: Date
	body: string
	id: string
	initials: string
	kind: NoticeKind
	title: string
	/** What the notice's "Mute" silences: one topic, not the whole kind. */
	topic: string
	unread: boolean
}

export const NOTICE_CATEGORIES: {
	label: string
	value: NoticeKind
}[] = [
	{
		label: 'Mentions',
		value: 'mention',
	},
	{
		label: 'Email replies',
		value: 'email',
	},
	{
		label: 'Tasks',
		value: 'task',
	},
	{
		label: 'Deals',
		value: 'deal',
	},
	{
		label: 'Imports',
		value: 'import',
	},
	{
		label: 'Meetings',
		value: 'meeting',
	},
]

export const NOTICES: Notice[] = [
	{
		at: minutesAgo(8),
		body: 'Globex — fleet expansion',
		id: 'n1',
		initials: 'HP',
		kind: 'email',
		title: 'Helena Prado replied to your email',
		topic: 'email_replied',
		unread: true,
	},
	{
		at: minutesAgo(64),
		body: 'Northwind — 120 seats, annual',
		id: 'n2',
		initials: 'DA',
		kind: 'mention',
		title: 'Diego Almeida mentioned you in a note',
		topic: 'mentioned',
		unread: true,
	},
	{
		at: minutesAgo(185),
		body: 'Send pricing for 30 extra vehicles',
		id: 'n3',
		initials: 'AC',
		kind: 'task',
		title: 'A task assigned to you is overdue',
		topic: 'task_overdue',
		unread: true,
	},
	{
		at: daysAgo(1, 16, 20),
		body: 'Stark — renewal 2027',
		id: 'n4',
		initials: 'AR',
		kind: 'deal',
		title: 'Alice Ramos won a deal',
		topic: 'deal_won',
		unread: false,
	},
	{
		at: daysAgo(1, 11, 5),
		body: '48 records imported, 2 skipped',
		id: 'n5',
		initials: 'AC',
		kind: 'import',
		title: 'Your contacts import finished',
		topic: 'import_finished',
		unread: false,
	},
	{
		at: daysAgo(4, 9, 30),
		body: 'Pipeline review, Thursday at 10:00',
		id: 'n6',
		initials: 'AR',
		kind: 'meeting',
		title: 'Alice Ramos invited you to a meeting',
		topic: 'meeting_invited',
		unread: false,
	},
]

/** The older pages the inbox's infinite list fetches near its end. */
export const OLDER_NOTICES: Notice[] = [
	{
		at: daysAgo(6, 15, 45),
		body: 'Initech — onboarding package, moved to Negotiation',
		id: 'n7',
		initials: 'MC',
		kind: 'deal',
		title: 'Melissa Campos moved a deal forward',
		topic: 'deal_stage_changed',
		unread: false,
	},
	{
		at: daysAgo(7, 10, 10),
		body: 'Umbrella — onboarding questions',
		id: 'n8',
		initials: 'RM',
		kind: 'email',
		title: 'Rafael Menezes replied to your email',
		topic: 'email_replied',
		unread: false,
	},
	{
		at: daysAgo(8, 17, 0),
		body: 'Call Solano about the pilot results',
		id: 'n9',
		initials: 'DA',
		kind: 'task',
		title: 'Diego Almeida assigned you a task',
		topic: 'task_assigned',
		unread: false,
	},
	{
		at: daysAgo(11, 9, 15),
		body: 'Hooli — security review',
		id: 'n10',
		initials: 'HP',
		kind: 'mention',
		title: 'Helena Prado mentioned you in a note',
		topic: 'mentioned',
		unread: false,
	},
	{
		at: daysAgo(13, 14, 0),
		body: 'Quarterly business review, Monday at 14:00',
		id: 'n11',
		initials: 'DA',
		kind: 'meeting',
		title: 'Diego Almeida invited you to a meeting',
		topic: 'meeting_invited',
		unread: false,
	},
	{
		at: daysAgo(15, 8, 40),
		body: '112 companies imported, none skipped',
		id: 'n12',
		initials: 'AC',
		kind: 'import',
		title: 'Your companies import finished',
		topic: 'import_finished',
		unread: false,
	},
]
