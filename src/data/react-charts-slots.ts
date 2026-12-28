import {
	CHART_SLOTS,
	type ChartSlot,
	SPARKLINE_SLOTS,
	type SparklineSlot,
	slotClass,
} from '@turystack/react-charts'

/**
 * The slots react-charts paints.
 *
 * The names are the package's own exports — `CHART_SLOTS` and friends — so a
 * slot it grows or drops reaches this table, the Theme lab's scaffold and the
 * theme prompt without anyone remembering. What cannot be derived — where a
 * slot lands and what it is for — is written here, and the `Record` types make
 * a slot without a description a type error rather than a silent gap.
 */

export type ChartSlotRow = {
	/** The class a theme targets. */
	className: string
	description: string
	/** The element the slot lands on. */
	element: string
}

type Detail = {
	description: string
	element: string
}

const CHART: Record<ChartSlot, Detail> = {
	caption: {
		description: 'The visually hidden title and summary of the figure.',
		element: 'figcaption',
	},
	centerLabel: {
		description: 'Donut only: the centerLabel laid over the hole.',
		element: 'div',
	},
	empty: {
		description: 'The dashed frame shown instead of the plot when empty.',
		element: 'div',
	},
	frame: {
		description: 'The plot ECharts draws into; its height is the plot’s.',
		element: 'div',
	},
	legend: {
		description: 'The row of series under the plot.',
		element: 'ul',
	},
	legendItem: {
		description: 'One series in the legend: swatch and name.',
		element: 'li',
	},
	loadingText: {
		description: 'The visually hidden status read while loading.',
		element: 'span',
	},
	plot: {
		description: 'Donut with centerLabel: holds the frame and the label.',
		element: 'div',
	},
	root: {
		description: 'The figure: data-height, data-type, data-orientation.',
		element: 'figure',
	},
	skeleton: {
		description: 'The pulsing placeholder the size of the plot.',
		element: 'div',
	},
	swatch: {
		description: 'The colour square of a series, in legend and tooltip.',
		element: 'span',
	},
	swatchCompare: {
		description: 'The dashed mark of the previous period.',
		element: 'span',
	},
	tooltip: {
		description: 'The box that follows the pointer or the arrow keys.',
		element: 'div',
	},
	tooltipLabel: {
		description: 'The row or slice name at the top of the tooltip.',
		element: 'span',
	},
	tooltipName: {
		description: 'A series name inside the tooltip.',
		element: 'span',
	},
	tooltipRow: {
		description: 'One series in the tooltip: swatch, name and value.',
		element: 'div',
	},
	tooltipShare: {
		description: 'Donut only: the slice’s share of the whole, e.g. 42%.',
		element: 'span',
	},
	tooltipValue: {
		description: 'A formatted value inside the tooltip.',
		element: 'span',
	},
}

const SPARKLINE: Record<SparklineSlot, Detail> = {
	root: {
		description: 'The trend. Carries data-height and data-trend.',
		element: 'div',
	},
}

function rows<Slot extends string>(
	component: string,
	slots: readonly Slot[],
	details: Record<Slot, Detail>,
): ChartSlotRow[] {
	return slots.map((slot) => ({
		className: slotClass(component, slot),
		description: details[slot].description,
		element: details[slot].element,
	}))
}

export const chartSlots: ChartSlotRow[] = rows('chart', CHART_SLOTS, CHART)

export const sparklineSlots: ChartSlotRow[] = rows(
	'sparkline',
	SPARKLINE_SLOTS,
	SPARKLINE,
)

/** Every class a theme can target, by component, for the Theme lab. */
export const reactChartsClasses: {
	slots: string[]
	slug: string
}[] = [
	{
		slots: chartSlots.map((slot) => slot.className),
		slug: 'chart',
	},
	{
		slots: sparklineSlots.map((slot) => slot.className),
		slug: 'sparkline',
	},
]
