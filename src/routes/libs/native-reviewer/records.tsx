import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/native-reviewer/records')({
	component: Page,
})

const fields = [
	{
		description: 'The app, the platform and the screen: shop://ios/orders',
		name: 'url',
		type: 'string',
	},
	{
		description:
			'By testId and position: [testId="orders"] > Item:nth-of-type(2)',
		name: 'element.selector',
		type: 'string',
	},
	{
		description:
			'The file that declares the component. Missing when it cannot be told',
		name: 'component_files',
		type: 'object',
	},
	{
		description: 'Always empty',
		name: 'scroll',
		type: 'object',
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
					Each mark is a JSON file and two images in .review/, for an agent to
					resolve.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What changes from the web
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The fields and the way to resolve them are those of{' '}
					<Link
						className="text-lib underline underline-offset-4"
						to="/libs/react-reviewer/records"
					>
						react-reviewer
					</Link>
					. These carry what an app has instead of a page.
				</p>
				<PropsTable props={fields} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">An example</h2>
				<p className="max-w-3xl text-muted-foreground">
					Part of the record of a row in a list.
				</p>
				<CodeBlock
					code={`{
  "number": 3,
  "status": "open",
  "scope": { "type": "here" },
  "comment": "The price should line up with the title",
  "url": "shop://ios/orders",
  "page_title": "Orders",
  "element": {
    "role": "button",
    "selector": "[testId=\\"orders.row.1038\\"]",
    "inside_dialog": null
  },
  "components": ["TuryListRow", "TuryList", "TuryPage", "OrdersPage"],
  "component_files": {
    "OrdersPage": "ios/Shop/Orders.swift"
  },
  "screenshots": {
    "screen": "20261229-135008-1877-screen.png",
    "crop": "20261229-135008-1877-crop.png"
  }
}`}
					language="json"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The path of a screen
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The path comes from the screen's name in the code: OrderDetailsPage is
					/order-details on both platforms.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Test cases</h2>
				<p className="max-w-3xl text-muted-foreground">
					One{' '}
					<Link
						className="text-lib underline underline-offset-4"
						to="/libs/react-reviewer/cases"
					>
						test case
					</Link>{' '}
					serves both platforms. Its open address does nothing here: go to the
					screen, then open the cases.
				</p>
			</section>
		</div>
	)
}
