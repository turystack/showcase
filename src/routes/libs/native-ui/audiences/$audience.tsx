import { createFileRoute, Link } from '@tanstack/react-router'

import { CaptureBrowser, NativeDemo } from '@/components/docs/NativeCaptures'
import { findNativeAudience, variantCount } from '@/data/native-ui-audiences'
import { demoCapture } from '@/lib/native-captures'

function Page() {
	const { audience: slug } = Route.useParams()
	const audience = findNativeAudience(slug)

	if (!audience) {
		return (
			<div className="space-y-3">
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Audience not found
				</h1>
				<Link
					className="text-lib text-sm hover:underline"
					to="/libs/native-ui/audiences"
				>
					See all audiences
				</Link>
			</div>
		)
	}

	// Demo only when a recording exists on some platform, as on a component's page.
	const hasDemo = (
		[
			'ios',
			'android',
		] as const
	).some((platform) => demoCapture('audiences', audience.slug, platform).url)

	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					{audience.tagline}
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					{audience.title}
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					{audience.summary}
				</p>
				<p className="mt-3 text-muted-foreground text-sm">
					{audience.screens.length} screens · {variantCount(audience)} variants
					on iOS and Android.
				</p>
			</header>

			{hasDemo && (
				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">Demo</h2>
					<p className="text-muted-foreground text-sm">
						The main flow of this audience, recorded on each platform.
					</p>
					<NativeDemo
						scope="audiences"
						slug={audience.slug}
					/>
				</section>
			)}

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Screens</h2>
				<CaptureBrowser
					pathOf={(screen, variant) =>
						`audiences/${audience.slug}/${screen.id}/${variant.id}`
					}
					screens={audience.screens}
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute('/libs/native-ui/audiences/$audience')({
	component: Page,
})
