import { createFileRoute } from '@tanstack/react-router'

import checkLight from '@/assets/react-reviewer/check.png'
import checkDark from '@/assets/react-reviewer/check-dark.png'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import { ThemedCapture } from '@/components/docs/ThemedCapture'

export const Route = createFileRoute('/libs/react-reviewer/records')({
	component: Page,
})

const listing = [
	{
		description:
			'Goes to its place, on this page or another. The list stays open, on the side that leaves the place in sight',
		name: 'Press a card',
		type: 'mark',
	},
	{
		description:
			'The conversation and what was done. A card where the agent asked something opens by itself',
		name: 'Arrow',
		type: 'mark',
	},
	{
		description: 'Before and after, to approve or reopen',
		name: 'Check',
		type: 'resolved',
	},
	{
		description:
			'By number, by who made it or by words: of the comment, the conversation or the screen',
		name: 'Search',
		type: 'list',
	},
	{
		description: 'How the mark stands, each with its count',
		name: 'Open · To check · Approved · All',
		type: 'list',
	},
	{
		description:
			'Closes the list, and so does Esc. The page gets the press too, and nothing being written is lost',
		name: 'Press the page',
		type: 'list',
	},
]

/** Read from the section "How an agent solves a conflict" of the README. */
const rules = [
	{
		description: 'The ones of both sides, each once, by date',
		name: 'messages',
		type: 'both',
	},
	{
		description:
			'Reopened wins over approved, and wrong wins over right: someone still sees a problem',
		name: 'status',
		type: 'one',
	},
	{
		description:
			'With two texts, the agent asks the person which one goes. It never chooses, and never joins them',
		name: 'comment · scope · given · then',
		type: 'ask',
	},
	{
		description: 'Either one: the bar settles it',
		name: 'number',
		type: 'any',
	},
	{
		description: 'Deleted on one side and changed on the other: it stays',
		name: 'A mark',
		type: 'keep',
	},
]

const commands = [
	{
		description:
			'Turns the records of earlier versions, one list per round, into a file per mark, with the screenshots in WebP. It compares the two folders before it swaps them, and keeps the old one',
		name: 'convert [folder]',
		type: 'once',
	},
	{
		description:
			'Deletes the screenshots of a closed round where every mark was approved. The records stay',
		name: 'drop-screenshots <round>',
		type: 'when you decide',
	},
	{
		description: 'Does everything but change the folder',
		name: '--dry-run',
		type: 'both',
	},
]

