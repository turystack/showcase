import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/nestjs-server/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/nestjs-server"
			notes={[
				'A route the contract promises and no controller serves yet has served: false.',
				'The OpenAPI keeps requests, responses and errors.',
			]}
			sections={[
				{
					example:
						'{\n  "id": "DELETE /v1/backoffice/roles/{role_id}",\n  "audience": "backoffice",\n  "authenticated": true,\n  "contract": true,\n  "method": "DELETE",\n  "operationId": "deleteRole",\n  "path": "roles/{role_id}",\n  "permissions": [\n    "backoffice:role.delete"\n  ],\n  "public": false,\n  "served": true,\n  "summary": "Delete a role",\n  "tag": "Role",\n  "version": 1,\n  "handler": "RoleBackofficeController.remove"\n}',
					fields: [
						{
							description: 'METHOD /v<version>/<audience>/<path>',
							name: 'id',
							type: 'string',
						},
						{
							description: 'The API surface',
							name: 'audience',
							type: 'string',
						},
						{
							description: 'The operation',
							name: 'method / path / version',
							type: 'string / number',
						},
						{
							description: 'From the contract',
							name: 'operationId / summary',
							type: 'string',
						},
						{
							description: 'What @ACL requires',
							name: 'permissions',
							type: 'string[]',
						},
						{
							description: 'How it is reached',
							name: 'public / authenticated',
							type: 'boolean | null',
						},
						{
							description: 'Declared in the contract, served by a controller',
							name: 'contract / served',
							type: 'boolean',
						},
						{
							description: 'Controller.method',
							name: 'handler?',
							type: 'string',
						},
					],
					meta: 'openapi — the document and versions by audience',
					name: 'routes',
					recordedBy: 'defineRoute / defineContract / @Route',
				},
			]}
		/>
	)
}
