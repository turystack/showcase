import { createFileRoute } from '@tanstack/react-router'
import { RichText, richTextToPlainText } from '@turystack/react-ui'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from `react-ui/src/components/rich-text/rich-text.types.ts` and
 * the destructuring defaults in `rich-text.tsx`.
 */
const richTextProps = [
	{
		description: 'The Markdown to show, as RichTextInput delivers it.',
		name: 'value',
		required: true,
		type: 'string | null | undefined',
	},
	{
		default: '"md"',
		description: 'Text size; titles follow it.',
		name: 'size',
		type: '"sm" | "md"',
	},
	{
		default: '2',
		description: 'Outline level of the first title; the others follow it.',
		name: 'headingLevel',
		type: '1 | 2 | 3 | 4 | 5 | 6',
	},
	{
		description: 'Language of the text, when it is not the page’s.',
		name: 'lang',
		type: 'string',
	},
]

const POLICY = `## Exchange policy

You have **30 days** from delivery to exchange a product, *with the tag on*.

1. Open the order and choose **Exchange**.
2. Pack the product in its box:
   - with every part
   - with the invoice
3. Hand it in at any [collection point](https://example.com/points).

> Underwear and gift cards cannot be exchanged.

---

Questions? Write to [help@example.com](mailto:help@example.com).`

const PLAIN = `Opening hours
Monday to Friday, 9am to 6pm

1. Bring the receipt
2. Bring the product in its box`

const HOSTILE = `<img src=x onerror=alert(1)>
[Claim your prize](javascript:alert(1))`

const usageCode = `import { RichText, richTextToPlainText } from '@turystack/react-ui'

// What somebody wrote in a RichTextInput
<RichText value={shop.exchange_policy} />

// Inside a dialog, under its title: smaller, and one level down the outline
<RichText headingLevel={3} size="sm" value={shop.exchange_policy} />

// A text in another language than the page
<RichText lang="fr" value={product.description.fr} />

// Four lines of it in a card: the words, without the marks
<p className="line-clamp-4 whitespace-pre-line">
  {richTextToPlainText(product.description)}
</p>`

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Typography
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					RichText
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Shows a formatted text somebody wrote in a RichTextInput, without
					loading the editor.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={richTextProps} />
			</section>

			<SlotsSection slug="rich-text" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What it reads</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Paragraphs, titles of three levels, bold, italic, lists, quotes, links
					and dividers — the subset of Markdown the editor writes.
				</p>
				<ComponentPreview title="An exchange policy">
					<div className="w-full max-w-lg">
						<RichText
							headingLevel={3}
							value={POLICY}
						/>
					</div>
				</ComponentPreview>
				<ComponentPreview title="sm">
					<div className="w-full max-w-lg">
						<RichText
							headingLevel={3}
							size="sm"
							value={POLICY}
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A text from before the editor
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A plain text is already a valid value: its line breaks stay, and
					numbered lines read as a list with the numbers they had.
				</p>
				<ComponentPreview title="Plain text, line breaks kept">
					<div className="w-full max-w-lg">
						<RichText value={PLAIN} />
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Written by one person, read by another
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Nothing in the value becomes markup. HTML shows as text, and a link
					opens only a web page, an email or a phone number.
				</p>
				<ComponentPreview title="HTML and an unsafe link stay text">
					<div className="w-full max-w-lg">
						<RichText value={HOSTILE} />
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In a few lines</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						richTextToPlainText
					</code>{' '}
					gives the words without the marks, for a card or a search result.
				</p>
				<ComponentPreview title="The beginning of the policy, in a card">
					<p className="line-clamp-3 w-full max-w-sm whitespace-pre-line text-muted-foreground text-sm">
						{richTextToPlainText(POLICY)}
					</p>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute('/libs/react-ui/components/rich-text')({
	component: Page,
})
