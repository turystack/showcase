import { createFileRoute } from '@tanstack/react-router'
import { tokens } from '@turystack/native-ui/contract'
import type { ReactNode } from 'react'

export const Route = createFileRoute('/libs/native-ui/tokens')({
	component: Page,
})

function Table({ columns, rows }: { columns: string[]; rows: ReactNode[][] }) {
	return (
		<div className="overflow-x-auto rounded-lg border border-border">
			<table className="w-full min-w-[36rem] text-sm">
				<thead>
					<tr className="border-border border-b bg-muted/50 text-left">
						{columns.map((column) => (
							<th
								className="px-4 py-3 font-medium text-muted-foreground"
								key={column}
							>
								{column}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, index) => (
						<tr
							className={
								index < rows.length - 1 ? 'border-border border-b' : ''
							}
							// biome-ignore lint/suspicious/noArrayIndexKey: static rows
							key={index}
						>
							{row.map((cell, cellIndex) => (
								<td
									className="px-4 py-3 text-muted-foreground"
									// biome-ignore lint/suspicious/noArrayIndexKey: static cells
									key={cellIndex}
								>
									{cell}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

function Name({ children }: { children: string }) {
	return (
		<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-foreground text-xs">
			{children}
		</code>
	)
}

function Swatch({ value }: { value: string }) {
	return (
		<span className="flex items-center gap-2">
			<span
				className="size-5 shrink-0 border border-border"
				style={{
					backgroundColor: value,
				}}
			/>
			<code className="text-xs">{value}</code>
		</span>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Tokens
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					What both platforms paint with. One point on iOS is one dp on Android.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Colours</h2>
				<Table
					columns={[
						'Token',
						'Light',
						'Dark',
						'Role',
					]}
					rows={tokens.colors.map((color) => [
						<Name key="name">{color.name}</Name>,
						<Swatch
							key="light"
							value={color.light}
						/>,
						<Swatch
							key="dark"
							value={color.dark}
						/>,
						color.role,
					])}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Typography</h2>
				<p className="text-muted-foreground text-sm">
					Space Grotesk, natural line height (1.276 × size). Dynamic Type and
					font scale apply.
				</p>
				<Table
					columns={[
						'Token',
						'Size',
						'Weight',
						'Tracking',
						'Role',
					]}
					rows={tokens.typography.map((type) => [
						<Name key="name">{type.name}</Name>,
						type.size,
						type.weight,
						'tracking' in type ? type.tracking : '—',
						type.role,
					])}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Spacing</h2>
				<Table
					columns={[
						'Token',
						'Value',
						'Role',
					]}
					rows={tokens.spacing.map((space) => [
						<Name key="name">{space.name}</Name>,
						space.value,
						space.role,
					])}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Radius</h2>
				<Table
					columns={[
						'Token',
						'Value',
						'Role',
					]}
					rows={tokens.radius.map((corner) => [
						<Name key="name">{corner.name}</Name>,
						corner.value,
						corner.role,
					])}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Sizes</h2>
				<p className="text-muted-foreground text-sm">
					Where iOS and Android differ, it is each system's own minimum.
				</p>
				<Table
					columns={[
						'Token',
						'iOS',
						'Android',
						'Role',
					]}
					rows={tokens.sizes.map((size) => [
						<Name key="name">{size.name}</Name>,
						size.ios,
						size.android,
						size.role,
					])}
				/>
			</section>
			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Strokes</h2>
				<Table
					columns={[
						'Token',
						'Width',
						'Role',
					]}
					rows={tokens.strokes.map((stroke) => [
						<Name key="name">{stroke.name}</Name>,
						stroke.value,
						stroke.role,
					])}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Motion</h2>
				<p className="text-muted-foreground text-sm">
					Skipped under Reduce Motion on iOS and animator scale 0 on Android.
				</p>
				<Table
					columns={[
						'Token',
						'Duration',
						'Role',
					]}
					rows={tokens.motion.map((entry) => [
						<Name key="name">{entry.name}</Name>,
						`${entry.duration} ms`,
						entry.role,
					])}
				/>
			</section>
		</div>
	)
}
