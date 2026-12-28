import { createFileRoute, Link } from '@tanstack/react-router'
import { componentGroups, components } from '@turystack/native-ui/contract'

function Page() {
	return (
		<div className="space-y-8">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Atoms
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Components
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Every primitive in the contract, with one set of props for iOS and
					Android.
				</p>
				<p className="mt-3 text-muted-foreground text-sm">
					{components.length} components on iOS and Android.
				</p>
			</header>

			{componentGroups.map((group) => {
				const members = components.filter(
					(component) => component.group === group.id,
				)

				return (
					<section
						className="space-y-3"
						key={group.id}
					>
						<h2 className="font-display font-semibold text-xl">
							{group.title}
							<span className="ml-2 font-normal text-muted-foreground text-sm">
								{members.length}
							</span>
						</h2>

						<div className="grid gap-3 sm:grid-cols-2">
							{members.map((item) => (
								<Link
									className="rounded-lg border border-border px-4 py-3 transition-colors hover:border-lib/50 hover:bg-muted/40"
									key={item.name}
									params={{
										component: item.name.toLowerCase(),
									}}
									to="/libs/native-ui/components/$component"
								>
									<span className="font-medium text-sm">{item.name}</span>
									<p className="mt-1 text-muted-foreground text-xs">
										{item.summary}
									</p>
								</Link>
							))}
						</div>
					</section>
				)
			})}
		</div>
	)
}

export const Route = createFileRoute('/libs/native-ui/components/')({
	component: Page,
})
