import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/nestjs-storage/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/nestjs-storage"
			sections={[
				{
					example:
						'{\n  "accept": [\n    "image/png",\n    "image/jpeg",\n    "image/webp"\n  ],\n  "download": [],\n  "id": "user_avatar",\n  "maxSizeBytes": 5242880,\n  "name": "user_avatar",\n  "slug": "user-avatar",\n  "upload": [\n    {\n      "audience": "backoffice",\n      "permissions": [\n        "backoffice:profile.update"\n      ]\n    },\n    {\n      "audience": "customer",\n      "permissions": [\n        "customer:profile.update"\n      ]\n    }\n  ],\n  "visibility": "public",\n  "key": "users/{targetId}/user-avatar/{secondaryTargetId}/{basename}"\n}',
					fields: [
						{
							description: 'The context name',
							name: 'id / name',
							type: 'string',
						},
						{
							description: 'Its segment in the key',
							name: 'slug',
							type: 'string',
						},
						{
							description:
								'The object key, with {targetId}, {secondaryTargetId} and {basename} in place',
							name: 'key',
							type: 'string',
						},
						{
							description: 'Accepted content types',
							name: 'accept',
							type: 'string[]',
						},
						{
							description: 'Largest upload',
							name: 'maxSizeBytes',
							type: 'number',
						},
						{
							description: 'Who reads the object',
							name: 'visibility',
							type: "'public' | 'private'",
						},
						{
							description: "Who may sign; '*' for a single access, [] for none",
							name: 'upload / download',
							type: '{ audience, permissions[] }[]',
						},
						{
							description: 'Pixel limits of an image',
							name: 'imageBounds?',
							type: 'Record<string, number>',
						},
					],
					name: 'storage',
					recordedBy: 'defineStorageContexts',
				},
			]}
		/>
	)
}
