import { createFileRoute } from '@tanstack/react-router'
import { LayoutSkeleton } from '@turystack/react-ui'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/** Props read from `react-ui/src/components/layout-skeleton/layout-skeleton.types.ts`. */
const layoutSkeletonProps = [
	{
		description:
			'The arrangement the page will land in: a rail beside a page, a column beside a brand pane, or the column alone.',
		name: 'layout',
		required: true,
		type: `'sidebar' | 'split' | 'centered'`,
	},
]

const usageCode = `import { LayoutSkeleton } from '@turystack/react-ui'

<LayoutSkeleton layout="sidebar" />`

const buildCode = `// vite.config.ts of a store's back office
import { webBuild } from '@turystack/frontend-config/vite'

export default defineConfig({
  plugins: [
    webBuild({
      budget: { firstLoad: 330, page: 700 },
      skeleton: {
        // The first frame whose condition holds is drawn
        frames: [
          {
            layout: 'centered',
            when: { is: 'setup', storage: 'store.layout' },
          },
          { layout: 'sidebar' },
        ],
        // Who is not signed in is about to leave for the sign-in: draw nothing
        onlyWhen: { storage: 'store.session' },
      },
    }),
  ],
})`

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Feedback
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					LayoutSkeleton
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					The outline of the whole shell — rail, header, the start of a page —
					while the code of the app is on the way.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={layoutSkeletonProps} />
			</section>

			<SlotsSection slug="layout-skeleton" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The three arrangements
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Drawn with Layout itself, so each box stands where the real one will.
					It is still, says nothing, and assistive technology skips it.
				</p>
				<ComponentPreview title="A column alone">
					<div className="h-96 w-full overflow-hidden rounded-lg border">
						<LayoutSkeleton layout="centered" />
					</div>
				</ComponentPreview>
				<ComponentPreview title="A column beside a brand pane">
					<div className="h-96 w-full overflow-hidden rounded-lg border">
						<LayoutSkeleton layout="split" />
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Before the scripts arrive
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A component is only on screen once its code is, which is what the
					outline is for. So the build writes it into index.html: it paints with
					the stylesheet, in the person’s colour scheme and with the rail as
					they left it, and leaves when the app draws its own Layout.
				</p>
				<CodeBlock
					code={buildCode}
					filename="vite.config.ts"
					language="typescript"
				/>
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

export const Route = createFileRoute(
	'/libs/react-ui/components/layout-skeleton',
)({
	component: Page,
})
