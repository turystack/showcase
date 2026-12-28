import { createFileRoute } from '@tanstack/react-router'

import {
	nativeExtraCount,
	nativeLabelGroups,
	nativeLabels,
	nativeLocales,
} from '@/data/native-i18n'

export const Route = createFileRoute('/libs/native-i18n/keys')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Reference</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Keys
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					Every label in keys.json, with the words the generated table ships.
				</p>
			</div>

			<section className="space-y-4">
				<p className="max-w-3xl text-muted-foreground">
					{nativeLabels.length} keys in {nativeLabelGroups.length} groups.{' '}
					{nativeLabels.length - nativeExtraCount} come from react-i18n;{' '}
					{nativeExtraCount} are native-only, from extra-labels.
				</p>
				<p className="max-w-3xl text-muted-foreground text-sm">
					{'{name}'} is an argument: a function in Swift and Kotlin, as in
					react-i18n.
				</p>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full min-w-[96rem] text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50 text-left">
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Key
								</th>
								<th className="px-4 py-3 font-medium text-muted-foreground">
									Source
								</th>
								{nativeLocales.map(({ tag }) => (
									<th
										className="px-4 py-3 font-medium text-muted-foreground"
										key={tag}
									>
										{tag}
									</th>
								))}
							</tr>
						</thead>
						<tbody>
							{nativeLabels.map((label, index) => (
								<tr
									className={
										index < nativeLabels.length - 1
											? 'border-border border-b align-top'
											: 'align-top'
									}
									key={label.key}
								>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{label.key}</code>
										{label.args.length > 0 && (
											<p className="mt-1 text-muted-foreground text-xs">
												{label.args
													.map((arg) => `${arg.name}: ${arg.type}`)
													.join(', ')}
											</p>
										)}
									</td>
									<td className="px-4 py-3">
										<span
											className={`whitespace-nowrap rounded-lg border px-2 py-0.5 text-xs ${
												label.source === 'extra'
													? 'border-lib/50 text-lib'
													: 'border-border text-muted-foreground'
											}`}
										>
											{label.source === 'extra' ? 'extra-labels' : 'react-i18n'}
										</span>
									</td>
									{nativeLocales.map(({ tag, word }) => (
										<td
											className="px-4 py-3 text-muted-foreground"
											key={tag}
										>
											{label[word]}
										</td>
									))}
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>
		</div>
	)
}
