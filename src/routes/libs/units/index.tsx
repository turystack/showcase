import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/units/')({
	component: Page,
})

const GAPS = [
	{
		fix: 'seconds(30), minutes(5), toWholeSeconds — the unit is in the name',
		gap: 'ttl: 300 — milliseconds or seconds?',
	},
	{
		fix: 'addDaysInZone keeps the wall clock across a daylight-saving change',
		gap: 'date + 86_400_000 is "tomorrow" only on days that last 24 hours',
	},
	{
		fix: 'toMinor moves the digits at the currency’s ISO scale; it never multiplies',
		gap: 'Math.round(price * 100) loses a cent and assumes two decimals',
	},
	{
		fix: 'allocate splits by largest remainder: the parts always add up',
		gap: 'Splitting R$ 1,00 in three with Math.round invents or drops a cent',
	},
	{
		fix: 'distanceKm (haversine, IUGG radius) and an antimeridian-aware boundingBox',
		gap: 'A hand-written 6371 and a BETWEEN that breaks at ±180°',
	},
	{
		fix: 'megabytes(5) and mebibytes(5) are different functions',
		gap: '"5 MB" limit written as 5 * 1024 * 1024',
	},
]

const AREAS = [
	{
		href: '/libs/units/duration',
		label: 'Duration',
		summary:
			'Elapsed time in ms, whole seconds for TTLs, calendar days in a zone.',
	},
	{
		href: '/libs/units/money',
		label: 'Money',
		summary:
			'Minor units per ISO 4217, explicit rounding, allocation, formatting.',
	},
	{
		href: '/libs/units/geo',
		label: 'Geo',
		summary: 'Distance, radius checks and index-friendly bounding boxes.',
	},
	{
		href: '/libs/units/size',
		label: 'Size',
		summary: 'SI and binary byte units, formatted in the system they were set.',
	},
] as const

function Page() {
	return (
		<div className="space-y-8">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/units
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Pure unit math — durations, money in minor units, geographic distance
					and byte sizes — with every unit named. No runtime dependency.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Why it exists</h2>
				<p className="text-muted-foreground">
					Each of these numbers looks right and has shipped a bug. The library
					gives each one a name and an exact computation.
				</p>
				<ul className="space-y-3">
					{GAPS.map((entry) => (
						<li
							className="flex items-start gap-2"
							key={entry.gap}
						>
							<span className="mt-1 text-lib">→</span>
							<span>
								<code>{entry.gap}</code>
								<span className="mt-1 block text-muted-foreground">
									{entry.fix}
								</span>
							</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/units',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/units',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/units',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/units',
							label: 'bun',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					Node 20 or newer, with full ICU (Node's default): time zones and
					currency tables come from <code>Intl</code>.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">The rule</h2>
				<p className="text-muted-foreground">
					<code>@turystack/units</code> is pure math. It validates nothing a
					user typed and knows nothing about Zod, Nest or HTTP. The request
					fields that carry an amount, a coordinate or a file live in{' '}
					<code>@turystack/fields</code>, which uses this library underneath.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Four areas</h2>
				<p className="text-muted-foreground">
					Every page runs the package in your browser: change an input and the
					result is recomputed by the real function.
				</p>
				<ul className="grid gap-3 sm:grid-cols-2">
					{AREAS.map((area) => (
						<li key={area.href}>
							<Link
								className="block h-full rounded-lg border border-border p-4 transition-colors hover:border-lib/60"
								to={area.href}
							>
								<span className="font-display font-semibold">{area.label}</span>
								<span className="mt-1 block text-muted-foreground text-sm">
									{area.summary}
								</span>
							</Link>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import {
  addDaysInZone,
  allocate,
  distanceKm,
  formatMoney,
  mebibytes,
  minutes,
  toMinor,
  toWholeSeconds,
} from '@turystack/units'

await redis.set(key, value, 'EX', toWholeSeconds(minutes(5)))   // EX 300

const dueAt = addDaysInZone(issuedAt, 30, 'America/Sao_Paulo')   // same wall clock, 30 days on

const total = toMinor('199.90', 'BRL')                            // 19990
const [first, second, third] = allocate(total, [1, 1, 1])         // 6664 + 6663 + 6663
formatMoney(first, 'BRL', 'pt-BR')                                // 'R$ 66,64'

distanceKm(saoPaulo, campinas)                                    // ≈ 84.0

const maxUpload = mebibytes(5)                                    // 5_242_880`}
					filename="units.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
