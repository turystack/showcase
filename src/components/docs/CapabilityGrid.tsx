import { Card } from '@turystack/react-ui'
import type { ReactNode } from 'react'

export type Capability = {
	title: string
	/** One line: what the app gets, ≤ 60 characters. */
	detail: string
	icon: ReactNode
	/** Where the capability is documented in full. */
	to?: string
}

type CapabilityGridProps = {
	capabilities: Capability[]
}

/** What a library can do, one small card each, three to a row. */
export function CapabilityGrid({ capabilities }: CapabilityGridProps) {
	return (
		<div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
			{capabilities.map((capability) => (
				<Card
					height="full"
					href={capability.to}
					key={capability.title}
					size="sm"
				>
					<Card.Header>
						<span className="mb-1 flex size-8 items-center justify-center rounded-md bg-lib/10 text-lib">
							{capability.icon}
						</span>
						<Card.Title>{capability.title}</Card.Title>
						<Card.Description>{capability.detail}</Card.Description>
					</Card.Header>
				</Card>
			))}
		</div>
	)
}
