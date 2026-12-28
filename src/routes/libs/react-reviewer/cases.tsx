import { createFileRoute } from '@tanstack/react-router'

import casesLight from '@/assets/react-reviewer/cases.png'
import casesDark from '@/assets/react-reviewer/cases-dark.png'
import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import { ThemedCapture } from '@/components/docs/ThemedCapture'

export const Route = createFileRoute('/libs/react-reviewer/cases')({
	component: Page,
})

const controls = [
	{
		description:
			'How many wait for an answer on this screen. The button is there only in a project with cases',
		name: 'Test cases',
		type: 'bar',
	},
	{
		description:
			'The cases of the open screen, or of every feature, each with what still waits. There when other screens have cases',
		name: 'This screen · Whole project',
		type: 'list',
	},
	{
		description:
			'Press a case with an arrow: it goes to the screen in that situation, and the list comes back with the case outlined',
		name: 'Open',
		type: 'case',
	},
	{
		description:
			'The answer, one case at a time. Wrong asks what is wrong. It can change at any time',
		name: 'Right · Wrong',
		type: 'case',
	},
	{
		description: "What nobody wrote down, in the person's own words",
		name: 'Add a missing case',
		type: 'list',
	},
	{
		description:
			'The rules every screen follows, such as loading, empty and error. To be read: they ask for no answer and are not counted',
		name: 'Covered by default',
		type: 'list',
	},
]

/** Read from `CaseSchema` and `CaseFileSchema` in `src/case-schema.ts`. */
const fields = [
	{
		description:
			'The name of the feature, for the whole file, and the app of its screens. Without app, the cases go for any app',
		name: 'feature · app',
		type: 'string',
	},
	{
		description:
			'Unique in the file, and stable: it is how an answer finds its case',
		name: 'id',
		type: 'string',
	},
	{
		description: 'The action or the part of the screen it is listed under',
		name: 'group',
		type: 'string',
	},
	{
		description: 'The situation, and what happens. Shown one above the other',
		name: 'given · then',
		type: 'string',
	},
	{
		description:
			'The screen. /orders/:id is any order, and what comes after ? does not count',
		name: 'path',
		type: 'string',
	},
	{
		description:
			'The address of the situation. Without it the case leads nowhere',
		name: 'open',
		type: 'string, optional',
	},
	{
		description:
			'A decision asks for an answer. A default is a rule every screen follows',
		name: 'kind',
		type: 'decision | default',
	},
	{
		description: 'Ids of the documentation the case comes from',
		name: 'covers',
		type: 'string[], optional',
	},
	{
		description: 'The answer. Written by the bar',
		name: 'status · answered_at',
		type: 'pending | right | wrong · string | null',
	},
	{
		description:
			'The last answer, who gave it and the text it was given to. When the text changes, the case asks again',
		name: 'last_answer',
		type: 'object | null',
	},
	{
		description: 'What is wrong with it, and what was answered back',
		name: 'messages',
		type: '{ author, created_by, text }[]',
	},
	{
		description: 'A person, in a missing case added on the bar',
		name: 'author',
		type: 'agent | person',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Test cases
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					What a screen does, one short sentence per situation, for a person to
					answer next to the screen before the tests are written.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">On the bar</h2>
				<ThemedCapture
					alt="The test cases of the orders screen: one answered Right, one answered Wrong with the reason, and three waiting"
					caption="The situation, and under it what happens."
					dark={casesDark}
					light={casesLight}
				/>
				<PropsTable props={controls} />
				<p className="max-w-3xl text-muted-foreground">
					There is no way to answer them all at once: reading each one is the
					point. When the text of a case changes after the answer, it asks again
					on its own and shows what had been answered. Pressing the page closes
					the list, and an answer being written is there when it opens again.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The file</h2>
				<p className="max-w-3xl text-muted-foreground">
					One JSON file per feature in .review/cases/, or in the folder of the
					cases option. The bar writes the answers in the same file, and puts
					each value on a line of its own: two people who answer different cases
					never conflict.
				</p>
				<CodeBlock
					code={`{
  "version": 1,
  "feature": "Orders",
  "app": "shop",
  "cases": [
    {
      "id": "refund-partial",
      "group": "Refund",
      "given": "Part of the order was already refunded",
      "then": "Only what is left can be refunded",
      "path": "/orders/:id",
      "open": "/orders/8?panel=refund",
      "kind": "decision",
      "covers": [
        "ORD-12"
      ]
    }
  ]
}`}
					language="json"
				/>
				<PropsTable props={fields} />
				<p className="max-w-3xl text-muted-foreground">
					A file or a case with an error shows in the list, with its name and
					the reason, and the others go on working.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					How an agent works with them
				</h2>
				<ol className="max-w-3xl list-decimal space-y-2 pl-5 text-muted-foreground">
					<li>
						Write one case per product decision, in the language of the project
						and with the words on the screen. Only what is true on it now.
					</li>
					<li>
						Leave out status, messages, answered_at, last_answer and author:
						they belong to the bar.
					</li>
					<li>
						In a wrong one, the reason is in the last of its messages. Change
						the text of the case and it asks again by itself. If the screen was
						the one wrong, fix it, add a message as agent and set the status to
						pending.
					</li>
					<li>
						A case with author person and an empty then is a missing one, with
						the text in given. Write both, and it goes back to be answered.
					</li>
					<li>
						Turn the right ones into tests, at the cheapest level that proves
						each one. The default ones become tests without waiting.
					</li>
				</ol>
				<CodeBlock
					code={`import { type CaseFile, CaseFileSchema } from '@turystack/react-reviewer/record'

const { cases }: CaseFile = CaseFileSchema.parse(JSON.parse(text))
const approved = cases.filter(({ kind, status }) => kind === 'decision' && status === 'right')`}
					language="ts"
				/>
				<p className="max-w-3xl text-muted-foreground">
					Someone may be answering at the same time: read the file again right
					before saving, and never write back an old copy. Answering right is a
					person's decision.
				</p>
			</section>
		</div>
	)
}
