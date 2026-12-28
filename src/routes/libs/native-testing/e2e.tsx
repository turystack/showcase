import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/native-testing/e2e')({
	component: Page,
})

/** Read from `<out>/<platform>/<slug>/` as the runner leaves it. */
const evidence = [
	{
		description: 'One per labelled step, named NN-<label>, in order',
		name: 'takeScreenshot/*.png',
		type: 'screenshot',
	},
	{
		description: 'The whole flow, kept when it fails',
		name: 'startRecording/flow.mp4',
		type: 'video',
	},
	{
		description: "Maestro's JUnit report of the flow",
		name: 'report.xml',
		type: 'report',
	},
	{
		description: 'Every scenario of the execution, failures included',
		name: '<out>/evidence.json',
		type: 'manifest',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Testing</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					E2E over Maestro
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					A scenario is a Maestro flow and the setup that creates its people
					through the test audience. One run per execution, cleaned up at the
					end.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">A scenario</h2>
				<CodeBlock
					tabs={[
						{
							code: `import { scenario } from '@turystack/native-testing'

export default scenario('Cadastra um endereço', {
  flow: './create.yaml',
  async setup({ tenant }) {
    const person = await tenant()
    return { PHONE: String(person.phone) }
  },
})`,
							label: 'create.scenario.ts',
						},
						{
							code: `appId: br.com.acme.customer
---
- launchApp
- tapOn: { id: address-add, label: Abre o cadastro }
- inputText: \${PHONE}
- tapOn: { text: Salvar, label: Salva o endereço }`,
							label: 'create.yaml',
						},
					]}
				/>
				<p className="max-w-3xl text-muted-foreground">
					A step is a command with a label: the flow's own test.step.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Running</h2>
				<CodeBlock
					code={`turystack-native-e2e --platform ios --device <simulator UDID> e2e/**/*.scenario.js
turystack-native-e2e --platform android --device emulator-5554 e2e/**/*.scenario.js`}
					language="bash"
				/>
				<p className="max-w-3xl text-muted-foreground">
					API_URL, TEST_API_KEY and STAGE come from the environment, as the web
					suite reads them.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Evidence</h2>
				<p className="max-w-3xl text-muted-foreground">
					The recording starts in onFlowStart and stops in onFlowComplete, which
					Maestro runs pass or fail.
				</p>
				<PropsTable props={evidence} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Not yet</h2>
				<p className="max-w-3xl text-muted-foreground">
					The HTML gallery, booting the simulator or emulator, reading a code
					from the run's mailbox inside a flow, and an Appium driver.
				</p>
			</section>
		</div>
	)
}
