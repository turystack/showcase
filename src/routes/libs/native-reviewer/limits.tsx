import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/libs/native-reviewer/limits')({
	component: Page,
})

const limits = [
	'A row written straight in a SwiftUI List, with no ForEach, has no name.',
	'Before iOS 26, what is inside a stack or a loop may have no name.',
	'It reads SwiftUI through debug APIs: a new iOS may need a fix here.',
	'A map or a video may come out blank in the screenshot.',
	'What a password field holds is never read.',
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Limits
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					What it cannot tell, and where it does not reach.
				</p>
			</div>
			<ul className="list-disc space-y-2 pl-5 text-muted-foreground">
				{limits.map((limit) => (
					<li key={limit}>{limit}</li>
				))}
			</ul>
		</div>
	)
}
