import { ArrowLeftIcon } from '@turystack/react-icons'
import {
	Badge,
	Button,
	Container,
	Flex,
	Layout,
	Typography,
} from '@turystack/react-ui'

import { Footer } from '@/components/audiences/landing-page/footer'
import { SiteHeader } from '@/components/audiences/landing-page/header'
import {
	HREF,
	pathOf,
	Section,
} from '@/components/audiences/landing-page/section'

/**
 * The site's own 404: the same header, the same footer with its language
 * picker, the site's voice — never the framework's default page in another
 * language with no way back (16-landing › 404).
 *
 * One sentence of why, one filled way back ("Go to the homepage" — on this
 * page it is the screen's primary, not a sales ask) and the three places a
 * lost visitor most often meant, as 44px ghost links. The header keeps "Start free
 * trial" outlined, as on every page of the site.
 */
const SHORTCUTS = [
	'Pricing',
	'Docs',
	'Contact',
]

export function NotFoundPage() {
	return (
		<Layout height="fill">
			<SiteHeader />
			<Layout.Main>
				<Layout.Content padding="none">
					<Section spacing="xl">
						<Container
							maxWidth="sm"
							textAlign="center"
						>
							<Flex
								align="center"
								direction="column"
								gap="lg"
							>
								<Badge variant="outline">Error 404</Badge>
								<Typography
									align="center"
									component="h1"
									size={{
										base: '3xl',
										md: '5xl',
									}}
									weight="bold"
								>
									This page does not exist
								</Typography>
								<Typography
									align="center"
									component="p"
									size={{
										base: 'base',
										md: 'lg',
									}}
									variant="muted"
								>
									The link may be old or mistyped. Start again from the
									homepage, or go straight to one of these.
								</Typography>
								<Button
									href={HREF.home}
									leftSection={<ArrowLeftIcon />}
									size="lg"
								>
									Go to the homepage
								</Button>
								<Flex
									align="center"
									gap="xs"
									justify="center"
									wrap="wrap"
								>
									{SHORTCUTS.map((label) => (
										<Button
											href={pathOf(label)}
											key={label}
											size="lg"
											variant="ghost"
										>
											{label}
										</Button>
									))}
								</Flex>
							</Flex>
						</Container>
					</Section>
					<Footer variant="simple" />
				</Layout.Content>
			</Layout.Main>
		</Layout>
	)
}
