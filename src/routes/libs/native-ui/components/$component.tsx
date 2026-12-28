import { createFileRoute, Link } from '@tanstack/react-router'
import {
	type CaptureVariant,
	type ComponentContract,
	captureSectionTitle,
	captureVariants,
	componentGroups,
	componentSlug,
	components,
	type PropContract,
} from '@turystack/native-ui/contract'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { CaptureBrowser, NativeDemo } from '@/components/docs/NativeCaptures'
import { demoCapture } from '@/lib/native-captures'

export const Route = createFileRoute('/libs/native-ui/components/$component')({
	component: Page,
})

const platformNames = {
	android: 'Android',
	ios: 'iOS',
}

function NativePropsTable({ props }: { props: readonly PropContract[] }) {
	return (
		<div className="overflow-x-auto rounded-lg border border-border">
			<table className="w-full min-w-[48rem] text-sm">
				<thead>
					<tr className="border-border border-b bg-muted/50 text-left">
						<th className="px-4 py-3 font-medium text-muted-foreground">
							Prop
						</th>
						<th className="px-4 py-3 font-medium text-muted-foreground">
							Type
						</th>
						<th className="px-4 py-3 font-medium text-muted-foreground">
							Default
						</th>
						<th className="px-4 py-3 font-medium text-muted-foreground">
							Description
						</th>
					</tr>
				</thead>
				<tbody>
					{props.length === 0 && (
						<tr>
							<td
								className="px-4 py-5 text-center text-muted-foreground"
								colSpan={4}
							>
								No props.
							</td>
						</tr>
					)}
					{props.map((prop, index) => (
						<tr
							className={
								index < props.length - 1
									? 'border-border border-b align-top'
									: 'align-top'
							}
							key={prop.name}
						>
							<td className="px-4 py-3">
								<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-foreground text-xs">
									{prop.name}
								</code>
								{prop.required && (
									<span className="ml-1.5 text-red-500 text-xs">*</span>
								)}
							</td>
							<td className="px-4 py-3">
								<code className="rounded-lg bg-muted px-1.5 py-0.5 text-lib text-xs">
									{prop.type}
								</code>
							</td>
							<td className="px-4 py-3 text-muted-foreground">
								{prop.default ? (
									<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
										{prop.default}
									</code>
								) : (
									'—'
								)}
							</td>
							<td className="px-4 py-3 text-muted-foreground">
								<p>{prop.description}</p>
								{prop.ios && (
									<p className="mt-1 text-xs">
										<span className="font-medium text-foreground">iOS</span>{' '}
										{prop.ios}
									</p>
								)}
								{prop.android && (
									<p className="mt-1 text-xs">
										<span className="font-medium text-foreground">Android</span>{' '}
										{prop.android}
									</p>
								)}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

/** Sections are titled in the plural where a prop has many cases. */
/**
 * The description of the prop a section's stills set, from the component's
 * props or, for a part's stills, the part's. A field of an object prop
 * (`value.tone`) reads its prop's, naming the field. A section that sets
 * more than one prop (States, a part's) has none.
 */
function sectionDescription(
	contract: ComponentContract,
	cases: readonly CaptureVariant[],
) {
	const names = new Set(cases.map((variant) => variant.prop?.name))
	const first = cases[0]

	if (names.size !== 1 || !first?.prop) {
		return undefined
	}

	const [base] = first.prop.name.split('.')
	const props = first.part
		? contract.parts?.find((part) => part.name === first.part)?.props
		: contract.props
	const prop = props?.find((entry) => entry.name === base)

	if (!prop) {
		return undefined
	}

	return first.prop.name === base
		? prop.description
		: `Sets ${first.prop.name}. ${prop.description}`
}

/**
 * The stills in sections, one per group of the contract (Default, Variants,
 * Sizes, States…). Default stays even beside a demo:
 * for a component with no other group it is the only still there is.
 */
function captureSections(contract: ComponentContract) {
	const variants = captureVariants(contract)
	const groups = Array.from(new Set(variants.map((variant) => variant.group)))

	return groups.map((group) => {
		const cases = variants.filter((variant) => variant.group === group)
		// A prop's section reads the prop's description; States mixes props.
		const description =
			group === 'States' ? undefined : sectionDescription(contract, cases)

		return {
			description,
			group,
			// The contract's heading, so the example apps title their slides alike.
			title: captureSectionTitle(group),
			variants: cases,
		}
	})
}

function Page() {
	const { component: slug } = Route.useParams()
	const contract = components.find(
		(item) => item.name.toLowerCase() === slug.toLowerCase(),
	)

	if (!contract) {
		return (
			<div className="space-y-3">
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Component not found
				</h1>
				<p className="text-muted-foreground">
					The contract has no component with this name.{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/native-ui/components"
					>
						See all components
					</Link>
				</p>
			</div>
		)
	}

	// Demo only when a recording exists on some platform; an empty "Capture
	// pending" pair would sit above the stills that do exist.
	const hasDemo = (
		[
			'ios',
			'android',
		] as const
	).some(
		(platform) =>
			demoCapture('components', componentSlug(contract.name), platform).url,
	)

	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					{componentGroups.find((group) => group.id === contract.group)?.title}
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					{contract.name}
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					{contract.summary}
				</p>
			</div>

			{hasDemo && (
				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">Demo</h2>
					<NativeDemo
						scope="components"
						slug={componentSlug(contract.name)}
					/>
				</section>
			)}

			{captureSections(contract).map((section) => (
				<section
					className="space-y-4"
					key={section.group}
				>
					<h2 className="font-display font-semibold text-xl">
						{section.title}
					</h2>
					{section.description && (
						<p className="max-w-prose text-muted-foreground text-sm">
							{section.description}
						</p>
					)}
					<CaptureBrowser
						pathOf={(_, variant) =>
							`components/${componentSlug(contract.name)}/${variant.id}`
						}
						screens={[
							{
								// The section's paragraph says what the prop does; the strip under
								// the chips speaks only for a case with its own description.
								description: '',
								group: section.group,
								id: `${contract.name}-${section.group}`,
								name: section.title,
								variants: section.variants,
							},
						]}
					/>
				</section>
			))}

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					tabs={[
						{
							code: contract.usage.swift,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: contract.usage.kotlin,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<NativePropsTable props={contract.props} />
			</section>

			{contract.platformOnly?.map((api) => (
				<section
					className="space-y-4"
					key={api.name}
				>
					<div>
						<h2 className="font-display font-semibold text-xl">{api.name}</h2>
						<p className="mt-1 text-muted-foreground text-sm">
							{platformNames[api.platform]} only. {api.description}
						</p>
					</div>
					<CodeBlock
						tabs={[
							api.platform === 'ios'
								? {
										code: api.usage,
										label: 'iOS · Swift',
										language: 'swift',
									}
								: {
										code: api.usage,
										label: 'Android · Kotlin',
										language: 'kotlin',
									},
						]}
					/>
				</section>
			))}

			{contract.parts?.map((part) => (
				<section
					className="space-y-4"
					key={part.name}
				>
					<div>
						<h2 className="font-display font-semibold text-xl">
							{contract.name}.{part.name}
						</h2>
						<p className="mt-1 text-muted-foreground text-sm">{part.summary}</p>
					</div>
					<NativePropsTable props={part.props} />
				</section>
			))}
		</div>
	)
}
