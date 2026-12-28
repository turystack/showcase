import { createFileRoute } from '@tanstack/react-router'
import { componentMessages } from '@turystack/react-i18n'
import {
	FormatProvider,
	Scheduler,
	type SchedulerMove,
	type SchedulerRange,
	type SchedulerResource,
	type SchedulerSlot,
	type SchedulerView,
	SegmentedControl,
	TuryMessagesProvider,
} from '@turystack/react-ui'
import { CalendarCheck } from 'lucide-react'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from `react-ui/src/components/scheduler/scheduler.types.ts` and
 * the destructuring defaults in `scheduler.tsx`.
 */
const schedulerProps = [
	{
		description: 'Names the scheduler as a region.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		description: 'Every slot to draw.',
		name: 'slots',
		required: true,
		type: 'SchedulerSlot[]',
	},
	{
		default: '"week"',
		description: 'A month, seven days, or a day split by resource.',
		name: 'view',
		type: '"day" | "week" | "month"',
	},
	{
		description: 'Controlled: any instant inside the range shown.',
		name: 'date',
		type: 'Date',
	},
	{
		default: 'now',
		description: 'Uncontrolled starting date.',
		name: 'defaultDate',
		type: 'Date',
	},
	{
		description: 'The toolbar moved to another day, week or month.',
		name: 'onDateChange',
		type: '(date: Date) => void',
	},
	{
		description: 'One column each in the day view.',
		name: 'resources',
		type: 'SchedulerResource[]',
	},
	{
		default: '{ from: 8, to: 20 }',
		description: 'The hours drawn in the day and week views.',
		name: 'hours',
		type: '{ from: number; to: number }',
	},
	{
		default: '0',
		description: 'First day of the week; 0 is Sunday.',
		name: 'weekStartsOn',
		type: '0 | 1 | 2 | 3 | 4 | 5 | 6',
	},
	{
		default: '3',
		description: 'Slots a month day shows before "+2 more".',
		name: 'maxSlotsPerDay',
		type: 'number',
	},
	{
		description: 'Makes every slot a button.',
		name: 'onSlotSelect',
		type: '(slotId: string) => void',
	},
	{
		description: 'Enables picking free time by drag or keyboard.',
		name: 'onRangeSelect',
		type: '(range: SchedulerRange) => void',
	},
	{
		description: 'Enables moving slots by drag or keyboard.',
		name: 'onSlotMove',
		type: '(move: SchedulerMove) => void',
	},
	{
		default: '30',
		description: 'Step, in minutes, for picking and moving.',
		name: 'snapMinutes',
		type: '15 | 30',
	},
	{
		default: 'none',
		description: 'Icon before the Today words of the toolbar.',
		name: 'todayIcon',
		type: 'React.ReactNode',
	},
	{
		description: 'Content at the end of the toolbar.',
		name: 'rightSection',
		type: 'React.ReactNode',
	},
]

/** `SchedulerSlot`, one entry in `slots`. */
const slotProps = [
	{
		description: 'Stable identity; what onSlotSelect reports.',
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'What it is, first in its accessible name.',
		name: 'title',
		required: true,
		type: 'string',
	},
	{
		description: 'When it starts.',
		name: 'startsAt',
		required: true,
		type: 'Date',
	},
	{
		description: 'When it ends.',
		name: 'endsAt',
		required: true,
		type: 'Date',
	},
	{
		default: 'false',
		description: 'Belongs to whole days; midnight to midnight is one.',
		name: 'allDay',
		type: 'boolean',
	},
	{
		default: 'true',
		description: 'False pins it when onSlotMove is on.',
		name: 'movable',
		type: 'boolean',
	},
	{
		description: 'Its resource; its column in the day view.',
		name: 'resourceId',
		type: 'string',
	},
	{
		description: 'Seats in total; shows "3 of 8".',
		name: 'capacity',
		type: 'number',
	},
	{
		default: '0',
		description: 'Seats taken. Full paints the slot muted.',
		name: 'booked',
		type: 'number',
	},
	{
		default: '"neutral"',
		description: 'How the slot is painted.',
		name: 'tone',
		type: '"neutral" | "accent" | "warning" | "muted"',
	},
]

