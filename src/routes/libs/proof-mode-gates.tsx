import { createFileRoute } from '@tanstack/react-router'

import { LibraryLayout } from '@/layout'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { reportBlocks, reportCommands } from '@/data/proof-mode-report'
import { proofModeGatesSections } from '@/data/search-items'

/** `run-event --kind`, in proof-mode-gates/README.md › "Who is working, and on what". */
const runKinds = [
	[
		'start --doing <text> [--part <part>] [--files <glob>…] [--covers <name>…]',
		'the agent runs, doing that, on its slice; upstream is passed or n/a',
	],
	[
		'rung --rung <name> -- <cmd…>',
		'runs the command, records its exit and out-of-scope files',
	],
	[
		'evidence --evidence-kind … --ref <file[:line]>',
		'what proves the work: test, gate, report or capture',
	],
	[
		'finish',
		"passed, only on this attempt's green rungs and owed evidence",
	],
	[
		'fail --reason <r> --route-to <id>',
		"back to the root cause's owner; cycle + 1",
	],
	[
		'resume --by <person> --reason <decision> --route-to <id>',
		'a person reopens a pending-hitl run; cycle back to 1',
	],
	[
		'na · block --reason <r>',
		'the part does not apply, or cannot go on',
	],
	[
		'question · answer',
		'a choice the docs does not make; stops only --blocks agents',
	],
	[
		'gap --symbol <s> [--close] · scope --file <f> --decision …',
		'a missing contract symbol; an out-of-scope file decided',
	],
	[
		'rebase --base <ref>',
		'foreman only: a new base, verified as a commit',
	],
	[
		'close',
		'done: every agent passed or n/a, a pull request, nothing open',
	],
] as const

const runConsistentChecks = [
	'the schema, the agents, and a task of the board or W-n work',
	"passed backed by this attempt's green rungs and evidence",
	'a reason on failed, blocked and n/a',
	'a cycle of 1 to 3; the third routed failure is pending-hitl',
	'a done run complete, and a task done on the board whose run is done',
	'the frozen contract (HRN-39)',
] as const

/** What holds each step of the harness flow, from the docs to the review. */
const deliveryGates = [
	[
		'bootstrap-complete',
		'HRN-1',
		'the project has docs, none of it unfilled, and a board',
	],
	[
		'board-covers-spec',
		'BRD-2',
		'every id the docs declares is covered by a live task',
	],
	[
		'task-shape',
		'BRD-1 · BRD-2 · BRD-5 · BRD-7',
		'the shape of the board, its tasks, cases and impact',
	],
	[
		'task-cases',
		'BRD-5',
		'a task has its cases, written on it or named on the bar',
	],
	[
		'cases-approved',
		'BRD-6 · HRN-35',
		'every case of the bar was answered right, or is a default',
	],
	[
		'plan-approved',
		'BRD-8 · HRN-35',
		'a person approved the list before the first task started',
	],
	[
		'delivery-parts',
		'BRD-11 · BRD-12',
		'each part of a delivery opens on the green gates of the one before',
	],
	[
		'contract-frozen',
		'HRN-39',
		'the contract is the one validated on the screen',
	],
	[
		'e2e-wiring-only',
		'TST-24',
		'a controller E2E stays small and leaves access to the sweep',
	],
	[
		'scenario-coverage',
		'HRN-44',
		'each scenario proved at its cheapest level: e2e, use-case or access sweep',
	],
	[
		'phase-evidence',
		'BRD-10',
		'each phase the impact implies has evidence, or n/a',
	],
	[
		'rule-id-coverage',
		'BRD-4 · DLV-16',
		'every id a task covers is beside the test that proves it',
	],
	[
		'delivery-reviewed',
		'HRN-51',
		'a done task names its review, and it ended clean',
	],
	[
		'board-continuous',
		'BRD-9',
		'nothing leaves the board, and done is final',
	],
] as const

