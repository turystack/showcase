const architectureModules = import.meta.glob(
	'../../../architecture-pattern-skill/*.md',
	{
		eager: true,
		import: 'default',
		query: '?raw',
	},
) as Record<string, string>

const backendModules = import.meta.glob('../../../backend-pattern-skill/*.md', {
	eager: true,
	import: 'default',
	query: '?raw',
}) as Record<string, string>

const frontendPrimitivesModules = import.meta.glob(
	'../../../frontend-primitives-pattern-skill/*.md',
	{
		eager: true,
		import: 'default',
		query: '?raw',
	},
) as Record<string, string>

const frontendPatternModules = import.meta.glob(
	'../../../frontend-pattern-skill/*.md',
	{
		eager: true,
		import: 'default',
		query: '?raw',
	},
) as Record<string, string>

const harnessModules = import.meta.glob('../../../harness-skill/*.md', {
	eager: true,
	import: 'default',
	query: '?raw',
}) as Record<string, string>

const modelingPatternModules = import.meta.glob(
	'../../../modeling-pattern-skill/*.md',
	{
		eager: true,
		import: 'default',
		query: '?raw',
	},
) as Record<string, string>

const uxPatternModules = import.meta.glob('../../../ux-pattern-skill/*.md', {
	eager: true,
	import: 'default',
	query: '?raw',
}) as Record<string, string>

const proofModeModules = import.meta.glob('../../../proof-mode-skill/*.md', {
	eager: true,
	import: 'default',
	query: '?raw',
}) as Record<string, string>

const codeReviewModules = import.meta.glob('../../../code-review-skill/*.md', {
	eager: true,
	import: 'default',
	query: '?raw',
}) as Record<string, string>

const productDiscoveryModules = import.meta.glob(
	'../../../product-discovery-skill/*.md',
	{
		eager: true,
		import: 'default',
		query: '?raw',
	},
) as Record<string, string>

const blueprintModules = import.meta.glob('../../../blueprint-skill/*.md', {
	eager: true,
	import: 'default',
	query: '?raw',
}) as Record<string, string>

export type SkillDoc = {
	content: string
	slug: string
	title: string
}

const ARCHITECTURE_TITLES: Record<string, string> = {
	'00-overview': 'Overview',
	'01-topology': 'Topology',
	'02-layers': 'Layers & Boundaries',
	'03-contracts': 'Contracts',
	'04-consistency': 'Consistency',
	'05-delivery': 'Delivery Boundaries',
	'06-errors': 'Errors',
	'07-security': 'Structural Security',
	'08-observability': 'Observability',
	'09-idempotency': 'Idempotency',
	'10-resilience': 'Resilience',
	'11-testing': 'Testing',
	'12-data-lifecycle': 'Data Lifecycle',
	SKILL: 'How to use',
}

const BACKEND_TITLES: Record<string, string> = {
	'00-overview': 'Overview',
	'01-project-structure': 'Project Structure & Domain Boundaries',
	'02-schemas': 'Schemas',
	'03-controllers': 'Controllers & Transport Contracts',
	'04-use-cases': 'Use Cases',
	'05-repositories': 'Repositories & Persistence Policy',
	'06-entities': 'Entities',
	'07-adapters': 'Adapters',
	'08-background-handlers': 'Background Handlers',
	'09-events': 'Events',
	'10-error-handling': 'Error Handling',
	'11-security': 'Security',
	'12-testing': 'Testing',
	'13-telemetry': 'Telemetry Policy',
	'14-resilience': 'Resilience',
	'15-idempotency': 'Idempotency',
	'16-search': 'Search',
	'17-storage': 'Storage',
	SKILL: 'How to use',
}