/** `SchedulerResource`, one entry in `resources`. */
const resourceProps = [
	{
		description: 'What a slot’s resourceId names.',
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'The column heading in the day view.',
		name: 'label',
		required: true,
		type: 'string',
	},
]

/** `SchedulerMove`, what `onSlotMove` reports. */
const moveProps = [
	{
		description: 'The slot moved.',
		name: 'slotId',
		required: true,
		type: 'string',
	},
	{
		description: 'When it would start.',
		name: 'startsAt',
		required: true,
		type: 'Date',
	},
	{
		description: 'When it would end; the length is kept.',
		name: 'endsAt',
		required: true,
		type: 'Date',
	},
	{
		description: 'Its resource, or the one it was taken to.',
		name: 'resourceId',
		type: 'string',
	},
]

/** `SchedulerRange`, what `onRangeSelect` reports. */
const rangeProps = [
	{
		description: 'When the range starts.',
		name: 'startsAt',
		required: true,
		type: 'Date',
	},
	{
		description: 'When it ends; for days, the midnight after the last.',
		name: 'endsAt',
		required: true,
		type: 'Date',
	},
	{
		description: 'True when whole days were picked, in the month.',
		name: 'allDay',
		type: 'boolean',
	},
	{
		description: 'The column picked in, in the day view.',
		name: 'resourceId',
		type: 'string',
	},
]

const FORMAT = {
	locale: 'pt-BR',
}

/** A local wall time `dayOffset` days after `day`'s midnight. */
function at(day: Date, dayOffset: number, hour: number, minute = 0) {
	const date = new Date(day)

	date.setDate(date.getDate() + dayOffset)
	date.setHours(hour, minute, 0, 0)

	return date
}

function weekStart(date: Date) {
	return at(date, -date.getDay(), 0)
}

type Lesson = {
	booked: number
	capacity: number
	day: number
	hour: number
	minute?: number
	minutes: number
	title: string
	tone?: SchedulerSlot['tone']
}

const LESSONS: Lesson[] = [
	{
		booked: 6,
		capacity: 12,
		day: 1,
		hour: 8,
		minutes: 60,
		title: 'Yoga',
		tone: 'accent',
	},
	{
		booked: 8,
		capacity: 8,
		day: 1,
		hour: 18,
		minutes: 60,
		title: 'Pilates',
	},
	{
		booked: 3,
		capacity: 8,
		day: 2,
		hour: 14,
		minutes: 60,
		title: 'Aula de natação',
		tone: 'accent',
	},
	{
		booked: 10,
		capacity: 20,
		day: 2,
		hour: 14,
		minute: 30,
		minutes: 90,
		title: 'Funcional',
	},
	{
		booked: 2,
		capacity: 6,
		day: 3,
		hour: 9,
		minutes: 45,
		title: 'Avaliação física',
		tone: 'warning',
	},
	{
		booked: 12,
		capacity: 12,
		day: 4,
		hour: 8,
		minutes: 60,
		title: 'Yoga',
		tone: 'accent',
	},
	{
		booked: 5,
		capacity: 15,
		day: 4,
		hour: 19,
		minutes: 60,
		title: 'Spinning',
	},
	{
		booked: 4,
		capacity: 10,
		day: 5,
		hour: 11,
		minutes: 60,
		title: 'Alongamento',
		tone: 'muted',
	},
	{
		booked: 9,
		capacity: 16,
		day: 6,
		hour: 10,
		minutes: 120,
		title: 'Trilha guiada',
		tone: 'warning',
	},
]

function lessonSlots(anchor: Date): SchedulerSlot[] {
	const start = weekStart(anchor)

	return LESSONS.map((lesson, index) => {
		const startsAt = at(start, lesson.day, lesson.hour, lesson.minute ?? 0)

		return {
			booked: lesson.booked,
			capacity: lesson.capacity,
			endsAt: new Date(startsAt.getTime() + lesson.minutes * 60_000),
			id: `lesson-${index}`,
			startsAt,
			title: lesson.title,
			tone: lesson.tone,
		}
	})
}

const VIEWS: {
	id: SchedulerView
	name: string
}[] = [
	{
		id: 'month',
		name: 'Mês',
	},
	{
		id: 'week',
		name: 'Semana',
	},
	{
		id: 'day',
		name: 'Dia',
	},
]

