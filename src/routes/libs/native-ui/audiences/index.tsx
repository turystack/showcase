import { createFileRoute, Link } from '@tanstack/react-router'

import { nativeAudiences, variantCount } from '@/data/native-ui-audiences'
import { captureCount } from '@/lib/native-captures'

function Page() {
	return (
		<div className="space-y-8">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Layouts
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Audiences
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Whole screens built from the library, grouped by who uses them.
				</p>
				<p className="mt-3 max-w-prose text-muted-foreground text-sm">
					Each screen shows the same state on iOS and on Android.
				</p>
			</header>

			<div className="grid gap-4 sm:grid-cols-2">
				{nativeAudiences.map((audience) => (
					<Link
						className="group rounded-lg border border-border p-5 transition-colors hover:border-lib/50 hover:bg-muted/40"
						key={audience.slug}
						params={{
							audience: audience.slug,
						}}
						to="/libs/native-ui/audiences/$audience"
					>
						<p className="font-medium text-lib text-xs uppercase tracking-wider">
							{audience.tagline}
						</p>
						<h2 className="mt-2 font-display font-semibold text-lg">
							{audience.title}
						</h2>
						<p className="mt-2 text-muted-foreground text-sm">
							{audience.summary}
						</p>
						<p className="mt-4 text-muted-foreground text-xs">
							{audience.screens.length} screens · {variantCount(audience)}{' '}
							variants · {captureCount(`audiences/${audience.slug}/`)} captures
						</p>
					</Link>
				))}
			</div>
		</div>
	)
}

export const Route = createFileRoute('/libs/native-ui/audiences/')({
	component: Page,
})