const FRONTEND_TITLES: Record<string, string> = {
	'00-overview': 'Overview',
	'01-project-structure': 'Project Structure & Ownership',
	'02-sdk': 'API Contract & Server State',
	'03-components-client-state': 'Features, Components & Client State',
	'04-routes-app-shell': 'Routes & App Shell',
	'05-forms': 'Forms',
	'06-data-surfaces': 'Tables & Detail Surfaces',
	'07-ui-states-and-feedback': 'UI States & Feedback',
	'08-accessibility': 'Accessibility',
	'09-content-i18n': 'Content & i18n',
	'10-responsive-density': 'Responsive & Density',
	'11-error-handling': 'Error Handling',
	'12-security-permissions': 'Security & Permissions',
	'13-testing': 'Testing',
	'14-telemetry': 'Telemetry',
	'15-performance': 'Performance',
	'16-file-uploads': 'File Uploads',
	'17-list-filters': 'List Filters',
	SKILL: 'How to use',
}

const PRIMITIVES_TITLES: Record<string, string> = {
	'00-overview': 'Overview',
	'01-component-structure': 'Component Structure',
	'02-props': 'Props',
	'03-styles': 'Styles',
	'04-composition': 'Composition',
	'05-stories': 'Stories',
	'06-tests': 'Tests',
	'07-consumption': 'Consumption',
	'08-accessibility': 'Accessibility',
	SKILL: 'How to use',
}

const HARNESS_TITLES: Record<string, string> = {
	'01-entry': 'Entry',
	'02-docs': 'Docs',
	'03-design': 'Design',
	'04-board': 'Board',
	'05-implementation': 'Implementation',
	'06-catalog': 'Catalog',
	SKILL: 'How to use',
}

const DELIVERY_TITLES: Record<string, string> = {
	'01-context': 'Context',
	'02-build': 'Build',
	'03-delivery': 'Delivery',
	SKILL: 'How to use',
}

const PRODUCT_DISCOVERY_TITLES: Record<string, string> = {
	'01-problem': 'Problem',
	'02-edge-cases': 'Edge cases',
	'03-experience': 'Experience',
	'04-conversation': 'Conversation',
	SKILL: 'SKILL.md',
}

const CODE_REVIEW_TITLES: Record<string, string> = {
	'00-overview': 'Overview',
	'01-scope': 'Scope',
	'02-lenses': 'Lenses',
	'03-verification': 'Verification',
	'04-report': 'Report',
	SKILL: 'How to use',
}

const MODELING_PATTERN_TITLES: Record<string, string> = {
	'01-pattern': 'The pattern',
	'10-model-iam': 'Model · IAM',
	'11-model-billing': 'Model · Billing',
	'12-model-notification': 'Model · Notification',
	'14-model-data-transfer': 'Model · Data Transfer',
	'15-model-audit-trail': 'Model · Audit Trail',
	SKILL: 'How to use',
}

const UX_PATTERN_TITLES: Record<string, string> = {
	'00-foundations': 'Foundations',
	'01-auth': 'Authentication',
	'02-dashboard': 'Dashboard',
	'03-list': 'Lists & tables',
	'04-grid-feed': 'Grids & feed',
	'05-detail': 'Detail & profile',
	'06-form': 'Forms',
	'07-wizard': 'Wizards',
	'08-overlays': 'Overlays',
	'09-settings': 'Settings',
	'10-chat': 'Conversations',
	'11-states': 'Empty, error & loading states',
	'12-editor': 'Editor & canvas',
	'13-mobile': 'Native mobile',
	'14-critique': 'Critique',
	'15-checkout': 'Checkout',
	'16-landing': 'Landing page',
	SKILL: 'How to use',
}

const BLUEPRINT_TITLES: Record<string, string> = {
	'01-overview': 'Overview',
	'02-domains': 'Domains',
	'03-data-modelling': 'Data Modelling',
	'04-generated': 'Generated tabs & Board',
	'05-sources': 'Where each section comes from',
	SKILL: 'How to use',
}

function stripFrontmatter(content: string): string {
	const hasFrontmatter = content.startsWith('---')
	if (!hasFrontmatter) {
		return content
	}
	const end = content.indexOf('\n---', 3)
	if (end === -1) {
		return content
	}
	return content.slice(end + 4).trimStart()
}

/** A flat skill: the slug is the file name. */
function fileSlug(path: string): string {
	return (path.split('/').at(-1) ?? '').replace('.md', '')
}

/** Files of a skill with no title in the maps above. */
export const untitledSections: string[] = []

