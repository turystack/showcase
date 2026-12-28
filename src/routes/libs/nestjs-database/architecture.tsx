import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/nestjs-database/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/nestjs-database"
			notes={[
				'A summary: the Data Modelling keeps every column rule and index.',
				'The subpath imports drizzle-orm; a project without it reads the section as absent.',
			]}
			sections={[
				{
					example:
						'{\n  "columns": [\n    {\n      "name": "product_follow_id",\n      "nullable": false,\n      "type": "text COLLATE \\"C\\""\n    },\n    {\n      "name": "product_id",\n      "nullable": false,\n      "type": "text COLLATE \\"C\\""\n    },\n    {\n      "name": "user_id",\n      "nullable": false,\n      "type": "text COLLATE \\"C\\""\n    }\n  ],\n  "id": "catalog_product_follow",\n  "key": "catalog_product_follow",\n  "primaryKey": [\n    "product_follow_id"\n  ],\n  "registered": true,\n  "relations": [\n    {\n      "kind": "one",\n      "name": "product",\n      "to": "catalog_product"\n    },\n    {\n      "kind": "one",\n      "name": "user",\n      "to": "iam_user"\n    }\n  ],\n  "entity": "ProductFollow"\n}',
					fields: [
						{
							description: 'The SQL table',
							name: 'id',
							type: 'string',
						},
						{
							description: 'Its key in the schema',
							name: 'key',
							type: 'string',
						},
						{
							description: 'Every column',
							name: 'columns',
							type: '{ name, type, nullable }[]',
						},
						{
							description: 'The key columns',
							name: 'primaryKey',
							type: 'string[]',
						},
						{
							description: 'One/many relations',
							name: 'relations',
							type: '{ name, kind, to }[]',
						},
						{
							description: 'Registered as an entity',
							name: 'registered',
							type: 'boolean',
						},
						{
							description: 'The entity class and its soft-delete column',
							name: 'entity? / softDelete?',
							type: 'string',
						},
					],
					name: 'database',
					recordedBy: 'defineDatabaseTables / defineDatabaseRelations',
				},
			]}
		/>
	)
}
