import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/utils/')({
	component: Page,
})

const features = [
	'Read-only lists and objects in, a copy out',
	'No any and no cast: an unknown key fails the build',
	'Browser and Node, no dependency',
	'Tree-shakeable: only what you import ships',
]

const left = [
	{
		reason: 'units, fields and i18n own their rules.',
		what: 'Text, dates, money, phones',
	},
	{
		reason: 'Our own infrastructure failing is not handled in code.',
		what: 'retry, sleep',
	},
	{
		reason: 'They lose the type or hide what is tested.',
		what: 'get, set, merge, isEmpty',
	},
	{
		reason: 'No project has needed it.',
		what: 'throttle',
	},
	{
		reason: 'One native call already does it.',
		what: 'at(-1), includes, flat',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/utils
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The few list, object, number and control helpers every project
					repeats, with exact types.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'pnpm add @turystack/utils',
							label: 'pnpm',
						},
						{
							code: 'npm install @turystack/utils',
							label: 'npm',
						},
						{
							code: 'yarn add @turystack/utils',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/utils',
							label: 'bun',
						},
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					{features.map((feature) => (
						<li
							className="flex items-start gap-2"
							key={feature}
						>
							<span className="mt-1 text-lib">→</span>
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Quick usage</h2>
				<CodeBlock
					code={`import { keyBy, omit, sortBy } from '@turystack/utils'

const planBySlug = keyBy(plans, (plan) => plan.slug)
// Map<'free' | 'pro', Plan>

const body = omit(input, ['partner_id'])
// Omit<Input, 'partner_id'>

const next = sortBy(
  tasks,
  { by: (task) => task.priority, direction: 'desc' },
  (task) => task.due,
)`}
					filename="plans.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					<Link
						className="text-lib underline underline-offset-4"
						to="/libs/utils/functions"
					>
						Every function
					</Link>
					, each with an example and its result.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What stays out</h2>
				<p className="text-muted-foreground">
					A function enters when its code repeats in at least three places and
					carries no business rule.
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full text-sm">
						<tbody>
							{left.map((entry, index) => (
								<tr
									className={
										index < left.length - 1 ? 'border-border border-b' : ''
									}
									key={entry.what}
								>
									<td className="px-4 py-3 align-top font-medium">
										{entry.what}
									</td>
									<td className="px-4 py-3 align-top text-muted-foreground">
										{entry.reason}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	)
}