function buildDocs(
	modules: Record<string, string>,
	titles: Record<string, string>,
): SkillDoc[] {
	return (
		Object.entries(modules)
			// README is a repository index, not a section. It is dropped before the
			// title lookup, not after: the lookup throws, so filtering later meant
			// every skill exploded on a file that was never going to be rendered.
			.filter(([path]) => !path.endsWith('/README.md'))
			.map(([path, content]) => {
				const slug = fileSlug(path)
				const body = stripFrontmatter(content)

				// A section missing from the map shows its own heading and is listed
				// in `untitledSections`, which `check:skill-docs` refuses before any
				// build. It used to throw here: a skill gaining a file took down every
				// skill page of the site being served.
				if (!titles[slug]) {
					untitledSections.push(path)
				}

				return {
					content: body,
					slug,
					title: titles[slug] ?? /^# (.+)$/m.exec(body)?.[1] ?? slug,
				}
			})
			.sort((a, b) => a.slug.localeCompare(b.slug))
	)
}

export const architecturePatternDocs: SkillDoc[] = buildDocs(
	architectureModules,
	ARCHITECTURE_TITLES,
)

export const backendPatternDocs: SkillDoc[] = buildDocs(
	backendModules,
	BACKEND_TITLES,
)

export const frontendPrimitivesPatternDocs: SkillDoc[] = buildDocs(
	frontendPrimitivesModules,
	PRIMITIVES_TITLES,
)

export const frontendPatternDocs: SkillDoc[] = buildDocs(
	frontendPatternModules,
	FRONTEND_TITLES,
)

export const harnessDocs: SkillDoc[] = buildDocs(harnessModules, HARNESS_TITLES)

export const proofModeDocs: SkillDoc[] = buildDocs(
	proofModeModules,
	DELIVERY_TITLES,
)

export const codeReviewDocs: SkillDoc[] = buildDocs(
	codeReviewModules,
	CODE_REVIEW_TITLES,
)

export const productDiscoveryDocs: SkillDoc[] = buildDocs(
	productDiscoveryModules,
	PRODUCT_DISCOVERY_TITLES,
)

export const blueprintDocs: SkillDoc[] = buildDocs(
	blueprintModules,
	BLUEPRINT_TITLES,
)

export const uxPatternDocs: SkillDoc[] = buildDocs(
	uxPatternModules,
	UX_PATTERN_TITLES,
)

export const modelingPatternDocs: SkillDoc[] = buildDocs(
	modelingPatternModules,
	MODELING_PATTERN_TITLES,
)

export const getHarnessDoc = (slug: string): SkillDoc | undefined =>
	harnessDocs.find((doc) => doc.slug === slug)

export const getProofModeDoc = (slug: string): SkillDoc | undefined =>
	proofModeDocs.find((doc) => doc.slug === slug)

export const getCodeReviewDoc = (slug: string): SkillDoc | undefined =>
	codeReviewDocs.find((doc) => doc.slug === slug)

export const getProductDiscoveryDoc = (slug: string): SkillDoc | undefined =>
	productDiscoveryDocs.find((doc) => doc.slug === slug)

export const getBlueprintDoc = (slug: string): SkillDoc | undefined =>
	blueprintDocs.find((doc) => doc.slug === slug)

export const getArchitecturePatternDoc = (slug: string): SkillDoc | undefined =>
	architecturePatternDocs.find((doc) => doc.slug === slug)

export const getBackendPatternDoc = (slug: string): SkillDoc | undefined =>
	backendPatternDocs.find((doc) => doc.slug === slug)

export const getFrontendPatternDoc = (slug: string): SkillDoc | undefined =>
	frontendPatternDocs.find((doc) => doc.slug === slug)

export const getFrontendPrimitivesPatternDoc = (
	slug: string,
): SkillDoc | undefined =>
	frontendPrimitivesPatternDocs.find((doc) => doc.slug === slug)

export const getModelingPatternDoc = (slug: string): SkillDoc | undefined =>
	modelingPatternDocs.find((doc) => doc.slug === slug)

export const getUxPatternDoc = (slug: string): SkillDoc | undefined =>
	uxPatternDocs.find((doc) => doc.slug === slug)
