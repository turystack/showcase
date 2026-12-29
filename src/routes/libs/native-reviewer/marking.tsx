import { createFileRoute } from '@tanstack/react-router'

import casesAndroid from '@/assets/native-reviewer/cases-android.png'
import casesIos from '@/assets/native-reviewer/cases-ios.png'
import chooseAndroid from '@/assets/native-reviewer/choose-android.png'
import chooseIos from '@/assets/native-reviewer/choose-ios.png'
import commentAndroid from '@/assets/native-reviewer/comment-android.png'
import commentIos from '@/assets/native-reviewer/comment-ios.png'
import dialogAndroid from '@/assets/native-reviewer/dialog-android.png'
import dialogIos from '@/assets/native-reviewer/dialog-ios.png'
import listAndroid from '@/assets/native-reviewer/list-android.png'
import listIos from '@/assets/native-reviewer/list-ios.png'
import { PhoneCaptures } from '@/components/docs/PhoneCaptures'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/native-reviewer/marking')({
	component: Page,
})

const steps = [
	{
		description: 'The screen stands still, dialogs included',
		name: 'Review',
		type: 'button',
	},
	{
		description:
			'Slide a finger: what is under it lights up with its name. Let go to choose',
		name: 'Element',
		type: 'touch',
	},
	{
		description: 'Go to what is around the element and back',
		name: 'Larger, Smaller',
		type: 'buttons',
	},
	{
		description: 'Drag an area, or take the screen as it is',
		name: 'Area, Whole page',
		type: 'buttons',
	},
	{
		description: 'Only here, or everywhere that component is used',
		name: 'Comment',
		type: 'text',
	},
	{
		description: 'The marks and the test cases, as on the web',
		name: 'List, Cases',
		type: 'buttons',
	},
	{
		description: 'A note on the whole product, and the end of a round',
		name: 'Note, Done',
		type: 'buttons',
	},
	{
		description: 'Back to the app, as it was',
		name: 'Exit',
		type: 'button',
	},
]

const choosing = [
	{
		alt: 'A list of orders with one row outlined and named on an iPhone',
		caption: 'iOS',
		source: chooseIos,
	},
	{
		alt: 'A list of orders with one row outlined and named on Android',
		caption: 'Android',
		source: chooseAndroid,
	},
]

const commenting = [
	{
		alt: 'The comment on that row, and where it applies on an iPhone',
		caption: 'iOS',
		source: commentIos,
	},
	{
		alt: 'The comment on that row, and where it applies on Android',
		caption: 'Android',
		source: commentAndroid,
	},
]

const dialogs = [
	{
		alt: 'A sheet of filters with one of them outlined and named on an iPhone',
		caption: 'iOS',
		source: dialogIos,
	},
	{
		alt: 'A sheet of filters with one of them outlined and named on Android',
		caption: 'Android',
		source: dialogAndroid,
	},
]

const lists = [
	{
		alt: 'The marks by screen, each with its picture on an iPhone',
		caption: 'iOS',
		source: listIos,
	},
	{
		alt: 'The marks by screen, each with its picture on Android',
		caption: 'Android',
		source: listAndroid,
	},
]

const testCases = [
	{
		alt: 'The test cases of a screen, with Right and Wrong on an iPhone',
		caption: 'iOS',
		source: casesIos,
	},
	{
		alt: 'The test cases of a screen, with Right and Wrong on Android',
		caption: 'Android',
		source: casesAndroid,
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Marking a screen
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Choose any part of a screen on the device and say what should change.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Controls</h2>
				<PropsTable props={steps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In and out</h2>
				<p className="max-w-3xl text-muted-foreground">
					Review stops the screen, and Exit goes back to the app. For another
					screen, go to it and press Review again.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Choose</h2>
				<p className="max-w-3xl text-muted-foreground">
					What is under the finger lights up, with its name and the component it
					is in.
				</p>
				<PhoneCaptures captures={choosing} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Comment</h2>
				<p className="max-w-3xl text-muted-foreground">
					Write what should change, and choose how far it reaches.
				</p>
				<PhoneCaptures captures={commenting} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Dialogs</h2>
				<p className="max-w-3xl text-muted-foreground">
					With a sheet open, only what is in it can be chosen.
				</p>
				<PhoneCaptures captures={dialogs} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">List</h2>
				<p className="max-w-3xl text-muted-foreground">
					Every mark, by screen. Green is still open, and purple is one to
					check.
				</p>
				<PhoneCaptures captures={lists} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Test cases</h2>
				<p className="max-w-3xl text-muted-foreground">
					What the screen should do, answered on the device.
				</p>
				<PhoneCaptures captures={testCases} />
			</section>
		</div>
	)
}
