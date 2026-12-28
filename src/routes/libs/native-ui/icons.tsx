import { createFileRoute } from '@tanstack/react-router'
import { icons } from '@turystack/native-ui/contract'

export const Route = createFileRoute('/libs/native-ui/icons')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Icons
				</h1>
				<div className="mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground">
					<p>
						A component takes a name. iOS draws the SF Symbol, Android the
						Material Symbol.
					</p>
					<p>{icons.length} names. Outline at rest, filled when active.</p>
				</div>
			</div>

			<div className="overflow-x-auto rounded-lg border border-border">
				<table className="w-full min-w-[40rem] text-sm">
					<thead>
						<tr className="border-border border-b bg-muted/50 text-left">
							<th className="px-4 py-3 font-medium text-muted-foreground">
								Name
							</th>
							<th className="px-4 py-3 font-medium text-muted-foreground">
								iOS · SF Symbol
							</th>
							<th className="px-4 py-3 font-medium text-muted-foreground">
								Android · Material Symbol
							</th>
						</tr>
					</thead>
					<tbody>
						{icons.map((icon, index) => (
							<tr
								className={
									index < icons.length - 1
										? 'border-border border-b align-top'
										: 'align-top'
								}
								key={icon.name}
							>
								<td className="px-4 py-3">
									<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-foreground text-xs">
										{icon.name}
									</code>
									{'note' in icon && (
										<p className="mt-1 text-muted-foreground text-xs">
											{icon.note}
										</p>
									)}
								</td>
								<td className="px-4 py-3">
									<code className="text-lib text-xs">{icon.ios}</code>
								</td>
								<td className="px-4 py-3">
									<code className="text-lib text-xs">{icon.android}</code>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			<p className="text-muted-foreground text-sm">
				Symbol names are a proposal, confirmed in each catalogue when the
				platform is built.
			</p>
		</div>
	)
}
