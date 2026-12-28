import { Button, EmptyState, Modal } from '@turystack/react-ui'
import type { ReactNode } from 'react'

/** One section of the settings an account menu opens. */
export type AccountSettingsSection = {
	description: string
	icon: ReactNode
	id: string
	label: string
}

/** A labelled run of sections in the rail ("Personal", "Workspace"). */
export type AccountSettingsGroup = {
	label: string
	sections: AccountSettingsSection[]
}

/**
 * The settings an audience's account menu opens over the page it was on.
 *
 * Built the way each audience's own Settings screen is — a tall modal, a rail
 * of grouped ghost buttons with the open one current, a bordered header that
 * names the section — so "Settings" and "My profile" in the menu land on a
 * real dialog instead of doing nothing. The sections' content is the
 * audience's Settings screen; here the pane says where to find it.
 */
export function AccountSettingsModal({
	groups,
	onChange,
	onSectionChange,
	open,
	sectionId,
}: {
	groups: AccountSettingsGroup[]
	onChange: (open: boolean) => void
	onSectionChange: (sectionId: string) => void
	open: boolean
	sectionId: string
}) {
	const sections = groups.flatMap((group) => group.sections)
	const section =
		sections.find((candidate) => candidate.id === sectionId) ?? sections[0]

	return (
		<Modal
			height="tall"
			onChange={onChange}
			open={open}
			size="2xl"
		>
			<Modal.Rail title="Settings">
				{groups.map((group) => (
					<Modal.Rail.Group
						key={group.label}
						label={group.label}
					>
						{group.sections.map((candidate) => (
							<Button
								block
								current={candidate.id === section?.id ? 'page' : undefined}
								key={candidate.id}
								leftSection={candidate.icon}
								onClick={() => onSectionChange(candidate.id)}
								size="sm"
								variant="ghost"
							>
								{candidate.label}
							</Button>
						))}
					</Modal.Rail.Group>
				))}
			</Modal.Rail>
			<Modal.Header
				bordered
				closable
			>
				<Modal.Header.Title>{section?.label}</Modal.Header.Title>
				<Modal.Header.Description>
					{section?.description}
				</Modal.Header.Description>
			</Modal.Header>
			<Modal.Body>
				<EmptyState
					description="Its fields are drawn in this audience's Settings screen."
					icon={section?.icon}
					size="sm"
					title={`${section?.label ?? 'Settings'} opens here`}
				/>
			</Modal.Body>
		</Modal>
	)
}
