import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/infra/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/infra"
			notes={[
				'Secret names appear; values never do. Bucket names depend on the account and are left out.',
			]}
			sections={[
				{
					example:
						'{\n  "app": "api",\n  "id": "api",\n  "kind": "service",\n  "stages": {\n    "prd": {\n      "count": {\n        "cpuTarget": 60,\n        "maximum": 6,\n        "minimum": 2\n      },\n      "cpu": 512,\n      "health": "/health",\n      "logRetentionDays": 30,\n      "memory": 1024,\n      "port": 3000,\n      "service": "prd-acme-api"\n    }\n  }\n}',
					fields: [
						{
							description: 'api, workers, database, network, site:<app>…',
							name: 'id',
							type: 'string',
						},
						{
							description:
								'service, site, amplify, workers, postgres, redis, network, email',
							name: 'kind',
							type: 'string',
						},
						{
							description: 'The app it runs',
							name: 'app?',
							type: 'string',
						},
						{
							description: 'What the declaration sets on each stage',
							name: 'stages',
							type: 'Record<stage, Record<string, unknown>>',
						},
					],
					meta: 'project, region, stages, secrets (names), baseBranch, domainZone',
					name: 'infra',
					recordedBy: 'defineInfra',
				},
			]}
		/>
	)
}
