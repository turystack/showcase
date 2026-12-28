import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/nestjs-audit/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/nestjs-audit"
			sections={[
				{
					example:
						'{\n  "id": "order.cancelled",\n  "subject": [\n    "order_id"\n  ],\n  "changes": [\n    "status"\n  ],\n  "from": [\n    "order.order_cancelled"\n  ],\n  "catalogued": true\n}',
					fields: [
						{
							description: 'The action',
							name: 'id',
							type: 'string',
						},
						{
							description: 'Keys of what it is about',
							name: 'subject',
							type: 'string[]',
						},
						{
							description: 'What it records as changed',
							name: 'changes',
							type: 'string[]',
						},
						{
							description: 'Events it is derived from',
							name: 'from',
							type: 'string[]',
						},
						{
							description: 'In the catalogue',
							name: 'catalogued',
							type: 'boolean',
						},
					],
					meta: 'catalogue — the actions, in declaration order',
					name: 'audit',
					recordedBy: 'defineAuditAction / defineAuditCatalogue',
				},
			]}
		/>
	)
}
