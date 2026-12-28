import { createFileRoute } from '@tanstack/react-router'
import {
	addDaysInZone,
	days,
	hours,
	MILLISECONDS_PER_DAY,
	minutes,
	seconds,
	startOfDayInZone,
	toSeconds,
	toWholeSeconds,
} from '@turystack/units'
import { useState } from 'react'

import {
	attempt,
	Controls,
	LiveBlock,
	ResultTable,
	SelectField,
	TextField,
} from './-demo'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/units/duration')({
	component: Page,
})

const UNITS = [
	'seconds',
	'minutes',
	'hours',
	'days',
] as const

type Unit = (typeof UNITS)[number]

const HELPERS: Record<Unit, (n: number) => number> = {
	days,
	hours,
	minutes,
	seconds,
}

const ZONES = [
	'America/Sao_Paulo',
	'Europe/Lisbon',
	'UTC',
] as const

/**
 * Days around a daylight-saving change, each a noon in its zone. São Paulo
 * last moved its clocks in 2018 (00:00 → 01:00 on 4 November, 00:00 → 23:00
 * of the previous day on 18 February); Lisbon moves at 01:00 UTC, on the last
 * Sunday of March and of October.
 */
const PRESETS = [
	{
		instant: '2018-11-03T15:00:00Z',
		label: 'São Paulo · 3 Nov 2018, 12:00 (DST starts next day)',
		zone: 'America/Sao_Paulo',
	},
	{
		instant: '2018-02-17T15:00:00Z',
		label: 'São Paulo · 17 Feb 2018, 12:00 (DST ends next day)',
		zone: 'America/Sao_Paulo',
	},
	{
		instant: '2026-03-28T12:00:00Z',
		label: 'Lisbon · 28 Mar 2026, 12:00 (clocks go forward)',
		zone: 'Europe/Lisbon',
	},
	{
		instant: '2026-10-24T11:00:00Z',
		label: 'Lisbon · 24 Oct 2026, 12:00 (clocks go back)',
		zone: 'Europe/Lisbon',
	},
] as const

const PRESET_LABELS = PRESETS.map((preset) => preset.label)

function wallClock(date: Date, timeZone: string): string {
	return new Intl.DateTimeFormat('en-GB', {
		dateStyle: 'medium',
		timeStyle: 'long',
		timeZone,
	}).format(date)
}

function hoursBetween(from: Date, to: Date): string {
	return `${(to.getTime() - from.getTime()) / 3_600_000} h elapsed`
}

function HelpersDemo() {
	const [amount, setAmount] = useState('5')
	const [unit, setUnit] = useState<Unit>('minutes')
	const n = Number(amount)
	const ms = attempt(() => HELPERS[unit](n))

	return (
		<LiveBlock title="helpers">
			<Controls>
				<TextField
					label="n"
					onChange={setAmount}
					type="number"
					value={amount}
				/>
				<SelectField
					label="unit"
					onChange={setUnit}
					options={UNITS}
					value={unit}
				/>
			</Controls>
			<ResultTable
				rows={[
					{
						call: `${unit}(${amount})`,
						note: 'milliseconds — what setTimeout and most caches take',
						outcome: ms,
					},
					{
						call: `toSeconds(${unit}(${amount}))`,
						note: 'exact, a fraction survives',
						outcome: attempt(() => toSeconds(HELPERS[unit](n))),
					},
					{
						call: `toWholeSeconds(${unit}(${amount}))`,
						note: 'rounded up: a TTL never expires early (Redis EX, max-age)',
						outcome: attempt(() => toWholeSeconds(HELPERS[unit](n))),
					},
				]}
			/>
		</LiveBlock>
	)
}

