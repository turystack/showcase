import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

/**
 * The live blocks of the units pages. Every value they show is computed by the
 * package itself on each render — the page cannot claim a result the library
 * does not produce. The leading `-` keeps this file out of the route tree.
 */

export type Outcome =
	| {
			ok: true
			value: string
	  }
	| {
			ok: false
			error: string
	  }

/** Runs a call and keeps a thrown `RangeError` as the result it is. */
export function attempt(run: () => unknown): Outcome {
	try {
		const value = run()

		return {
			ok: true,
			value: typeof value === 'string' ? value : JSON.stringify(value),
		}
	} catch (error) {
		return {
			error: error instanceof Error ? error.message : String(error),
			ok: false,
		}
	}
}

export function LiveBlock({
	children,
	title,
}: {
	children: ReactNode
	title: string
}) {
	return (
		<div className="space-y-4 rounded-lg border border-border p-4">
			<p className="font-medium text-lib text-xs">Live · {title}</p>
			{children}
		</div>
	)
}

const controlClass =
	'h-10 w-full rounded-md border border-border bg-background px-3 font-mono text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-lib'

export function TextField({
	label,
	onChange,
	value,
	type = 'text',
}: {
	label: string
	onChange: (value: string) => void
	value: string
	type?: 'number' | 'text'
}) {
	return (
		<label className="block min-w-0 space-y-1.5">
			<span className="font-medium text-sm">{label}</span>
			<input
				className={controlClass}
				onChange={(event) => onChange(event.target.value)}
				spellCheck={false}
				type={type}
				value={value}
			/>
		</label>
	)
}

export function SelectField<T extends string>({
	label,
	onChange,
	options,
	value,
}: {
	label: string
	onChange: (value: T) => void
	options: readonly T[]
	value: T
}) {
	return (
		<label className="block min-w-0 space-y-1.5">
			<span className="font-medium text-sm">{label}</span>
			<select
				className={controlClass}
				onChange={(event) => onChange(event.target.value as T)}
				value={value}
			>
				{options.map((option) => (
					<option
						key={option}
						value={option}
					>
						{option}
					</option>
				))}
			</select>
		</label>
	)
}

export function Controls({ children }: { children: ReactNode }) {
	return <div className="grid gap-3 sm:grid-cols-3">{children}</div>
}

export type ResultRow = {
	call: string
	outcome: Outcome
	note?: string
}

export function ResultTable({ rows }: { rows: ResultRow[] }) {
	return (
		<div className="overflow-x-auto rounded-lg border border-border">
			<table className="w-full text-sm">
				<thead>
					<tr className="border-border border-b bg-muted/50">
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Call
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Result
						</th>
					</tr>
				</thead>
				<tbody>
					{rows.map((row, index) => (
						<tr
							className={
								index < rows.length - 1 ? 'border-border border-b' : ''
							}
							key={row.call}
						>
							<td className="px-4 py-3 align-top">
								<code className="text-xs">{row.call}</code>
								{row.note === undefined ? null : (
									<span className="mt-1 block text-muted-foreground text-xs">
										{row.note}
									</span>
								)}
							</td>
							<td className="px-4 py-3 align-top">
								<OutcomeView outcome={row.outcome} />
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

export function OutcomeView({ outcome }: { outcome: Outcome }) {
	return (
		<code
			className={cn(
				'rounded-lg bg-muted px-1.5 py-0.5 font-medium text-xs',
				outcome.ok ? 'text-lib' : 'text-destructive',
			)}
		>
			{outcome.ok ? outcome.value : `RangeError: ${outcome.error}`}
		</code>
	)
}
