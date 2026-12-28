import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/nestjs-i18n/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/nestjs-i18n"
			notes={[
				'A forRoot given a factory is not recorded: its locales exist only at boot.',
			]}
			sections={[
				{
					example: '{\n  "fallback": true,\n  "id": "pt-br"\n}',
					fields: [
						{
							description: 'The locale',
							name: 'id',
							type: 'string',
						},
						{
							description: 'Whether it is the fallback',
							name: 'fallback',
							type: 'boolean',
						},
					],
					name: 'i18n',
					recordedBy: 'I18nModule.forRoot',
				},
			]}
		/>
	)
}