function ZoneDemo() {
	const [presetLabel, setPresetLabel] = useState<string>(PRESETS[0].label)
	const preset =
		PRESETS.find((entry) => entry.label === presetLabel) ?? PRESETS[0]
	const [instant, setInstant] = useState<string>(preset.instant)
	const [zone, setZone] = useState<string>(preset.zone)
	const [count, setCount] = useState('1')

	const choosePreset = (label: string) => {
		const next = PRESETS.find((entry) => entry.label === label) ?? PRESETS[0]

		setPresetLabel(label)
		setInstant(next.instant)
		setZone(next.zone)
	}

	const date = new Date(instant)
	const n = Number(count)
	const calendar = attempt(() => addDaysInZone(date, n, zone))
	const elapsed = attempt(() => new Date(date.getTime() + days(n)))
	const start = attempt(() =>
		startOfDayInZone(addDaysInZone(date, n, zone), zone),
	)

	const describe = (
		outcome: ReturnType<typeof attempt>,
		withElapsed = true,
	) => {
		if (!outcome.ok) {
			return outcome
		}

		const parsed: unknown = JSON.parse(outcome.value)

		if (typeof parsed !== 'string') {
			return {
				ok: true as const,
				value: 'Invalid Date',
			}
		}

		const result = new Date(parsed)

		return {
			ok: true as const,
			value: [
				result.toISOString(),
				wallClock(result, zone),
				...(withElapsed
					? [
							hoursBetween(date, result),
						]
					: []),
			].join(' · '),
		}
	}

	return (
		<LiveBlock title="addDaysInZone · startOfDayInZone">
			<SelectField
				label="preset"
				onChange={choosePreset}
				options={PRESET_LABELS}
				value={presetLabel}
			/>
			<Controls>
				<TextField
					label="date (ISO instant)"
					onChange={setInstant}
					value={instant}
				/>
				<TextField
					label="n (days)"
					onChange={setCount}
					type="number"
					value={count}
				/>
				<SelectField
					label="timeZone"
					onChange={setZone}
					options={ZONES}
					value={zone as (typeof ZONES)[number]}
				/>
			</Controls>
			<p className="text-muted-foreground text-sm">
				Start:{' '}
				<code>
					{Number.isNaN(date.getTime())
						? 'invalid date'
						: wallClock(date, zone)}
				</code>
			</p>
			<ResultTable
				rows={[
					{
						call: `addDaysInZone(date, ${count}, '${zone}')`,
						note: 'calendar days: same wall-clock time',
						outcome: describe(calendar),
					},
					{
						call: `new Date(date.getTime() + days(${count}))`,
						note: 'elapsed 24 h blocks: drifts an hour across the change',
						outcome: describe(elapsed),
					},
					{
						call: `startOfDayInZone(that day, '${zone}')`,
						note: 'the first instant the day actually has',
						outcome: describe(start, false),
					},
				]}
			/>
		</LiveBlock>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Duration
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Elapsed time in milliseconds, whole seconds for stores that take
					seconds, and calendar days that survive daylight saving.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The unit is in the name
				</h2>
				<p className="text-muted-foreground">
					<code>seconds</code>, <code>minutes</code>, <code>hours</code> and{' '}
					<code>days</code> return milliseconds. A store that takes seconds gets{' '}
					<code>toWholeSeconds</code>, rounded up so a lock or a TTL never ends
					before the duration it was asked for.
				</p>
				<HelpersDemo />
				<CodeBlock
					code={`import { minutes, seconds, toWholeSeconds } from '@turystack/units'

setTimeout(retry, seconds(30))                                  // 30_000 ms
await cache.set(key, value, { ttl: minutes(5) })                // a store that takes ms
await redis.set(key, value, 'EX', toWholeSeconds(minutes(5)))   // one that takes s: 300

toWholeSeconds(1_001)   // 2 — never 1, which would expire early`}
					filename="ttl.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A calendar day is not 24 hours
				</h2>
				<p className="text-muted-foreground">
					<code>days(n)</code> is elapsed time: a token lifetime, a timeout.
					Anything a person reads as "the same time tomorrow", "midnight" or
					"due on the 10th" goes through <code>addDaysInZone</code> and{' '}
					<code>startOfDayInZone</code>.
				</p>
				<p className="text-muted-foreground">
					São Paulo's 4 November 2018 had no midnight: clocks jumped from 00:00
					to 01:00, so the day started at 01:00 and lasted 23 hours. Lisbon's 29
					March 2026 also lasts 23 hours; its 25 October, 25.
				</p>
				<ZoneDemo />
				<CodeBlock
					code={`import { addDaysInZone, startOfDayInZone } from '@turystack/units'

// São Paulo, DST start: 3 Nov 2018 12:00 (-03) → 4 Nov 2018 12:00 (-02), 23 h later
addDaysInZone(new Date('2018-11-03T15:00:00Z'), 1, 'America/Sao_Paulo')
// 2018-11-04T14:00:00.000Z

// that day's midnight was skipped: it starts at 01:00
startOfDayInZone(new Date('2018-11-04T12:00:00Z'), 'America/Sao_Paulo')
// 2018-11-04T03:00:00.000Z — 01:00 (-02)

// Lisbon springs forward on 2026-03-29
addDaysInZone(new Date('2026-03-28T12:00:00Z'), 1, 'Europe/Lisbon')
// 2026-03-29T11:00:00.000Z — still 12:00 on the wall clock

startOfDayInZone(new Date('2026-01-01T02:00:00Z'), 'America/Sao_Paulo')
// 2025-12-31T03:00:00.000Z — it is still 31 December in São Paulo`}
					filename="calendar.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A wall time in the skipped hour moves forward by the gap; in the
					repeated hour it keeps the original offset when it can, else takes the
					earlier instant — <code>Temporal</code>'s <code>'compatible'</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A day as a person writes it
				</h2>
				<p className="text-muted-foreground">
					<code>YYYY-MM-DD</code> and the instants it covers in a zone. The end
					is exclusive: the next day's start.
				</p>
				<CodeBlock
					code={`import { addDaysToDate, dateInZone, dayInZone } from '@turystack/units'

dateInZone(new Date('2026-01-01T02:00:00Z'), 'America/Sao_Paulo') // '2025-12-31'
addDaysToDate('2026-02-28', 1)                                   // '2026-03-01'

dayInZone('2026-12-24', 'America/Sao_Paulo')
// { date: '2026-12-24', starts_at: 2026-12-24T03:00Z, ends_at: 2026-12-25T03:00Z }

dayInZone(now, venue.time_zone) // today, there`}
					filename="day.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">API</h2>
				<PropsTable
					props={[
						{
							description: 'n seconds, in ms.',
							name: 'seconds',
							type: '(n: number) => number',
						},
						{
							description: 'n minutes, in ms.',
							name: 'minutes',
							type: '(n: number) => number',
						},
						{
							description: 'n hours, in ms.',
							name: 'hours',
							type: '(n: number) => number',
						},
						{
							description: 'n elapsed days of 24 h, in ms — not calendar days.',
							name: 'days',
							type: '(n: number) => number',
						},
						{
							description: 'ms in seconds, exactly (1_500 → 1.5).',
							name: 'toSeconds',
							type: '(ms: number) => number',
						},
						{
							description: 'ms in whole seconds, rounded up (1_001 → 2).',
							name: 'toWholeSeconds',
							type: '(ms: number) => number',
						},
						{
							description:
								'Same wall-clock time n calendar days later; n must be an integer.',
							name: 'addDaysInZone',
							type: '(date: Date, n: number, timeZone: string) => Date',
						},
						{
							description: 'First instant of the calendar day in the zone.',
							name: 'startOfDayInZone',
							type: '(date: Date, timeZone: string) => Date',
						},
						{
							description: 'The YYYY-MM-DD an instant falls on in the zone.',
							name: 'dateInZone',
							type: '(instant: Date, timeZone: string) => string',
						},
						{
							description: 'The YYYY-MM-DD n days later; no zone involved.',
							name: 'addDaysToDate',
							type: '(date: string, n: number) => string',
						},
						{
							description: 'A day with the instants it starts and ends.',
							name: 'dayInZone',
							type: '(day: Date | string, timeZone: string) => ZonedDay',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					Non-finite input, an invalid <code>Date</code>, a fractional{' '}
					<code>n</code> or an unknown zone throws <code>RangeError</code>.{' '}
					<code>MILLISECONDS_PER_SECOND</code> …{' '}
					<code>MILLISECONDS_PER_DAY</code> (
					<code>{MILLISECONDS_PER_DAY.toLocaleString('en-US')}</code>) are
					exported for what a helper does not cover.
				</p>
			</div>
		</div>
	)
}