/** Read from `MarkSchema` in `src/schema.ts`. */
const fields = [
	{
		description:
			'The name of its file. What tells two marks apart, and never changes',
		name: 'id',
		type: 'string',
	},
	{
		description:
			'For people to talk about it. It may change once, after a merge',
		name: 'number',
		type: 'number',
	},
	{
		description: 'Where the mark is in its life',
		name: 'status',
		type: 'open | resolved | approved | reopened',
	},
	{
		description:
			'Only here, everywhere the component is used, or the whole product',
		name: 'scope',
		type: 'here | component | general',
	},
	{
		description: 'The request',
		name: 'comment',
		type: 'string',
	},
	{
		description:
			'Who made it, by the name in git, and when. An e-mail is never read or saved',
		name: 'created_by · created_at',
		type: 'string',
	},
	{
		description:
			'Where the screen was, and how: address, scroll, size, theme and language',
		name: 'url · page_title · scroll · screen',
		type: 'string · object',
	},
	{
		description: 'Mode (element, area or page) and position',
		name: 'mark',
		type: 'object | null in a general note',
	},
	{
		description: 'Role, name, nearby texts, selector, and the dialog it was in',
		name: 'element',
		type: 'object | null',
	},
	{
		description:
			'The components from smallest to largest, and the file of each',
		name: 'components · component_files',
		type: 'string[] · object',
	},
	{
		description: 'Only in a mark made inside a page that frames the app',
		name: 'design',
		type: '{ url, scenarios, session }',
	},
	{
		description: 'File names in the round folder. Null when there is none',
		name: 'screenshots',
		type: '{ screen, crop }',
	},
	{
		description: 'The conversation about the mark',
		name: 'messages',
		type: '{ author, created_by, text }[]',
	},
	{
		description: 'What was done, and earlier attempts when it was reopened',
		name: 'resolution · previous_resolutions',
		type: 'object | null · object[]',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Records
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Every mark in one list, what each one leaves on disk, and how an agent
					reads and resolves it.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The list</h2>
				<PropsTable props={listing} />
				<p className="max-w-3xl text-muted-foreground">
					Marks are grouped by screen, starting with the open one. A mark of the
					whole page has no number on the page: it is only in the list.
				</p>
				<ThemedCapture
					alt="Before and after of a resolved mark side by side, with what was done and the buttons to reopen or approve"
					caption="Check, on a resolved mark."
					dark={checkDark}
					light={checkLight}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">A round</h2>
				<p className="max-w-3xl text-muted-foreground">
					A file for each mark, so two people who mark at the same time never
					write to the same one. A round belongs to who started it, and Done
					closes only yours.
				</p>
				<CodeBlock
					code={`.review/
  2026-12-22-round-1-k3f9/
    round.json
    20261222-140211-a07c.json          a mark
    20261222-140211-a07c-screen.webp   the screen, with the mark outlined
    20261222-140211-a07c-crop.webp     only the marked part
    20261222-140211-a07c-after.webp    added by whoever resolves it`}
					language="bash"
				/>
				<PropsTable props={fields} />
				<p className="max-w-3xl text-muted-foreground">
					RoundSchema is round.json and MarkSchema is one mark. Both keep extra
					keys. Rounds of earlier versions, with every mark in one review.json,
					still open.
				</p>
				<CodeBlock
					code={`import { type Mark, MarkSchema } from '@turystack/react-reviewer/record'

const mark: Mark = MarkSchema.parse(JSON.parse(text))`}
					language="ts"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					How an agent reads and resolves
				</h2>
				<ol className="max-w-3xl list-decimal space-y-2 pl-5 text-muted-foreground">
					<li>
						Read the rounds with finished_at filled in, and work on the marks
						that are open or reopened. In a reopened one, what is missing is in
						the last of its messages.
					</li>
					<li>
						Start with the general ones: one of them may resolve several others.
					</li>
					<li>
						Look at the screenshots, and use component_files to reach the code.
						When the scope is a component, change the component.
					</li>
					<li>
						Save a screenshot of each screen you touched in the round's folder,
						named after the id of the mark.
					</li>
					<li>
						Change only the status and the resolution, in the file of that mark.
					</li>
					<li>
						Something unclear? Leave the mark open and add a message as agent.
						The answer comes in the same place.
					</li>
				</ol>
				<CodeBlock
					code={`{
  "status": "resolved",
  "resolution": {
    "summary": "The badge is the same green on Orders and in the order panel.",
    "resolved_at": "2026-12-22T15:10:00Z",
    "screens": [
      {
        "title": "Orders",
        "url": "http://…/orders",
        "screenshot": "20261222-140211-a07c-after.webp"
      }
    ]
  }
}`}
					language="json"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Someone may be marking at the same time: read the file again right
					before saving, and never write back an old copy. Approving is a
					person's decision.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Working together</h2>
				<p className="max-w-3xl text-muted-foreground">
					Commit .review/ with the code, and merge as usual. Git asks for help
					only when two people changed the same mark or the same test case. The
					bar goes on meanwhile: it says which file is in conflict, and what is
					in it comes back once it is solved. An agent solves it by these rules.
				</p>
				<PropsTable props={rules} />
				<p className="max-w-3xl text-muted-foreground">
					Two people may give the same number to their marks before they merge.
					The oldest keeps it and the others take the next free ones, by
					themselves, a moment after the merge. Every computer gets to the same
					numbers.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Commands</h2>
				<CodeBlock
					code="pnpm react-reviewer convert --dry-run"
					language="bash"
				/>
				<PropsTable props={commands} />
			</section>
		</div>
	)
}
