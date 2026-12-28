import { createFileRoute, Link } from '@tanstack/react-router'
import {
	AlertTriangleIcon,
	CodeIcon,
	FileCodeIcon,
	GlobeIcon,
	HashIcon,
	LayersIcon,
	PackageIcon,
	ServerIcon,
	SmartphoneIcon,
	TypeIcon,
} from '@turystack/react-icons'
import {
	Badge,
	Card,
	Collapsible,
	SegmentedControl,
	Slider,
	Table,
} from '@turystack/react-ui'
import { useState } from 'react'

import {
	type Capability,
	CapabilityGrid,
	CodeBlock,
	ComponentPreview,
	PipelineFlow,
} from '@/components/docs'
import {
	type NativeLocaleTag,
	type NativeWords,
	nativeCountedLabels,
	nativeCoverage,
	nativeErrorWords,
	nativeExtraCount,
	nativeLabelGroups,
	nativeLabels,
	nativeLocales,
	nativeValueCount,
	type PluralForm,
} from '@/data/native-i18n'

export const Route = createFileRoute('/libs/native-i18n/')({
	component: Page,
})

const ICON = 18

const capabilities: Capability[] = [
	{
		detail: `${nativeLabels.length} labels in ${nativeLabelGroups.length} groups, react-i18n's own paths`,
		icon: <TypeIcon size={ICON} />,
		title: 'Typed labels',
		to: '/libs/native-i18n/labels',
	},
	{
		detail: 'One form per CLDR category, an exact 0 when it reads apart',
		icon: <HashIcon size={ICON} />,
		title: 'Counted texts',
	},
	{
		detail: `${nativeErrorWords.length} library error codes turned into words, as useErrorText`,
		icon: <AlertTriangleIcon size={ICON} />,
		title: 'Error text',
		to: '/libs/native-i18n/error-text',
	},
	{
		detail: 'en, pt, es, fr and de: fr-CA reads fr, any other English',
		icon: <GlobeIcon size={ICON} />,
		title: `${nativeLocales.length} languages`,
	},
	{
		detail: "The app's words first, then the package's, by any key",
		icon: <LayersIcon size={ICON} />,
		title: 'TuryWords',
	},
	{
		detail: 'A test fails when a file differs from react-i18n',
		icon: <CodeIcon size={ICON} />,
		title: 'Divergence check',
		to: '/libs/native-i18n/generator',
	},
]

/** Counts that land on different forms: 0 exact, 1 one, 1 000 000 many in pt, es and fr. */
const SAMPLE_COUNTS = [
	0,
	1,
	2,
	5,
	21,
	1000,
	1000000,
]

/** The Swift and Kotlin call of each counted label, as the generated code names it. */
const ACCESSORS: Record<string, string> = {
	'bulkActions.selected': 'messages.bulkActions.selected',
	'notifications.trigger': 'messages.notifications.trigger',
	'transfer.previewRows': 'messages.transfer.previewRows',
	'transfer.previewWarnings': 'messages.transfer.previewWarnings',
}

/**
 * What TuryPlural does: the exact form of the count, else its CLDR category's,
 * else `other`; then the count written for the locale. Intl reads the same
 * CLDR rules iOS and android.icu do.
 */
function countedText(
	forms: Partial<Record<PluralForm, string>>,
	tag: NativeLocaleTag,
	count: number,
): {
	form: string
	text: string
} {
	const category = new Intl.PluralRules(tag).select(count) as PluralForm
	const exact = count === 0 && forms.zero !== undefined
	const form = exact ? 'exact 0' : forms[category] ? category : 'other'
	const format = exact ? forms.zero : (forms[category] ?? forms.other)
	return {
		form,
		text: (format ?? '').replaceAll(
			'%1$lld',
			new Intl.NumberFormat(tag).format(count),
		),
	}
}

const retry = nativeLabels.find((label) => label.key === 'common.retry')
const forbidden = nativeErrorWords.find(
	(entry) => entry.key === 'access.errors.forbidden',
)

function fixedWords(
	words: NativeWords | undefined,
	tag: NativeLocaleTag,
): string {
	const locale = nativeLocales.find((entry) => entry.tag === tag)
	return (locale && words?.[locale.word]) ?? ''
}

type DemoRow = {
	call: string
	form?: string
	key: string
	text: string
}

