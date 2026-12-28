import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/nestjs-config/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/nestjs-config"
			notes={[
				'Never a value, a default or an example; nothing reads process.env.',
			]}
			sections={[
				{
					example:
						'{\n  "catalogued": true,\n  "id": "ACCESS_SECRET",\n  "optional": false,\n  "secret": true,\n  "description": "Signs and verifies the access tokens the API issues."\n}',
					fields: [
						{
							description: 'The variable',
							name: 'id',
							type: 'string',
						},
						{
							description: 'In the env catalogue',
							name: 'catalogued',
							type: 'boolean',
						},
						{
							description: 'An SSM SecureString; null outside the catalogue',
							name: 'secret',
							type: 'boolean | null',
						},
						{
							description: 'The schema accepts it unset',
							name: 'optional',
							type: 'boolean',
						},
						{
							description: 'From the catalogue',
							name: 'description?',
							type: 'string',
						},
					],
					name: 'config',
					recordedBy: 'defineConfigSchema',
				},
			]}
		/>
	)
}