/** They warn and never fail a run: SCREEN_READ_CHECKS and SCREEN_COMPOSITION_CHECKS. */
const screenGates = [
	[
		'no-read-per-item',
		'API-12',
		'a request per row of a list',
	],
	[
		'no-self-refetch',
		'PRF-5',
		'a read that asks again by timer, focus or connection',
	],
	[
		'row-action-in-menu',
		'TBL-5',
		'an action in a table cell instead of the row menu',
	],
	[
		'impact-kind-named',
		'TXT-9',
		"an impact shown by the API's own key",
	],
	[
		'none-is-a-switch',
		'FRM-15',
		'"leave it blank for none" in place of a switch',
	],
	[
		'button-icon',
		'COM-13',
		'a button with no icon, in a product that asks for one',
	],
	[
		'forbidden-copy',
		'COM-13',
		'a word the product listed, in what a person reads',
	],
	[
		'wrapped-primitive',
		'COM-13',
		'a react-ui component used outside the one that wraps it',
	],
] as const

/** The ids and laws of `CHECKS` in `proof-mode-gates/src/checks/registry.ts`. */
const backendGates = [
	[
		'secret-scan',
		'ARC-SEC-7',
		'no key, token or password written in the repository',
	],
	[
		'route-access',
		'CTL-20',
		'a route with a session declares its 401 and 403',
	],
	[
		'domain-no-other-operation',
		'ARC-LAY-4',
		'a domain never injects another domain’s operation',
	],
	[
		'orchestration-only-composes',
		'UC-16',
		'~orchestration holds flows and steps, nothing else',
	],
	[
		'step-reused',
		'UC-15',
		'a step is used by two flows or more',
	],
	[
		'operation-called',
		'UC-17',
		'every operation has a caller outside its tests',
	],
	[
		'support-no-operation',
		'PRJ-11',
		'support/ runs no operation and no repository',
	],
	[
		'port-external',
		'ADP-7',
		'a port stands only for an outside provider',
	],
	[
		'event-actor-from-publisher',
		'EVT-16',
		'the publisher fills the actor and the instant',
	],
	[
		'notification-group-over-list',
		'EVT-17',
		'who is notified is declared on the topic',
	],
	[
		'workers-one-module',
		'BGH-7',
		'every handler imports the app’s one module',
	],
	[
		'variables-camel-case',
		'PRJ-20',
		'a variable is camelCase, a snake_case key is never destructured',
	],
	[
		'find-by-id-or-throw',
		'UC-18',
		'a record that must exist comes from findByIdOrThrow',
	],
	[
		'delete-returns-record',
		'UC-19',
		'a delete returns the deleted record, never void',
	],
	[
		'write-result-names',
		'PRJ-21',
		'the result of a write says what happened: productPublished',
	],
	[
		'record-predicate-names',
		'PRJ-21',
		'a boolean names its record: productDirty, never dirty',
	],
	[
		'utils-hand-made',
		'PRJ-22',
		'a generic helper comes from @turystack/utils',
	],
	[
		'child-entity',
		'ENT-12',
		'a child entity stays in its parent’s file, with no table',
	],
	[
		'publish-in-transaction',
		'UC-11',
		'a use-case writes and publishes in one transaction',
	],
	[
		'day-from-units',
		'PRJ-19',
		'a calendar day comes from @turystack/units',
	],
	[
		'no-silent-skip',
		'TST-21',
		'a test fails without its service, never skips',
	],
	[
		'failure-spy-used',
		'TST-22',
		'a failure test proves the failure happened',
	],
	[
		'no-infra-defense',
		'ARC-RES-9',
		'no code for the day our own infrastructure is away',
	],
	[
		'no-raw-sql-filter',
		'REP-L6',
		'a filter uses related, never and addMinutes, not SQL by hand',
	],
	[
		'no-private-in-test',
		'TST-23',
		'a test uses only what its subject publishes',
	],
] as const

