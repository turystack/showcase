import { BriefcaseIcon, PlusIcon } from '@turystack/react-icons'
import {
	Badge,
	Button,
	Card,
	Checkbox,
	DateText,
	Flex,
	Grid,
	Identity,
	Layout,
	List,
	MoneyText,
	Page,
	Typography,
} from '@turystack/react-ui'

import { longDay, plural } from './copy'
import {
	DEALS,
	isTaskOverdue,
	ME,
	MY_TASK_COUNTS,
	reasonOf,
	stageLabel,
	TASKS,
	type Task,
	TODAY,
} from './crm-data'
import { type CrmNav, CrmShell } from './crm-shell'

/**
 * The frame every B2B page sits in, compared three ways.
 *
 * `sidebar` and `sidebar-collapsed` are the common CRM arrangement: objects in a
 * rail that folds to icons. `topbar-context-bar` is the enterprise one: a global
 * header with the search in its centre, and under it a context bar with one
 * tab per object. All three keep the same global header — search in the
 * middle, help, setup, the bell and the avatar at the end — because that row
 * is the part of a CRM people reach for from every page. It is a management
 * app, so the frame is desktop-only: nothing in it changes with the window.
 */
export type AppShellVariant =
	| 'sidebar'
	| 'sidebar-collapsed'
	| 'topbar-context-bar'

const NAV: Record<AppShellVariant, CrmNav> = {
	sidebar: 'sidebar',
	'sidebar-collapsed': 'sidebar-collapsed',
	'topbar-context-bar': 'topbar',
}

export function AppShell({ variant }: { variant: AppShellVariant }) {
	return (
		<CrmShell
			active="home"
			nav={NAV[variant]}
		>
			<HomeOverview />
		</CrmShell>
	)
}

/**
 * When a task is due. Overdue is the exception, so it alone is a red Badge;
 * every other due day is plain muted text.
 */
export function TaskDue({ task }: { task: Task }) {
	if (isTaskOverdue(task)) {
		return (
			<Badge
				dot
				size="sm"
				variant="destructive"
			>
				Overdue
			</Badge>
		)
	}

	return (
		<DateText
			format="EEE d MMM"
			muted
			size="xs"
			value={task.due}
		/>
	)
}

/**
 * One task as a row: the checkbox that completes it — inert with the reason
 * when the task is someone else's — the record it belongs to, and when it is
 * due.
 */
export function TaskRow({ task }: { task: Task }) {
	return (
		<Flex
			align="center"
			gap="md"
			justify="between"
		>
			<Flex
				align="stretch"
				direction="column"
				gap="none"
			>
				<Checkbox
					disabledReason={reasonOf(task.can.complete)}
					label={task.title}
				/>
				<Typography
					size="xs"
					truncate
					variant="muted"
				>
					{task.record}
				</Typography>
			</Flex>
			<TaskDue task={task} />
		</Flex>
	)
}

/** The tasks the home page lists: the reader's own, oldest due first. */
const MY_TASKS = TASKS.filter((task) => task.assignee === ME.name)

/**
 * The Home page: a top-level page, so neither a back link nor breadcrumbs.
 * One filled action, the day in the subtitle with the due count from the
 * tasks counts read, and two blocks that each lead somewhere ("View all").
 */
export function HomeOverview() {
	return (
		<Layout.Content maxWidth="lg">
			<Page width="full">
				<Page.Header
					action={
						<Button
							leftSection={<PlusIcon size={14} />}
							size="sm"
						>
							New deal
						</Button>
					}
					description={`${longDay(TODAY)} · ${plural(
						MY_TASK_COUNTS.by.today + MY_TASK_COUNTS.by.overdue,
						{
							one: '# task needs you today',
							other: '# tasks need you today',
							zero: 'Nothing due today',
						},
					)}`}
					title={`Good afternoon, ${ME.name.split(' ')[0]}`}
				/>
				<Page.Content>
					<Grid
						columns={2}
						gap="md"
					>
						<Card>
							<Card.Header bordered>
								<Flex
									align="center"
									gap="sm"
									justify="between"
								>
									<Flex
										align="stretch"
										direction="column"
										gap="none"
									>
										<Card.Title headingLevel={2}>My tasks</Card.Title>
										<Card.Description>
											Open tasks, oldest first.
										</Card.Description>
									</Flex>
									<Button
										href="#tasks"
										size="sm"
										variant="link"
									>
										View all
									</Button>
								</Flex>
							</Card.Header>
							<Card.Content>
								<List
									divided
									itemKey="id"
									items={MY_TASKS.slice(0, 3)}
									renderItem={(task) => <TaskRow task={task} />}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Header bordered>
								<Flex
									align="center"
									gap="sm"
									justify="between"
								>
									<Flex
										align="stretch"
										direction="column"
										gap="none"
									>
										<Card.Title headingLevel={2}>Recently viewed</Card.Title>
										<Card.Description>
											Records you opened this week.
										</Card.Description>
									</Flex>
									<Button
										href="#deals"
										size="sm"
										variant="link"
									>
										View all
									</Button>
								</Flex>
							</Card.Header>
							<Card.Content>
								<List
									divided
									itemKey="id"
									items={DEALS.slice(0, 3)}
									renderItem={(deal) => (
										<Flex
											align="center"
											gap="sm"
											justify="between"
										>
											<Identity
												description={`${deal.account} · ${stageLabel(deal.stage)}`}
												media={<BriefcaseIcon size={16} />}
												size="sm"
												title={deal.name}
												variant="compact"
											/>
											<MoneyText
												size="sm"
												tabular
												value={deal.amount}
												variant="compact"
											/>
										</Flex>
									)}
								/>
							</Card.Content>
						</Card>
					</Grid>
				</Page.Content>
			</Page>
		</Layout.Content>
	)
}
