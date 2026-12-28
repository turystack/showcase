import { createFileRoute, Link } from '@tanstack/react-router'

import { MarkdownDoc } from '@/components/docs/MarkdownDoc'
import { getProductDiscoveryDoc } from '@/lib/skill-docs'

export const Route = createFileRoute('/libs/product-discovery/')({
	component: Page,
})

function Page() {
	const skill = getProductDiscoveryDoc('SKILL')

	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/product-discovery
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					It finds the problem under a request, its cause, and the cases that
					usually appear only while coding. Ask for it, or{' '}
					<Link
						className="underline underline-offset-4"
						to="/libs/harness"
					>
						@turystack/harness
					</Link>{' '}
					opens it on a new feature.
				</p>
			</div>

			<div className="rounded-lg border border-border bg-card p-6">
				<p className="font-display font-semibold">Install into your repo</p>
				<p className="mt-2 text-muted-foreground text-sm">
					turystack skills --claude --skills product-discovery
				</p>
			</div>

			{skill && <MarkdownDoc content={skill.content} />}
		</div>
	)
}
