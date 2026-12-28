import { ArrowUpRight } from 'lucide-react'
import type { CSSProperties, ReactNode } from 'react'

import { useNpmInfo } from '@/hooks/use-npm-info'

export type LibraryCardProps = {
	name: string
	icon: ReactNode
	/** A CSS colour — `libraryAccent(library)`. Painted through `--lib-accent`. */
	accent: string
	description: string
	tagline: string
	/** What stands where the npm numbers go, for a card that is no package. */
	footer?: string
}

export function LibraryCard({
	description,
	tagline,
	name,
	icon,
	accent,
	footer,
}: LibraryCardProps) {
	return (
		<div
			className="group relative flex h-full flex-col border border-lib/20 bg-card p-6 transition-all duration-300 hover:border-lib/60 hover:shadow-[0_0_60px_color-mix(in_oklab,var(--lib-accent)_15%,transparent)]"
			style={
				{
					'--lib-accent': accent,
				} as CSSProperties
			}
		>
			<div className="flex items-start justify-between">
				<div className="flex h-10 w-10 items-center justify-center bg-lib/10 text-lib">
					{icon}
				</div>
				<ArrowUpRight
					className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
					size={16}
				/>
			</div>
			<h3 className="mt-4 font-mono font-semibold text-lib text-sm">{name}</h3>
			<p className="mt-1 font-bold font-display text-foreground text-lg">
				{tagline}
			</p>
			<p className="mt-2 min-h-[3.75rem] flex-1 text-muted-foreground text-sm leading-relaxed">
				{description}
			</p>
			<div className="mt-6 flex items-center gap-4 border-border border-t pt-4">
				{footer ? (
					<span className="text-muted-foreground text-xs">{footer}</span>
				) : (
					<NpmStats name={name} />
				)}
			</div>
		</div>
	)
}

function NpmStats({ name }: { name: string }) {
	const npm = useNpmInfo(name)

	return (
		<>
			<div className="flex items-center gap-1.5">
				<div className="h-2 w-2 rounded-full bg-lib" />
				<span className="font-mono text-muted-foreground text-xs">
					{npm.version ?? 'v0.0.0'}
				</span>
			</div>
			<span className="text-muted-foreground text-xs">
				{npm.downloads ?? '0'} downloads/wk
			</span>
		</>
	)
}
