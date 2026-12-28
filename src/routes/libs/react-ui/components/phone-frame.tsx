import { createFileRoute } from '@tanstack/react-router'
import type { PhoneFrameSize, PhoneFrameStatusBar } from '@turystack/react-ui'
import { Form, Input, PhoneFrame, Textarea } from '@turystack/react-ui'
import { Clock3, MapPin, UsersRound } from 'lucide-react'
import { type ReactNode, useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from `react-ui/src/components/phone-frame/phone-frame.types.ts`
 * and the `defaultVariants` in `phone-frame.tsx`.
 */
const phoneFrameProps = [
	{
		description: 'Accessible name of the screen. Say what it shows.',
		name: 'ariaLabel',
		required: true,
		type: 'string',
	},
	{
		description: 'The screen. It scrolls under the status bar.',
		name: 'children',
		type: 'React.ReactNode',
	},
	{
		description: 'Held at the bottom of the screen: a button, a tab bar.',
		name: 'footer',
		type: 'React.ReactNode',
	},
	{
		default: '"md"',
		description: 'Width it stops at: 15, 17 or 20rem. It shrinks to fit.',
		name: 'size',
		type: '"sm" | "md" | "lg"',
	},
	{
		default: '"auto"',
		description: 'Clock and battery: the text colour, light or dark.',
		name: 'statusBar',
		type: '"auto" | "light" | "dark"',
	},
]

const usageCode = `import { PhoneFrame } from '@turystack/react-ui'

// The preview beside a form: a photo runs under the status bar, so it is light
<PhoneFrame
  ariaLabel="How the tour looks in the app"
  footer={<span className="…">Book for $ 90</span>}
  statusBar="light"
>
  <img alt="" src={tour.cover_url} />
  <h3 className="text-[1.4em]">{tour.name}</h3>
</PhoneFrame>

// Sharing a column with something else
<PhoneFrame ariaLabel="Order received" size="sm">…</PhoneFrame>`

const SIZES: PhoneFrameSize[] = [
	'sm',
	'md',
	'lg',
]

const COLUMN_CLASS: Record<PhoneFrameSize, string> = {
	lg: 'w-80 max-w-full',
	md: 'w-68 max-w-full',
	sm: 'w-60 max-w-full',
}

const COVER_CLASS: Record<PhoneFrameStatusBar, string> = {
	auto: 'bg-muted',
	dark: 'bg-[linear-gradient(170deg,#fde9c8,#f9c99a_60%,#f3a683)]',
	light: 'bg-[linear-gradient(170deg,#0b3954,#087e8b_60%,#5bc0be)]',
}

type TourScreenProps = {
	children?: ReactNode
	cover?: PhoneFrameStatusBar
	name?: string
	summary?: string
}

/** The screen of a tour in a fictional app, measured in em as the frame is. */
function TourScreen({
	children,
	cover = 'light',
	name = 'Old town walk',
	summary = 'Two hours around the center, back at the square by dusk.',
}: TourScreenProps) {
	return (
		<div className="flex flex-col">
			<div className={`h-[14em] ${COVER_CLASS[cover]}`} />
			<div className="flex flex-col gap-[0.8em] px-[1.1em] py-[1.2em]">
				<span className="font-semibold text-[1.4em] leading-[1.2]">{name}</span>
				<span className="text-[0.95em] text-muted-foreground">{summary}</span>
				<ul className="flex flex-col gap-[0.5em] text-[0.95em] text-muted-foreground [&_svg]:size-[1.1em]">
					<li className="flex items-center gap-[0.6em]">
						<Clock3 /> 2 hours
					</li>
					<li className="flex items-center gap-[0.6em]">
						<UsersRound /> Up to 8 people
					</li>
					<li className="flex items-center gap-[0.6em]">
						<MapPin /> Main square
					</li>
				</ul>
				{children}
			</div>
		</div>
	)
}

function BookBar() {
	return (
		<span className="flex h-[2.9em] items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground">
			Book for $ 90
		</span>
	)
}

function LivePreview() {
	const [name, setName] = useState<string | null>('Old town walk')
	const [summary, setSummary] = useState<string | null>(
		'Two hours around the center, back at the square by dusk.',
	)

	return (
		<div className="grid w-full max-w-2xl items-start gap-8 md:grid-cols-[1fr_17rem]">
			<Form>
				<Form.Field label="Name">
					<Input
						onChange={setName}
						value={name ?? ''}
					/>
				</Form.Field>
				<Form.Field label="Summary">
					<Textarea
						onChange={setSummary}
						rows={4}
						value={summary ?? ''}
					/>
				</Form.Field>
			</Form>
			<PhoneFrame
				ariaLabel="How the tour looks in the app"
				footer={<BookBar />}
				statusBar="light"
			>
				<TourScreen
					name={name || 'Name of the tour'}
					summary={summary ?? ''}
				/>
			</PhoneFrame>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Content
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					PhoneFrame
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					A phone around a screen, to show on the web what someone will see on
					their phone.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={phoneFrameProps} />
			</section>

			<SlotsSection slug="phone-frame" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Beside a form</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The children are the page's own, so what is typed shows at once.
				</p>
				<ComponentPreview title="Live preview">
					<LivePreview />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Status bar</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Pick it by what is under the clock:{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						light
					</code>{' '}
					over a photo,{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						dark
					</code>{' '}
					over a pale one.{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						auto
					</code>{' '}
					follows the scheme.
				</p>
				<ComponentPreview title="auto, light and dark">
					<div className="flex flex-wrap items-start justify-center gap-8">
						{(
							[
								'auto',
								'light',
								'dark',
							] as const
						).map((statusBar) => (
							<div
								className="w-60"
								key={statusBar}
							>
								<PhoneFrame
									ariaLabel={`Tour, ${statusBar} status bar`}
									size="sm"
									statusBar={statusBar}
								>
									<TourScreen cover={statusBar} />
								</PhoneFrame>
							</div>
						))}
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Sizes</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Measured in em of its own width, the phone shrinks whole when its
					place is narrower. Write the screen in em and it shrinks along.
				</p>
				<ComponentPreview title="sm, md, lg">
					<div className="flex flex-wrap items-end justify-center gap-8">
						{SIZES.map((size) => (
							<div
								className={COLUMN_CLASS[size]}
								key={size}
							>
								<PhoneFrame
									ariaLabel={`Tour, size ${size}`}
									footer={<BookBar />}
									size={size}
									statusBar="light"
								>
									<TourScreen />
								</PhoneFrame>
							</div>
						))}
					</div>
				</ComponentPreview>
				<ComponentPreview title="In a 10rem column">
					<div className="w-40">
						<PhoneFrame
							ariaLabel="Tour, in a narrow column"
							footer={<BookBar />}
							statusBar="light"
						>
							<TourScreen />
						</PhoneFrame>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Footer</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					What the app holds at the bottom stays put while the screen scrolls;
					without one, the home indicator floats over the screen.
				</p>
				<ComponentPreview title="With a footer and without, longer than the screen">
					<div className="flex flex-wrap items-start justify-center gap-8">
						{[
							<BookBar key="bar" />,
							undefined,
						].map((footer) => (
							<div
								className="w-60"
								key={footer ? 'with' : 'without'}
							>
								<PhoneFrame
									ariaLabel={footer ? 'Tour, with a footer' : 'Tour, no footer'}
									footer={footer}
									size="sm"
									statusBar="light"
								>
									<TourScreen>
										<span className="text-[0.95em]">
											Bring a light jacket: it gets cool after the first stop.
											Water and fruit are included. Children walk from the age
											of six, with an adult.
										</span>
										<span className="text-[0.95em]">
											Free cancellation until the day before. If we have to
											cancel, we call you and pick another day.
										</span>
									</TourScreen>
								</PhoneFrame>
							</div>
						))}
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute('/libs/react-ui/components/phone-frame')({
	component: Page,
})
