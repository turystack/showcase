import { createFileRoute } from '@tanstack/react-router'

import { MarkdownDoc } from '@/components/docs/MarkdownDoc'
import { getUxPatternDoc } from '@/lib/skill-docs'

export const Route = createFileRoute('/libs/ux-pattern/')({
	component: Page,
})

function Page() {
	const skill = getUxPatternDoc('SKILL')

	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/ux-pattern
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					How each type of screen is laid out — web and native, with real
					screenshots.
				</p>
			</div>

			<div className="rounded-lg border border-border bg-card p-6">
				<p className="font-display font-semibold">Install into your repo</p>
				<p className="mt-2 text-muted-foreground text-sm">
					Not in the CLI yet — copy the ux-pattern-skill folder into
					.claude/skills and/or .codex/skills.
				</p>
			</div>

			{skill && (
				<MarkdownDoc
					assetBase="/examples/ux-pattern"
					content={skill.content}
				/>
			)}
		</div>
	)
}