function describeRange(range: SchedulerRange) {
	const time = new Intl.DateTimeFormat('pt-BR', {
		hour: '2-digit',
		minute: '2-digit',
	})
	const day = new Intl.DateTimeFormat('pt-BR', {
		day: '2-digit',
		month: '2-digit',
	}).format(range.startsAt)
	const resource = range.resourceId ? ` · ${range.resourceId}` : ''

	if (range.allDay) {
		return `em ${day}`
	}

	return `${day} ${time.format(range.startsAt)}–${time.format(range.endsAt)}${resource}`
}

/** A month with a crowded day, a day off and a camp over a weekend. */
function agendaSlots(today: Date): SchedulerSlot[] {
	const first = new Date(today.getFullYear(), today.getMonth(), 1)
	const lesson = (
		id: string,
		title: string,
		day: number,
		hour: number,
		tone?: SchedulerSlot['tone'],
	): SchedulerSlot => ({
		endsAt: at(first, day, hour + 1),
		id,
		startsAt: at(first, day, hour),
		title,
		tone,
	})
	const wholeDays = (
		id: string,
		title: string,
		from: number,
		days: number,
		extra: Partial<SchedulerSlot> = {},
	): SchedulerSlot => ({
		allDay: true,
		endsAt: at(first, from + days, 0),
		id,
		startsAt: at(first, from, 0),
		title,
		...extra,
	})
	const day = today.getDate() - 1

	return [
		wholeDays('camp', 'Clínica de corrida', day + 1, 4, {
			tone: 'accent',
		}),
		wholeDays('holiday', 'Feriado', 6, 1, {
			movable: false,
			tone: 'warning',
		}),
		lesson('a1', 'Yoga', day, 8, 'accent'),
		lesson('a2', 'Pilates', day, 10),
		lesson('a3', 'Natação', day, 14),
		lesson('a4', 'Funcional', day, 16, 'warning'),
		lesson('a5', 'Spinning', day, 19),
		lesson('a6', 'Avaliação física', 2, 9, 'warning'),
		lesson('a7', 'Yoga', 9, 8, 'accent'),
		lesson('a8', 'Trilha guiada', 13, 10),
		lesson('a9', 'Alongamento', 13, 17, 'muted'),
		lesson('a10', 'Pilates', 24, 11),
	]
}

function AgendaExample() {
	const [date, setDate] = useState(() => new Date())
	const [view, setView] = useState<SchedulerView>('month')
	const [slots, setSlots] = useState(() => agendaSlots(new Date()))
	const [lastEvent, setLastEvent] = useState('nenhum')

	const move = ({ slotId, ...next }: SchedulerMove) => {
		setSlots((current) =>
			current.map((slot) =>
				slot.id === slotId
					? {
							...slot,
							...next,
						}
					: slot,
			),
		)
		setLastEvent(`mover ${slotId} para ${describeRange(next)}`)
	}

	return (
		<div className="flex w-full min-w-0 flex-col gap-3">
			<TuryMessagesProvider messages={componentMessages['pt-br']}>
				<FormatProvider format={FORMAT}>
					<Scheduler
						date={date}
						label="Agenda da escola"
						onDateChange={setDate}
						onRangeSelect={(range) =>
							setLastEvent(`criar ${describeRange(range)}`)
						}
						onSlotMove={move}
						onSlotSelect={(id) => setLastEvent(`abrir ${id}`)}
						rightSection={
							<SegmentedControl
								ariaLabel="Visualização"
								onChange={setView}
								optionLabel="name"
								options={VIEWS}
								optionValue="id"
								size="sm"
								value={view}
							/>
						}
						slots={slots}
						todayIcon={<CalendarCheck />}
						view={view}
					/>
				</FormatProvider>
			</TuryMessagesProvider>
			<span className="text-muted-foreground text-xs">
				último evento: <code>{lastEvent}</code>
			</span>
		</div>
	)
}

