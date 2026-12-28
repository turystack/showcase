import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/pipeline/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/pipeline"
			sections={[
				{
					example:
						'{\n  "file": "main.yml",\n  "id": "workflow:main",\n  "kind": "workflow",\n  "name": "Main",\n  "projects": "affected",\n  "requires": "infra",\n  "stages": [\n    "Setup",\n    "Affected Projects",\n    "Package Build",\n    "Static Checks",\n    "Pattern Gates",\n    "Unit Tests",\n    "E2E Tests",\n    "App Build",\n    "Deploy",\n    "E2E Smoke"\n  ],\n  "trigger": "a push to the base branch, deployed to dev"\n}',
					fields: [
						{
							description: 'workflow:<id>, app:<n>, domain:<n>, package:<n>',
							name: 'id',
							type: 'string',
						},
						{
							description: 'What it is',
							name: 'kind',
							type: "'workflow' | 'app' | 'domain' | 'package'",
						},
						{
							description: 'Its name',
							name: 'name',
							type: 'string',
						},
						{
							description: 'For a workflow: what starts it and its stages',
							name: 'trigger / stages',
							type: 'string / string[]',
						},
						{
							description: 'For a project: what CI runs',
							name: 'unitTests / e2eTests',
							type: 'boolean',
						},
					],
					meta: 'project, baseBranch, node, pnpm, services',
					name: 'pipeline',
					recordedBy: 'definePipeline',
				},
			]}
		/>
	)
}
