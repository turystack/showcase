import { createFileRoute } from '@tanstack/react-router'

import { MarkdownDoc } from '@/components/docs/MarkdownDoc'
import { getUxPatternDoc } from '@/lib/skill-docs'

export const Route = createFileRoute('/libs/ux-pattern/$section')({
	component: Page,
})

function Page() {
	const { section } = Route.useParams()
	const doc = getUxPatternDoc(section)

	if (!doc) {
		return <p className="text-muted-foreground">Section not found: {section}</p>
	}

	return (
		<MarkdownDoc
			assetBase="/examples/ux-pattern"
			content={doc.content}
		/>
	)
}
