import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/infra/discord')({
	component: Page,
})

const alarms = [
	{
		description: 'A message waits in a dead-letter queue',
		name: 'workers-dead-letters',
		type: 'workers()',
	},
	{
		description: 'A Lambda of the stage failed',
		name: 'workers-function-errors',
		type: 'workers()',
	},
	{
		description: 'Five 5xx answers or more in 5 minutes',
		name: 'api-errors',
		type: 'service()',
	},
	{
		description: '4% bounces; AWS reviews the account at 5%',
		name: 'email-bounces',
		type: 'email()',
	},
	{
		description: '0.08% marked as spam; AWS reviews at 0.1%',
		name: 'email-complaints',
		type: 'email()',
	},
	{
		description: 'Status checks, CPU credits, memory and disks',
		name: 'host-*',
		type: 'network({ host })',
	},
	{
		description: 'Backup, restore test, stanza and WAL archive',
		name: 'database-*',
		type: 'Postgres on the host',
	},
]

const budget = [
	{
		description: 'The only one required',
		name: 'monthlyLimitUsd',
		type: 'number',
	},
	{
		default: '9h UTC, 8 services',
		description: 'When it is posted, and how many services it lists',
		name: 'dailyReport',
		type: 'object',
	},
	{
		default: '[50, 80, 100]',
		description: 'AWS Budgets warns the moment it is spent',
		name: 'alertAtPercent',
		type: 'number[]',
	},
	{
		description: 'Names a service far above its own average',
		name: 'anomaly',
		type: 'object',
	},
]

const report = [
	{
		description: 'What the month has cost, to the last closed day',
		name: 'Month to date',
		type: 'US$',
	},
	{
		description: 'Plus the average of 7 days for each day left',
		name: 'Projected',
		type: 'US$',
	},
	{
		description: 'The projection is inside the limit',
		name: 'On track',
		type: 'situation',
	},
	{
		description: 'The projection passes the limit',
		name: 'At risk',
		type: 'situation',
	},
	{
		description: 'The month already passed it',
		name: 'Over limit',
		type: 'situation',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Stage</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Alarms and budget on Discord
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					What went wrong in a stage, in #alerts, and what the AWS account
					spends, in #budget.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Alarms</h2>
				<p className="max-w-3xl text-muted-foreground">
					Every stage posts its alarms when they open and when they are back to
					normal. The address is the GitHub secret DISCORD_WEBHOOK_ALERTS.
				</p>
				<CodeBlock
					code={`turystack-infra discord --stage prd   # the pipeline runs it before up`}
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					It writes the address to SSM, in no argument and no log. A missing
					secret leaves what SSM has.
				</p>
				<PropsTable props={alarms} />
				<p className="max-w-3xl text-muted-foreground">
					Without the address nothing fails: the log says so. Run bootstrap once
					before the first up.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The workers</h2>
				<p className="max-w-3xl text-muted-foreground">
					One Lambda counts every dead-letter queue and every function each 5
					minutes: two alarms, not two per handler.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The notice names the queue or the function. If the watch itself stops,
					#alerts says No data.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Budget</h2>
				<p className="max-w-3xl text-muted-foreground">
					Optional, and the account's, not a stage's. bootstrap creates it.
				</p>
				<CodeBlock
					code={`budget: budget({
  monthlyLimitUsd: 80,
  dailyReport: { hour: 9, timeZone: 'America/Sao_Paulo', topServices: 8 },
  alertAtPercent: [50, 80, 100],
  anomaly: { percentAboveAverage: 50, minimumUsd: 2 },
}),`}
					language="ts"
				/>
				<PropsTable props={budget} />
				<p className="max-w-3xl text-muted-foreground">
					Its address is the GitHub secret DISCORD_WEBHOOK_BUDGET, written by
					the same command.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The daily report</h2>
				<PropsTable props={report} />
				<p className="max-w-3xl text-muted-foreground">
					AWS refreshes a day for up to 24 hours, so the last closed day is the
					one before yesterday, in UTC.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					The project's own part comes within 24 hours: the Lambda turns its
					cost tag on. In an organization, the management account does.
				</p>
				<p className="max-w-3xl text-muted-foreground">
					Cost Explorer charges US$ 0.01 a page: about US$ 0.60 a month.
				</p>
			</section>
		</div>
	)
}