function LessonsExample() {
	const [date, setDate] = useState(() => new Date())
	const [view, setView] = useState<SchedulerView>('week')
	const [lastEvent, setLastEvent] = useState('nenhum')
	const slots = lessonSlots(date)

	return (
		<div className="flex w-full min-w-0 flex-col gap-3">
			<TuryMessagesProvider messages={componentMessages['pt-br']}>
				<FormatProvider format={FORMAT}>
					<Scheduler
						date={date}
						hours={{
							from: 7,
							to: 21,
						}}
						label="Grade de aulas"
						onDateChange={setDate}
						onRangeSelect={(range) =>
							setLastEvent(`nova aula ${describeRange(range)}`)
						}
						onSlotSelect={(id) => setLastEvent(`abrir ${id}`)}
						rightSection={
							<SegmentedControl
								ariaLabel="Visualização"
								onChange={setView}
								optionLabel="name"
								options={VIEWS}
								optionValue="id"
								size="sm"
								value={view}
							/>
						}
						slots={slots}
						view={view}
					/>
				</FormatProvider>
			</TuryMessagesProvider>
			<span className="text-muted-foreground text-xs">
				último evento: <code>{lastEvent}</code>
			</span>
		</div>
	)
}

const ROOMS: SchedulerResource[] = [
	{
		id: 'sala-1',
		label: 'Sala 1',
	},
	{
		id: 'sala-2',
		label: 'Sala 2',
	},
	{
		id: 'quadra',
		label: 'Quadra',
	},
]

function roomSlots(day: Date): SchedulerSlot[] {
	const slot = (
		id: string,
		resourceId: string,
		title: string,
		from: [
			number,
			number,
		],
		to: [
			number,
			number,
		],
		extra: Partial<SchedulerSlot> = {},
	): SchedulerSlot => ({
		endsAt: at(day, 0, to[0], to[1]),
		id,
		resourceId,
		startsAt: at(day, 0, from[0], from[1]),
		title,
		...extra,
	})

	return [
		slot(
			'r1',
			'sala-1',
			'Yoga',
			[
				9,
				0,
			],
			[
				10,
				0,
			],
			{
				booked: 7,
				capacity: 12,
				tone: 'accent',
			},
		),
		slot(
			'r2',
			'sala-1',
			'Reunião de equipe',
			[
				10,
				30,
			],
			[
				11,
				15,
			],
			{
				tone: 'muted',
			},
		),
		slot(
			'r3',
			'sala-2',
			'Pilates',
			[
				9,
				30,
			],
			[
				10,
				30,
			],
			{
				booked: 6,
				capacity: 6,
			},
		),
		slot(
			'r4',
			'sala-2',
			'Manutenção',
			[
				13,
				0,
			],
			[
				15,
				0,
			],
			{
				tone: 'warning',
			},
		),
		slot(
			'r5',
			'quadra',
			'Futsal',
			[
				11,
				0,
			],
			[
				12,
				30,
			],
			{
				booked: 9,
				capacity: 14,
			},
		),
		slot(
			'r6',
			'quadra',
			'Treino sub-15',
			[
				11,
				30,
			],
			[
				12,
				30,
			],
			{
				booked: 12,
				capacity: 18,
				tone: 'accent',
			},
		),
	]
}

function RoomsExample() {
	const [date, setDate] = useState(() => new Date())
	const [lastEvent, setLastEvent] = useState('nenhum')

	return (
		<div className="flex w-full min-w-0 flex-col gap-3">
			<TuryMessagesProvider messages={componentMessages['pt-br']}>
				<FormatProvider format={FORMAT}>
					<Scheduler
						date={date}
						hours={{
							from: 8,
							to: 16,
						}}
						label="Reservas de salas"
						onDateChange={setDate}
						onRangeSelect={(range) =>
							setLastEvent(`reservar ${describeRange(range)}`)
						}
						onSlotSelect={(id) => setLastEvent(`abrir ${id}`)}
						resources={ROOMS}
						slots={roomSlots(date)}
						snapMinutes={15}
						view="day"
					/>
				</FormatProvider>
			</TuryMessagesProvider>
			<span className="text-muted-foreground text-xs">
				último evento: <code>{lastEvent}</code>
			</span>
		</div>
	)
}

function ReadOnlyExample() {
	const [date] = useState(() => new Date())

	return (
		<div className="w-full min-w-0">
			<Scheduler
				defaultDate={date}
				hours={{
					from: 8,
					to: 13,
				}}
				label="Class schedule"
				slots={lessonSlots(date)}
				weekStartsOn={1}
			/>
		</div>
	)
}

