type Prop = {
	name: string
	type: string
	default?: string
	description: string
	required?: boolean
}

type PropsTableProps = {
	props: Prop[]
}

export function PropsTable({ props: properties }: PropsTableProps) {
	return (
		<div className="overflow-x-auto rounded-lg border border-border">
			<table className="w-full min-w-[40rem] text-sm">
				<thead>
					<tr className="border-border border-b bg-muted/50">
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Prop
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Type
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Default
						</th>
						<th className="px-4 py-3 text-left font-medium text-muted-foreground">
							Description
						</th>
					</tr>
				</thead>
				<tbody>
					{properties.length === 0 && (
						<tr>
							<td
								className="px-4 py-5 text-center text-muted-foreground"
								colSpan={4}
							>
								No semantic props.
							</td>
						</tr>
					)}
					{properties.map((prop, index) => (
						<tr
							className={
								index < properties.length - 1 ? 'border-border border-b' : ''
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
								{prop.description}
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}