function GateTable({
	gates,
}: {
	gates: readonly (readonly [
		string,
		string,
		string,
	])[]
}) {
	return (
		<div className="overflow-x-auto rounded-lg border border-border">
			<table className="w-full text-sm">
				<thead className="border-border border-b bg-muted/40">
					<tr>
						<th className="p-3 text-left font-medium">Gate</th>
						<th className="p-3 text-left font-medium">Law</th>
						<th className="p-3 text-left font-medium">Checks</th>
					</tr>
				</thead>
				<tbody>
					{gates.map(([gate, law, checks]) => (
						<tr
							className="border-border border-b last:border-0"
							key={gate}
						>
							<td className="p-3 align-top font-medium">
								<code className="text-xs">{gate}</code>
							</td>
							<td className="p-3 align-top">
								<code className="text-muted-foreground text-xs">{law}</code>
							</td>
							<td className="p-3 align-top text-muted-foreground">{checks}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	)
}

function Page() {
	return (
		<LibraryLayout
			githubUrl="https://github.com/turystack/proof-mode-gates"
			libraryName="@turystack/proof-mode-gates"
			sections={proofModeGatesSections}
		>
			<div className="space-y-10">
				<div>
					<h1 className="font-bold font-display text-3xl tracking-tight">
						@turystack/proof-mode-gates
					</h1>
					<p className="mt-3 text-lg text-muted-foreground">
						The gate runner: runs the delivery ladder and the checks skills bind
						to, and emits a report whose verdict is computed, not declared.
					</p>
				</div>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">Install</h2>
					<CodeBlock
						code="pnpm add -D @turystack/proof-mode-gates"
						language="bash"
					/>
				</section>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">Usage</h2>
					<CodeBlock
						code={reportCommands
							.map(({ command, does }) => `${command.padEnd(38)}# ${does}`)
							.join('\n')}
						language="bash"
					/>
				</section>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">What it writes</h2>
					<p className="max-w-prose text-muted-foreground">
						Two files into <code>--out</code>: the JSON source and the page
						built from it — the verdict is computed, never typed by hand.
					</p>

					<div className="overflow-x-auto rounded-lg border border-border">
						<table className="w-full text-sm">
							<tbody>
								<tr className="border-border border-b">
									<td className="p-3 font-medium">
										<code>gate-report.json</code>
									</td>
									<td className="p-3 text-muted-foreground">
										the payload — what CI reads
									</td>
								</tr>
								<tr>
									<td className="p-3 font-medium">
										<code>gate-report.html</code>
									</td>
									<td className="p-3 text-muted-foreground">
										self-contained page — what a person opens and disagrees with
									</td>
								</tr>
							</tbody>
						</table>
					</div>

					<p className="max-w-prose text-muted-foreground text-sm">
						<code>structure</code> and <code>skill</code> report to stdout with
						an exit code. <code>run</code> and <code>report</code> print a PR
						comment line.
					</p>
				</section>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">
						What the payload carries
					</h2>
					<p className="max-w-prose text-muted-foreground">
						{reportBlocks.length} blocks, each stopping something specific.
						Generated from the runner's template, so it cannot drift.
					</p>

					<div className="overflow-x-auto rounded-lg border border-border">
						<table className="w-full text-sm">
							<thead className="border-border border-b bg-muted/40">
								<tr>
									<th className="p-3 text-left font-medium">Block</th>
									<th className="p-3 text-left font-medium">Shape</th>
									<th className="p-3 text-left font-medium">Stops</th>
								</tr>
							</thead>
							<tbody>
								{reportBlocks.map((block) => (
									<tr
										className="border-border border-b last:border-0"
										key={block.name}
									>
										<td className="p-3 align-top font-medium">
											<code className="text-xs">{block.name}</code>
										</td>
										<td className="p-3 align-top">
											<code className="text-muted-foreground text-xs">
												{block.shape}
											</code>
										</td>
										<td className="p-3 align-top text-muted-foreground">
											{block.stops}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					<p className="max-w-prose text-muted-foreground text-sm">
						The verdict is not one of them: it is recomputed from the ladder,
						captures and signed bindings — a payload cannot declare it.
					</p>
				</section>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">
						Who is working, and on what
					</h2>
					<p className="max-w-prose text-muted-foreground">
						A run is recorded whenever work is handed to an agent.{' '}
						<code>status</code> shows who works, who finished and who waits.
					</p>
					<CodeBlock
						code={`turystack-proof status                # who works now, who finished, who waits
turystack-proof status --task T-14    # the same for one, with its questions
turystack-proof run-start --task T-14 --branch feature/cancel-order [--base <ref>] [--pr <url>]
turystack-proof run-start --title 'the button is blue' --branch fix/button   # no task: prints W-1
turystack-proof run-event --task T-14 --agent mason --kind start --doing 'adding cancelled_at' --files 'domains/sales/**'
turystack-proof run-event --task T-14 --agent mason --kind rung --rung test -- pnpm vitest run src/order.test.ts
turystack-proof run-event --task T-12 --agent framer --kind start --part backend --doing 'cancel an order'   # a delivery
turystack-proof run --task T-12 --part backend   # only that part's gates`}
						language="bash"
					/>
					<CodeBlock
						code={`T-12 Cancelar um pedido pago  talk · Pedidos · 1 of 5 parts done
  ✓ 1 contract                   Framer        done · took 20m
  ▶ 2 frontend without contract  Finisher      the cancel dialog · for 32m
  ▶ 3 backend                    Framer        cancel an order · for 12m
  · 4 frontend                   Finisher      after 2
  · 5 screen E2E                 Commissioner  after 3 and 4

Working
  ▶ Framer        domain   T-14 Cancel a paid order  writing the cancel use-case · for 12m
  ▶ Finisher      screens  W-1 the button is blue    painting the button · for 3m

Finished
  ✓ Mason         data  T-14  passed · checks 2 · evidence 1 · took 9m

Waiting
  · Plumber       routes, events  T-14  after Framer`}
						language="text"
					/>
					<p className="max-w-prose text-muted-foreground text-sm">
						A delivery shows its parts: who has each one, and what waits for
						what.
					</p>
					<p className="max-w-prose text-muted-foreground text-sm">
						The file is <code>.board/runs/&lt;id&gt;/run.json</code> (
						<code>turystack.run/1</code>). Nobody edits it by hand.
					</p>
					<p className="max-w-prose text-muted-foreground text-sm">
						The base is the task's <code>designValidatedCommit</code>, or{' '}
						<code>--base</code>: out-of-scope files are diffed against it.
					</p>

					<div className="overflow-x-auto rounded-lg border border-border">
						<table className="w-full text-sm">
							<thead className="border-border border-b bg-muted/40">
								<tr>
									<th className="p-3 text-left font-medium">--kind</th>
									<th className="p-3 text-left font-medium">Records</th>
								</tr>
							</thead>
							<tbody>
								{runKinds.map(([kind, records]) => (
									<tr
										className="border-border border-b last:border-0"
										key={kind}
									>
										<td className="p-3 align-top font-medium">
											<code className="text-xs">{kind}</code>
										</td>
										<td className="p-3 align-top text-muted-foreground">
											{records}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
					<p className="max-w-prose text-muted-foreground text-sm">
						The agents: <code>architect</code> product, <code>mason</code> data,{' '}
						<code>framer</code> domain, <code>plumber</code> routes and events,{' '}
						<code>inspector</code> security, <code>surveyor</code> contract,{' '}
						<code>finisher</code> screens, <code>commissioner</code> e2e,{' '}
						<code>certifier</code> review. <code>foreman</code> is the session.
					</p>
					<p className="max-w-prose text-muted-foreground text-sm">
						On a small change <code>framer</code> covers <code>mason</code>,{' '}
						<code>plumber</code> and <code>surveyor</code>, and owes their
						proof.
					</p>

					<div className="overflow-x-auto rounded-lg border border-border">
						<table className="w-full text-sm">
							<thead className="border-border border-b bg-muted/40">
								<tr>
									<th className="p-3 text-left font-medium">Gate</th>
									<th className="p-3 text-left font-medium">Law</th>
									<th className="p-3 text-left font-medium">Reads</th>
								</tr>
							</thead>
							<tbody>
								<tr>
									<td className="p-3 align-top font-medium">
										<code className="text-xs">run-consistent</code>
									</td>
									<td className="p-3 align-top">
										<code className="text-muted-foreground text-xs">
											HRN-30 · HRN-33 · HRN-34 · HRN-39
										</code>
									</td>
									<td className="p-3 align-top text-muted-foreground">
										every runs/*/run.json as it stands, not its history
									</td>
								</tr>
							</tbody>
						</table>
					</div>
					<ul className="space-y-2 text-muted-foreground">
						{runConsistentChecks.map((check) => (
							<li
								className="flex items-start gap-2"
								key={check}
							>
								<span className="mt-1 text-lib">→</span>
								<span>{check}</span>
							</li>
						))}
					</ul>
					<p className="max-w-prose text-muted-foreground text-sm">
						The laws live in <code>turystack-harness</code> ›{' '}
						<code>05-implementation.md</code>.
					</p>
				</section>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">
						Gates of a delivery
					</h2>
					<p className="max-w-prose text-muted-foreground">
						From the docs to the review: what stops a step from starting before
						the one that decides it.
					</p>
					<GateTable gates={deliveryGates} />
				</section>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">
						Gates of the backend
					</h2>
					<p className="max-w-prose text-muted-foreground">
						A part of the list. Each skill's invariants name the gate of every
						law.
					</p>
					<GateTable gates={backendGates} />
				</section>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">
						Gates of the screens
					</h2>
					<p className="max-w-prose text-muted-foreground">
						They warn and never fail a run. The last three hold a product's own
						taste, and are skipped until its root package.json declares it.
					</p>
					<GateTable gates={screenGates} />
					<CodeBlock
						code={`{
  "turystack": {
    "interface": {
      "buttonIcon": true,
      "forbiddenCopy": ["Acme Payments"],
      "wrappedPrimitives": [
        { "name": "ActionImpact", "use": "ActionConfirm", "owner": "apps/console/src/ui/action-confirm" }
      ],
      "exceptions": [
        { "gates": ["no-self-refetch"], "path": "apps/console/src/features/alert", "reason": "an alert nobody can miss watches by itself" }
      ]
    }
  }
}`}
						filename="package.json"
						language="json"
					/>
					<p className="max-w-prose text-muted-foreground text-sm">
						An exception holds for any gate of this list and is counted in the
						summary. One with no reason is itself a finding.
					</p>
				</section>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">
						What it is, and what it is not
					</h2>
					<div className="overflow-x-auto rounded-lg border border-border">
						<table className="w-full text-sm">
							<tbody>
								<tr className="border-border border-b">
									<td className="p-3 font-medium">
										@turystack/proof-mode-gates
									</td>
									<td className="p-3 text-muted-foreground">
										runs the ladder, the gate:* checks, and emits the report
									</td>
								</tr>
								<tr className="border-border border-b">
									<td className="p-3 font-medium">
										@turystack/backend-config · frontend-config
									</td>
									<td className="p-3 text-muted-foreground">
										ship the Biome config and the grit:* plugins
									</td>
								</tr>
								<tr className="border-border border-b">
									<td className="p-3 font-medium">@turystack/proof-mode</td>
									<td className="p-3 text-muted-foreground">
										the skill that says when to run it and what must be proven
									</td>
								</tr>
								<tr>
									<td className="p-3 font-medium">@turystack/code-review</td>
									<td className="p-3 text-muted-foreground">
										reads what no gate can see, once every gate is green
									</td>
								</tr>
							</tbody>
						</table>
					</div>
					<p className="text-muted-foreground text-sm">
						The grit:* rules ship with the config packages: plugin paths do not
						resolve through an extended config, so the app's biome.json lists
						them.
					</p>
				</section>

				<section className="space-y-4">
					<h2 className="font-display font-semibold text-xl">
						Pending is not passing
					</h2>
					<p className="text-muted-foreground">
						Bindings this runner does not implement enter the report as pending
						— never dropped, never counted green.
					</p>
				</section>
			</div>
		</LibraryLayout>
	)
}

export const Route = createFileRoute('/libs/proof-mode-gates')({
	component: Page,
})
