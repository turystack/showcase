import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/native-i18n/texts')({
	component: Page,
})

const fields = [
	{
		description: 'A file, or a folder of .txt files',
		name: 'source',
		type: 'string',
	},
	{
		description: 'The String Catalog',
		name: 'ios',
		type: 'string',
	},
	{
		description: 'The words Android registers',
		name: 'android',
		type: 'string',
	},
	{
		description: "Words that name Apple's store or device, for Android",
		name: 'androidChanges',
		type: 'string',
	},
	{
		description: 'Where the keys are read: an unknown one is refused',
		name: 'code',
		type: 'array',
	},
]

const refused = [
	{
		description: 'Without a word in every language',
		name: 'A line',
		type: 'source',
	},
	{
		description: 'Written twice, or read by the code and never written',
		name: 'A key',
		type: 'source',
	},
	{
		description: 'Of a key that does not exist',
		name: 'An Android change',
		type: 'androidChanges',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Guide</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					The app's own texts
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Each text written once, for iOS and Android, in one file.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Write</h2>
				<p className="max-w-3xl text-muted-foreground">
					One text a line: the key, then its words in each language.
				</p>
				<CodeBlock
					code={`order.title|Order|Pedido
order.empty|No orders yet|Nenhum pedido ainda`}
					language="text"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Turn into files</h2>
				<CodeBlock
					code={`import { defineTexts, generateTexts, staleTexts } from '@turystack/native-i18n/texts'

const texts = defineTexts({
  languages: ['en', 'pt-BR'],
  tables: [{
    source: 'apps/customer/texts',
    ios: 'apps/customer/ios/CustomerApp/Localizable.xcstrings',
    android: 'apps/customer/android/src/main/resources/texts/customer.json',
  }],
})

generateTexts(root, texts)  // writes what changed
staleTexts(root, texts)     // what is out of date, for a check`}
					language="ts"
				/>
				<PropsTable props={fields} />
				<p className="max-w-3xl text-muted-foreground">
					With @turystack/native-config, its generate and check already run
					both.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What it refuses</h2>
				<PropsTable props={refused} />
			</section>
		</div>
	)
}