function LiveDemo() {
	const [tag, setTag] = useState<NativeLocaleTag>('pt-BR')
	const [index, setIndex] = useState(1)
	const count = SAMPLE_COUNTS[index] ?? 0
	const written = new Intl.NumberFormat(tag).format(count)

	const rows: DemoRow[] = [
		...nativeCountedLabels.map((label) => {
			const { form, text } = countedText(label.forms[tag], tag, count)
			return {
				call: `${ACCESSORS[label.key] ?? label.key}(${count})`,
				form,
				key: label.key,
				text,
			}
		}),
		{
			call: 'messages.common.retry',
			key: 'common.retry',
			text: fixedWords(retry, tag),
		},
		{
			call: 'errorText(error) // access.forbidden',
			key: 'access.forbidden',
			text: fixedWords(forbidden, tag),
		},
	]

	return (
		<div className="w-full max-w-3xl space-y-6">
			<div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:items-end">
				<div className="space-y-2">
					<p className="font-medium text-sm">Locale</p>
					<SegmentedControl
						ariaLabel="Locale"
						onChange={(value) => setTag(value as NativeLocaleTag)}
						optionLabel="label"
						options={[
							...nativeLocales,
						]}
						optionValue="tag"
						value={tag}
					/>
				</div>
				<div className="space-y-2">
					<p className="font-medium text-sm">
						Count{' '}
						<span className="text-muted-foreground tabular-nums">
							{written}
						</span>
					</p>
					<Slider
						ariaLabel="Count"
						formatValue={(value) => String(SAMPLE_COUNTS[value] ?? value)}
						max={SAMPLE_COUNTS.length - 1}
						mode="single"
						onValueChange={setIndex}
						orientation="horizontal"
						value={index}
					/>
				</div>
			</div>

			<Table
				columns={[
					{
						key: 'call',
						label: 'Call',
						selector: (row) => (
							<code className="font-mono text-xs">{row.call}</code>
						),
						width: 300,
					},
					{
						key: 'text',
						label: 'Returns',
						selector: (row) => (
							<span data-testid={`native-i18n-demo-${row.key}`}>
								{row.text}
							</span>
						),
						width: 280,
					},
					{
						align: 'right',
						key: 'form',
						label: 'Form',
						selector: (row) =>
							row.form ? (
								<Badge
									size="sm"
									variant={row.form === 'other' ? 'secondary' : 'info'}
								>
									{row.form}
								</Badge>
							) : (
								<span className="text-muted-foreground text-xs">fixed</span>
							),
						width: 100,
					},
				]}
				density="compact"
				itemKey="key"
				items={rows}
			/>
		</div>
	)
}

/** The four shapes of a key, and the member each becomes on both platforms. */
const interfaceRows = [
	{
		key: 'common.retry',
		kind: 'Text',
		kotlin: 'messages.common.retry',
		swift: 'messages.common.retry',
	},
	{
		key: 'common.copyValue',
		kind: 'Format',
		kotlin: 'messages.common.copyValue(label)',
		swift: 'messages.common.copyValue(label)',
	},
	{
		key: 'carousel.slide',
		kind: 'Format, two args',
		kotlin: 'messages.carousel.slide(i, n)',
		swift: 'messages.carousel.slide(index: i, total: n)',
	},
	{
		key: 'transfer.previewRows',
		kind: 'Counted',
		kotlin: 'messages.transfer.previewRows(rows)',
		swift: 'messages.transfer.previewRows(rows)',
	},
	{
		key: 'access.forbidden',
		kind: 'Error code',
		kotlin: 'errorText(error)',
		swift: 'errorText(error)',
	},
	{
		key: 'order.enums.…',
		kind: "App's own key",
		kotlin: 'TuryWords.current(key)',
		swift: 'TuryWords.current(key)',
	},
]

const usageTabs = [
	{
		code: `import NativeUI

struct DocumentsView: View {
    @Environment(\\.turyMessages) private var messages
    @Environment(\\.turyErrorText) private var errorText

    var body: some View {
        Text(messages.transfer.previewRows(rows))
    }
}`,
		label: 'iOS · Swift',
		language: 'swift',
	},
	{
		code: `@Composable
fun DocumentsScreen(rows: Int) {
    val messages = TuryTheme.messages
    val errorText = TuryTheme.errorText
    Text(messages.transfer.previewRows(rows))
}`,
		label: 'Android · Kotlin',
		language: 'kotlin',
	},
]

