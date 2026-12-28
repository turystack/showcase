import { ArrowRightIcon } from '@turystack/react-icons'
import { Badge, Card } from '@turystack/react-ui'
import type { ReactNode } from 'react'

export type PipelineStep = {
	title: string
	detail: string
	/** The files or names this step holds, shown as tags. */
	items?: string[]
	icon?: ReactNode
}

type PipelineFlowProps = {
	/** What goes in, in reading order. */
	inputs: PipelineStep[]
	/** What turns them into the outputs. */
	engine: PipelineStep
	/** What comes out, one card each. */
	outputs: PipelineStep[]
}

function StepCard({
	highlighted,
	step,
}: {
	highlighted?: boolean
	step: PipelineStep
}) {
	return (
		<Card
			height="full"
			highlighted={highlighted}
			size="sm"
		>
			<Card.Header>
				<Card.Title>
					<span className="flex items-center gap-2">
						{step.icon}
						{step.title}
					</span>
				</Card.Title>
				<Card.Description>{step.detail}</Card.Description>
			</Card.Header>
			{step.items && (
				<Card.Content>
					<div className="flex flex-wrap gap-1.5">
						{step.items.map((item) => (
							<Badge
								key={item}
								size="sm"
								variant="outline"
							>
								<code className="font-mono text-[11px]">{item}</code>
							</Badge>
						))}
					</div>
				</Card.Content>
			)}
		</Card>
	)
}

function Arrow() {
	return (
		<div
			aria-hidden
			className="flex items-center justify-center text-muted-foreground"
		>
			<ArrowRightIcon
				className="rotate-90 lg:rotate-0"
				size={20}
			/>
		</div>
	)
}

/** Inputs → the step that transforms them → its outputs, as three columns of cards. */
export function PipelineFlow({ engine, inputs, outputs }: PipelineFlowProps) {
	return (
		<div className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
			<div className="flex flex-col gap-3">
				{inputs.map((step) => (
					<StepCard
						key={step.title}
						step={step}
					/>
				))}
			</div>
			<Arrow />
			<div className="flex flex-col justify-center">
				<StepCard
					highlighted
					step={engine}
				/>
			</div>
			<Arrow />
			<div className="flex flex-col gap-3">
				{outputs.map((step) => (
					<StepCard
						key={step.title}
						step={step}
					/>
				))}
			</div>
		</div>
	)
}
