import { createFileRoute } from '@tanstack/react-router'

import { MarkdownDoc } from '@/components/docs/MarkdownDoc'
import { getBlueprintDoc } from '@/lib/skill-docs'

export const Route = createFileRoute('/libs/blueprint/')({
	component: Page,
})

function Page() {
	const skill = getBlueprintDoc('SKILL')

	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/blueprint
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					How a project's blueprint/ is written: the Docs of what the product
					does, its rule ids, the Board it is built from and the Design.
				</p>
			</div>

			<div className="rounded-lg border border-border bg-card p-6">
				<p className="font-display font-semibold">Install into your repo</p>
				<p className="mt-2 text-muted-foreground text-sm">
					turystack create installs it as turystack-blueprint; npx
					@turystack/cli skills adds it to an existing repo.
				</p>
			</div>

			{skill && <MarkdownDoc content={skill.content} />}
		</div>
	)
}