function Page() {
	return (
		<div className="space-y-12">
			<header>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/native-i18n
				</h1>
				<div className="mt-3 max-w-3xl space-y-2 text-lg text-muted-foreground">
					<p>
						react-i18n's words, generated for SwiftUI and Compose: typed labels,
						plural forms and error text.
					</p>
					<p>
						Nobody types a word twice.{' '}
						<Link
							className="text-lib hover:underline"
							to="/libs/native-ui"
						>
							@turystack/native-ui
						</Link>{' '}
						depends on it and re-exports it.
					</p>
				</div>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Try it</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					The shipped catalogue, read live. Switch the locale, move the count:
					each row is what the native call returns.
				</p>
				<ComponentPreview title="Generated labels, as an app reads them">
					<LiveDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What it gives</h2>
				<CapabilityGrid capabilities={capabilities} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Key → accessor</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A dictionary key becomes a typed member, the same name on both
					platforms.
				</p>
				<Table
					columns={[
						{
							key: 'kind',
							label: 'Kind',
							width: 120,
						},
						{
							key: 'key',
							label: 'Key',
							selector: (row) => (
								<code className="font-mono text-xs">{row.key}</code>
							),
							width: 170,
						},
						{
							key: 'swift',
							label: 'Swift',
							selector: (row) => (
								<code className="font-mono text-xs">{row.swift}</code>
							),
							width: 260,
						},
						{
							key: 'kotlin',
							label: 'Kotlin',
							selector: (row) => (
								<code className="font-mono text-xs">{row.kotlin}</code>
							),
							width: 260,
						},
					]}
					density="compact"
					itemKey="key"
					items={interfaceRows}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">How it is made</h2>
				<PipelineFlow
					engine={{
						detail: 'One run writes both platforms; --check fails on drift',
						icon: <ServerIcon size={ICON} />,
						items: [
							'pnpm generate',
							'pnpm check:generated',
						],
						title: 'generate.mjs',
					}}
					inputs={[
						{
							detail: 'The web words, the only source',
							icon: <FileCodeIcon size={ICON} />,
							items: [
								'component-messages.<locale>.ts',
								'library-error-messages.<locale>.ts',
							],
							title: 'react-i18n',
						},
						{
							detail: `What native reads, plus ${nativeExtraCount} native-only keys`,
							icon: <FileCodeIcon size={ICON} />,
							items: [
								'keys.json',
								'extra-labels.<locale>.json',
							],
							title: 'native-i18n',
						},
					]}
					outputs={[
						{
							detail: 'Swift package NativeI18n, iOS 18',
							icon: <SmartphoneIcon size={ICON} />,
							items: [
								'Localizable.xcstrings',
								'TuryMessages.swift',
							],
							title: 'iOS',
						},
						{
							detail: 'Gradle module nativei18n',
							icon: <PackageIcon size={ICON} />,
							items: [
								'values-*/tury_labels.xml',
								'TuryMessages.kt',
							],
							title: 'Android',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Coverage</h2>
				<p className="max-w-3xl text-muted-foreground text-sm">
					Counted from the catalogue that ships. A language missing a word fails
					the generation.
				</p>
				<Table
					columns={[
						{
							key: 'label',
							label: 'Locale',
							selector: (row) => (
								<code className="font-mono text-xs">{row.label}</code>
							),
						},
						{
							align: 'right',
							key: 'groups',
							label: 'Groups',
							selector: () => nativeLabelGroups.length,
						},
						{
							align: 'right',
							key: 'labels',
							label: 'Labels',
							selector: () => nativeLabels.length,
						},
						{
							align: 'right',
							key: 'counted',
							label: 'Counted',
						},
						{
							align: 'right',
							key: 'values',
							label: 'Lookup values',
							selector: () => nativeValueCount,
						},
						{
							align: 'right',
							key: 'errors',
							label: 'Error codes',
							selector: () => nativeErrorWords.length,
						},
						{
							align: 'right',
							key: 'complete',
							label: 'Complete',
							selector: (row) => (
								<Badge
									size="sm"
									variant={row.complete === row.entries ? 'success' : 'warning'}
								>
									{row.complete} / {row.entries}
								</Badge>
							),
						},
					]}
					density="compact"
					itemKey="tag"
					items={nativeCoverage}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In an app</h2>
				<div className="grid gap-3 md:grid-cols-3">
					{[
						{
							detail: 'native-ui brings it; a product rarely adds it',
							title: '1. Comes with native-ui',
						},
						{
							detail: "TuryProvider serves both, in TuryFormat's locale",
							title: '2. One provider',
						},
						{
							detail: 'A view reads messages and errorText from it',
							title: '3. Read in place',
						},
					].map((step) => (
						<Card
							key={step.title}
							size="sm"
						>
							<Card.Header>
								<Card.Title>{step.title}</Card.Title>
								<Card.Description>{step.detail}</Card.Description>
							</Card.Header>
						</Card>
					))}
				</div>
				<Collapsible>
					<Collapsible.Trigger indicator>
						Show the Swift and Kotlin code
					</Collapsible.Trigger>
					<Collapsible.Panel>
						<div className="pt-3">
							<CodeBlock tabs={usageTabs} />
						</div>
					</Collapsible.Panel>
				</Collapsible>
			</section>
		</div>
	)
}
