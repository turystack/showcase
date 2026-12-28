import cards from './library-catalog.json'

import { libraries } from '@/data/libraries'

/** How much an agent, or a person, has to ask before using a library. */
export type CatalogLevel = 'always' | 'when-needed' | 'with-approval'

export type CatalogApproval = {
	name: string
	reason: string
}

export type CatalogEntry = {
	library: string
	level: CatalogLevel
	area: string
	purpose: string
	useWhen: string
	instead: string
	requires: string
	approvals: CatalogApproval[]
	/** The library's own pages. */
	href: (typeof libraries)[number]['href']
}

export const catalogLevels: Record<
	CatalogLevel,
	{
		label: string
		meaning: string
	}
> = {
	always: {
		label: 'Always',
		meaning: 'Use it and ask nothing.',
	},
	'when-needed': {
		label: 'When needed',
		meaning:
			'Mandatory once somebody can point at the need. Until then it stays out.',
	},
	'with-approval': {
		label: 'With an ok',
		meaning:
			'It brings a new service, account or cost. Ask first, with the alternative.',
	},
}

/**
 * The cards, each tied to its page. A card with no entry in `libraries.tsx`
 * throws here, and `check:library-catalog` refuses one with no route.
 */
export const catalogEntries: CatalogEntry[] = cards.libraries.map((card) => {
	const page = libraries.find(
		(library) => library.name === `@turystack/${card.library}`,
	)

	if (!page) {
		throw new Error(`the catalog names ${card.library}, which has no page`)
	}

	return {
		...card,
		href: page.href,
		level: card.level as CatalogLevel,
	}
})

const LEVEL_ORDER = Object.keys(catalogLevels)

/** The areas in the order of the catalogue, each with its rows by level. */
export function catalogAreas(entries: CatalogEntry[]) {
	return cards.areas
		.map((area) => ({
			area,
			entries: entries
				.filter((entry) => entry.area === area)
				.sort(
					(left, right) =>
						LEVEL_ORDER.indexOf(left.level) - LEVEL_ORDER.indexOf(right.level),
				),
		}))
		.filter((group) => group.entries.length > 0)
}

/** What asks for an ok, by the thing that costs, with who brings it. */
export function catalogApprovals() {
	const names = new Map<
		string,
		{
			entry: CatalogEntry
			reason: string
		}[]
	>()

	for (const entry of catalogEntries) {
		for (const { name, reason } of entry.approvals) {
			names.set(name, [
				...(names.get(name) ?? []),
				{
					entry,
					reason,
				},
			])
		}
	}

	return [
		...names,
	].map(([name, sources]) => ({
		name,
		sources,
	}))
}
