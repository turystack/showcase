import { createFileRoute, Link } from '@tanstack/react-router'

import { MarkdownDoc } from '@/components/docs/MarkdownDoc'
import { getCodeReviewDoc } from '@/lib/skill-docs'

export const Route = createFileRoute('/libs/code-review/')({
	component: Page,
})

function Page() {
	const skill = getCodeReviewDoc('SKILL')

	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/code-review
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					One reader who did not write the code, reporting only the defects it
					can prove. Ask for it, or{' '}
					<Link
						className="underline underline-offset-4"
						to="/libs/harness"
					>
						@turystack/harness
					</Link>{' '}
					calls it once per delivery.
				</p>
			</div>

			<div className="rounded-lg border border-border bg-card p-6">
				<p className="font-display font-semibold">Install into your repo</p>
				<p className="mt-2 text-muted-foreground text-sm">
					Not in the CLI yet — copy the code-review-skill folder into
					.claude/skills and/or .codex/skills.
				</p>
			</div>

			{skill && <MarkdownDoc content={skill.content} />}
		</div>
	)
}
