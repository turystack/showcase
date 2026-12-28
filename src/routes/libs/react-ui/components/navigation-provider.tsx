import { createFileRoute } from '@tanstack/react-router'
import {
	Breadcrumb,
	Button,
	isInternalHref,
	NavigationProvider,
} from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

const navigationProviderProps = [
	{
		description: 'The subtree whose links follow the router.',
		name: 'children',
		required: true,
		type: 'React.ReactNode',
	},
	{
		description: 'The router’s client navigation; unset, links load pages.',
		name: 'navigate',
		type: '(href: string) => void',
	},
	{
		default: 'isInternalHref',
		description: 'Which hrefs the router owns; default: paths on this origin.',
		name: 'isInternal',
		type: '(href: string) => boolean',
	},
]

const usageCode = `import { TuryProvider } from '@turystack/react-ui'
import { Outlet, useRouter } from '@tanstack/react-router'

// Usually one prop on TuryProvider, in the root route
function Root() {
  const router = useRouter()

  return (
    <TuryProvider navigation={{ navigate: (href) => void router.navigate({ href }) }}>
      <Outlet />
    </TuryProvider>
  )
}

// Now every href the library renders is a client navigation
<Page.Header back={{ href: '/people', label: 'People' }} title="Ana" />
<Button href="/people/42">Open</Button>
<Card href="/bookings/7">…</Card>

// Or on its own, with a rule for which hrefs the router owns
<NavigationProvider
  isInternal={(href) => href.startsWith('/app/')}
  navigate={(href) => void router.navigate({ href })}
>
  <App />
</NavigationProvider>

// An anchor of your own, with the same click rules
const onClick = useLinkClick(href, onClickFromProps)
<a href={href} onClick={onClick}>…</a>`

const HREFS = [
	'/people/42',
	'/?tab=bookings',
	'//cdn.example.com/a.png',
	'https://tanstack.com',
	'mailto:ana@example.com',
	'#section',
]

function Page() {
	const [navigated, setNavigated] = useState<string[]>([])

	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Core
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					NavigationProvider
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Hands every link the library renders to the app’s router, so a click
					is a client navigation, not a page load.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={navigationProviderProps} />
			</section>

			<SlotsSection slug="navigation-provider" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					A plain click, and only that
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A plain left click on an internal href calls navigate. The element
					stays a real link, so it can be copied.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					Ctrl, cmd, shift, alt, a middle click, a new-tab target or a download
					stay with the browser.
				</p>
				<ComponentPreview title="Links that report instead of leaving">
					<NavigationProvider
						navigate={(href) =>
							setNavigated((calls) => [
								href,
								...calls,
							])
						}
					>
						<div className="flex w-full max-w-md flex-col gap-4 text-sm">
							<Breadcrumb>
								<Breadcrumb.List>
									<Breadcrumb.Item>
										<Breadcrumb.Link href="/people">People</Breadcrumb.Link>
									</Breadcrumb.Item>
									<Breadcrumb.Separator />
									<Breadcrumb.Item>
										<Breadcrumb.Page>Ana</Breadcrumb.Page>
									</Breadcrumb.Item>
								</Breadcrumb.List>
							</Breadcrumb>
							<div className="flex flex-wrap items-center gap-3">
								<Button href="/people/42">Open Ana</Button>
								<Button
									href="/?tab=bookings"
									variant="outline"
								>
									Bookings
								</Button>
								<Button
									external
									href="https://tanstack.com/router"
									variant="link"
								>
									TanStack Router
								</Button>
							</div>
							<span className="text-muted-foreground text-xs">
								navigate(): {navigated.length > 0 ? navigated[0] : 'not called'}
							</span>
						</div>
					</NavigationProvider>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What counts as internal
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A path on this origin.{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						isInternal
					</code>{' '}
					replaces the rule, e.g. for an app mounted under a base path.
				</p>
				<div className="overflow-hidden rounded-lg border border-border">
					<table className="w-full text-sm">
						<tbody>
							{HREFS.map((href) => (
								<tr
									className="border-border border-b last:border-b-0"
									key={href}
								>
									<td className="px-4 py-3 align-top">
										<code className="rounded-lg bg-muted px-1.5 py-0.5 text-foreground text-xs">
											{href}
										</code>
									</td>
									<td className="px-4 py-3 align-top text-muted-foreground">
										{isInternalHref(href) ? 'the router' : 'the browser'}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="root.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute(
	'/libs/react-ui/components/navigation-provider',
)({
	component: Page,
})