const usageCode = `import { Scheduler } from '@turystack/react-ui'

<Scheduler
  label="Grade de aulas"
  view="week"
  date={week}
  onDateChange={setWeek}
  slots={lessons.map((lesson) => ({
    id: lesson.lesson_id,
    title: lesson.name,
    startsAt: lesson.starts_at,
    endsAt: lesson.ends_at,
    capacity: lesson.capacity,
    booked: lesson.booked,
  }))}
  onSlotSelect={(id) => openLesson(id)}
  onRangeSelect={({ startsAt, endsAt }) => openNewLesson(startsAt, endsAt)}
/>

// A month: click a day to create, drag a slot to move it
<Scheduler
  label="Agenda"
  view="month"
  slots={events}
  onRangeSelect={({ startsAt, endsAt, allDay }) => openNewEvent(startsAt, endsAt, allDay)}
  onSlotMove={({ slotId, startsAt, endsAt }) => reschedule(slotId, startsAt, endsAt)}
/>

// A day of rooms side by side, picked in 15-minute cells
<Scheduler
  label="Reservas de salas"
  view="day"
  resources={[{ id: 'sala-1', label: 'Sala 1' }, { id: 'quadra', label: 'Quadra' }]}
  snapMinutes={15}
  slots={bookings}
  onRangeSelect={({ startsAt, endsAt, resourceId }) => book(resourceId, startsAt, endsAt)}
/>`

const keys = [
	[
		'Arrow keys',
		'Move between cells of the grid.',
	],
	[
		'Shift + ↑ / ↓',
		'Grow the range; in the month, any arrow does.',
	],
	[
		'Enter / Space',
		'Report the range, or the focused cell alone.',
	],
	[
		'Escape',
		'Drop the range.',
	],
	[
		'Home / End',
		'First or last cell of the column, or day of the week.',
	],
	[
		'M',
		'On a slot: move it with the arrows, Enter drops it.',
	],
] as const

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Data
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Scheduler
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					A calendar of bookable slots, by month, week or resource.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={schedulerProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">SchedulerSlot</h2>
				<PropsTable props={slotProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					SchedulerResource
				</h2>
				<PropsTable props={resourceProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">SchedulerRange</h2>
				<PropsTable props={rangeProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">SchedulerMove</h2>
				<PropsTable props={moveProps} />
			</section>

			<SlotsSection slug="scheduler" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A month of events
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Click a day to create, drag a slot to move it. onSlotMove only asks:
					the slot moves when slots changes. todayIcon puts the icon on Hoje.
				</p>
				<ComponentPreview
					className="items-stretch"
					title="Month with all-day slots, moving and a todayIcon"
				>
					<AgendaExample />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A week of lessons
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Capacity reads "3 de 8"; a full class turns muted. Overlapping slots
					sit side by side. Drag on free time to pick a range.
				</p>
				<ComponentPreview
					className="items-stretch"
					title="Week view with capacity"
				>
					<LessonsExample />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">A day of rooms</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The day view draws one column per resource. A picked range reports its
					resourceId.
				</p>
				<ComponentPreview
					className="items-stretch"
					title="Day view with resources"
				>
					<RoomsExample />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Read-only</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Without onSlotSelect or onRangeSelect, slots are list items and
					nothing in the grid takes focus.
				</p>
				<ComponentPreview
					className="items-stretch"
					title="No handlers, week from Monday"
				>
					<ReadOnlyExample />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Keyboard</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					With onRangeSelect the grid is one tab stop. Every slot is its own tab
					stop after it.
				</p>
				<div className="max-w-prose overflow-hidden rounded-lg border border-border">
					<table className="w-full text-sm">
						<thead className="bg-muted/50 text-left">
							<tr>
								<th className="px-3 py-2 font-medium">Key</th>
								<th className="px-3 py-2 font-medium">Effect</th>
							</tr>
						</thead>
						<tbody>
							{keys.map(([key, effect]) => (
								<tr
									className="border-border border-t"
									key={key}
								>
									<td className="whitespace-nowrap px-3 py-2">
										<kbd className="bg-muted px-1.5 py-0.5 font-mono text-xs">
											{key}
										</kbd>
									</td>
									<td className="px-3 py-2 text-muted-foreground">{effect}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute('/libs/react-ui/components/scheduler')({
	component: Page,
})
