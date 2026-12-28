import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/nestjs-search/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/nestjs-search"
			sections={[
				{
					example:
						'{\n  "id": "product",\n  "idField": "product_id",\n  "tenant": "organization_id",\n  "language": "pt-br",\n  "fields": [\n    {\n      "name": "name",\n      "type": "text",\n      "boost": 2\n    },\n    {\n      "name": "status",\n      "type": "keyword"\n    }\n  ]\n}',
					fields: [
						{
							description: 'The index name',
							name: 'id',
							type: 'string',
						},
						{
							description: 'The document key',
							name: 'idField',
							type: 'string',
						},
						{
							description: 'The column that scopes it',
							name: 'tenant',
							type: 'string',
						},
						{
							description: 'Analyzer of the text fields',
							name: 'language',
							type: "'pt-br' | 'simple'",
						},
						{
							description: 'Each field, in declaration order',
							name: 'fields',
							type: '{ name, type, boost? }[]',
						},
					],
					name: 'search',
					recordedBy: 'defineIndex',
				},
			]}
		/>
	)
}
