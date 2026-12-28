import {
	ChefHatIcon,
	CoffeeIcon,
	DonutIcon,
	FlameIcon,
	type IconComponent,
	LeafIcon,
	PillIcon,
	ShoppingBasketIcon,
	SnowflakeIcon,
	SoupIcon,
	WineIcon,
} from '@turystack/react-icons'

import { money, todayAt } from '@/components/audiences/customer/copy'

/**
 * The catalogue every Customer screen draws from: one neighbourhood of stores,
 * so the Home, the list, the search and the store page all describe the same
 * place and a reader can follow one store from shelf to checkout.
 *
 * Each record carries the shapes the contract would hand the screen: raw
 * values (cents, metres, minutes, dates) that the screen formats, a `can`
 * verdict per verb with the catalogue reason when it is refused, and counts
 * that come from a counts read (CTL-13), never from the rows on screen.
 */

/** One verb's verdict on one record: allowed, or refused with the reason. */
export type Verdict =
	| {
			allowed: true
	  }
	| {
			allowed: false
			reason: string
	  }

const allowed: Verdict = {
	allowed: true,
}

function refused(reason: string): Verdict {
	return {
		allowed: false,
		reason,
	}
}

/** The reason an action is inert, or nothing when the verdict allows it. */
export function reasonOf(verdict: Verdict): string | undefined {
	return verdict.allowed ? undefined : verdict.reason
}

/**
 * The counts read of a list (CTL-13): `by` holds every value of the sliced
 * field, zero included, and `total` is the list without a filter on it.
 */
export type CountsRead<Value extends string> = {
	by: Record<Value, number>
	field: string
	total: number
}

/** Whether a store takes orders right now — the one status a shopper scans for. */
export type StoreHours =
	| {
			closesAt: Date
			status: 'open'
	  }
	| {
			opensAt: Date
			status: 'closed'
	  }

/** The verbs a store publishes a verdict for. */
export type StoreCan = {
	favourite: Verdict
	order: Verdict
	report: Verdict
}

export type Store = {
	can: StoreCan
	category: string
	distanceMetres: number
	/** The delivery window the product quotes, in minutes. */
	eta: readonly [
		number,
		number,
	]
	/** Delivery fee in integer cents; 0 is a value — free delivery. */
	feeCents: number
	hours: StoreHours
	icon: IconComponent
	id: string
	/**
	 * The store's cover. Some stores carry a small original illustration from
	 * `public/audiences/`; the rest stay empty on purpose, so the same shelf
	 * shows `Image` loaded and its stand-in in the photo's frame side by side.
	 */
	image: string
	initials: string
	name: string
	promo?: string
	rating: number
	reviews: number
	/** Whether this shopper saved it — part of the read, not the screen's guess. */
	saved: boolean
}

const OPEN_LATE = {
	closesAt: todayAt(23, 30),
	status: 'open',
} as const

/** Ordered from before, so a report is allowed; a store never used is not. */
function storeCan(orderedBefore: boolean, hours: StoreHours): StoreCan {
	return {
		favourite: allowed,
		order:
			hours.status === 'open'
				? allowed
				: refused('Closed right now. You can order once it opens.'),
		report: orderedBefore
			? allowed
			: refused('You can report a store after ordering from it.'),
	}
}

type StoreRow = Omit<Store, 'can'> & {
	orderedBefore: boolean
}

const STORE_ROWS: StoreRow[] = [
	{
		category: 'Bakery',
		distanceMetres: 800,
		eta: [
			15,
			25,
		],
		feeCents: 0,
		hours: OPEN_LATE,
		icon: CoffeeIcon,
		id: 'aurora',
		image: '/audiences/store-bakery.svg',
		initials: 'PA',
		name: 'Padaria Aurora',
		orderedBefore: true,
		promo: '20% off breakfast',
		rating: 4.9,
		reviews: 2100,
		saved: true,
	},
	{
		category: 'Pizza',
		distanceMetres: 1400,
		eta: [
			25,
			35,
		],
		feeCents: 499,
		hours: OPEN_LATE,
		icon: ChefHatIcon,
		id: 'forno',
		image: '/audiences/store-pizza.svg',
		initials: 'FV',
		name: 'Forno Vila Madalena',
		orderedBefore: true,
		rating: 4.8,
		reviews: 3400,
		saved: false,
	},
	{
		category: 'Japanese',
		distanceMetres: 2100,
		eta: [
			35,
			45,
		],
		feeCents: 690,
		hours: OPEN_LATE,
		icon: SoupIcon,
		id: 'kaizen',
		image: '',
		initials: 'KS',
		name: 'Kaizen Sushi Bar',
		orderedBefore: false,
		promo: `Free delivery over ${money(8_000)}`,
		rating: 4.7,
		reviews: 1800,
		saved: false,
	},
	{
		category: 'Healthy',
		distanceMetres: 600,
		eta: [
			10,
			20,
		],
		feeCents: 299,
		hours: OPEN_LATE,
		icon: LeafIcon,
		id: 'verde',
		image: '',
		initials: 'VV',
		name: 'Verde Vivo Saladas',
		orderedBefore: false,
		rating: 4.6,
		reviews: 940,
		saved: false,
	},
	{
		category: 'Burgers',
		distanceMetres: 1900,
		eta: [
			30,
			40,
		],
		feeCents: 0,
		hours: OPEN_LATE,
		icon: FlameIcon,
		id: 'brasa',
		image: '/audiences/store-burger.svg',
		initials: 'BB',
		name: 'Brasa Burger Co.',
		orderedBefore: false,
		promo: `Combo for ${money(3_990)}`,
		rating: 4.5,
		reviews: 5200,
		saved: false,
	},
	{
		category: 'Coffee',
		distanceMetres: 400,
		eta: [
			10,
			15,
		],
		feeCents: 199,
		hours: OPEN_LATE,
		icon: CoffeeIcon,
		id: 'grao',
		image: '/audiences/store-cafe.svg',
		initials: 'GT',
		name: 'Grão Torrado Café',
		orderedBefore: true,
		rating: 4.9,
		reviews: 760,
		saved: true,
	},
	{
		category: 'Desserts',
		distanceMetres: 2600,
		eta: [
			30,
			45,
		],
		feeCents: 549,
		// The one exception on the shelf: closed, so its card says when it opens.
		hours: {
			opensAt: todayAt(18),
			status: 'closed',
		},
		icon: DonutIcon,
		id: 'doce',
		image: '/audiences/store-sweets.svg',
		initials: 'DM',
		name: 'Doce Maria Confeitaria',
		orderedBefore: false,
		rating: 4.8,
		reviews: 1100,
		saved: false,
	},
	{
		category: 'Grocery',
		distanceMetres: 1100,
		eta: [
			20,
			30,
		],
		feeCents: 0,
		hours: OPEN_LATE,
		icon: ShoppingBasketIcon,
		id: 'mercado',
		image: '',
		initials: 'MC',
		name: 'Mercado da Esquina',
		orderedBefore: false,
		promo: `${money(1_500)} off your first order`,
		rating: 4.4,
		reviews: 3900,
		saved: false,
	},
]

export const STORES: Store[] = STORE_ROWS.map(({ orderedBefore, ...row }) => ({
	...row,
	can: storeCan(orderedBefore, row.hours),
}))

/** The stores a pizza search answers with. */
export const PIZZA_STORES = STORES.filter((store) =>
	[
		'forno',
		'brasa',
		'mercado',
		'aurora',
	].includes(store.id),
)

/**
 * The restaurants collection's counts read, one per yes/no filter, with the
 * other filters and the address applied: `true` is what the chip would show.
 */
export const STORE_FLAG_COUNTS: Record<
	'free_delivery' | 'has_offer' | 'under_30_min',
	CountsRead<'true' | 'false'>
> = {
	free_delivery: {
		by: {
			false: 52,
			true: 34,
		},
		field: 'free_delivery',
		total: 86,
	},
	has_offer: {
		by: {
			false: 74,
			true: 12,
		},
		field: 'has_offer',
		total: 86,
	},
	under_30_min: {
		by: {
			false: 45,
			true: 41,
		},
		field: 'under_30_min',
		total: 86,
	},
}

/** Stores open now at the address — the collection's `total`. */
export const OPEN_STORE_TOTAL = STORE_FLAG_COUNTS.free_delivery.total

export type SearchKind = 'stores' | 'dishes' | 'grocery' | 'offers'

/**
 * The totals a free-text search answers with, from its facets (SRC-5): the
 * index counts a text match, never the hits on screen. `total` is every hit;
 * an offer is also a store or a dish, so the kinds overlap.
 */
export const PIZZA_SEARCH_FACETS: CountsRead<SearchKind> = {
	by: {
		dishes: 140,
		grocery: 3,
		offers: 6,
		stores: 24,
	},
	field: 'kind',
	total: 167,
}

export type Category = {
	icon: IconComponent
	id: string
	label: string
}

export const CATEGORIES: Category[] = [
	{
		icon: ChefHatIcon,
		id: 'pizza',
		label: 'Pizza',
	},
	{
		icon: SoupIcon,
		id: 'japanese',
		label: 'Japanese',
	},
	{
		icon: FlameIcon,
		id: 'burgers',
		label: 'Burgers',
	},
	{
		icon: LeafIcon,
		id: 'healthy',
		label: 'Healthy',
	},
	{
		icon: CoffeeIcon,
		id: 'bakery',
		label: 'Bakery',
	},
	{
		icon: CoffeeIcon,
		id: 'coffee',
		label: 'Coffee',
	},
	{
		icon: DonutIcon,
		id: 'desserts',
		label: 'Desserts',
	},
	{
		icon: SnowflakeIcon,
		id: 'ice-cream',
		label: 'Ice cream',
	},
	{
		icon: SoupIcon,
		id: 'soups',
		label: 'Soups',
	},
	{
		icon: ShoppingBasketIcon,
		id: 'grocery',
		label: 'Grocery',
	},
	{
		icon: PillIcon,
		id: 'pharmacy',
		label: 'Pharmacy',
	},
	{
		icon: WineIcon,
		id: 'drinks',
		label: 'Drinks',
	},
]

export type Dish = {
	can: {
		add: Verdict
	}
	description: string
	id: string
	/** The dish photo; an illustration or empty, like `Store.image`. */
	image: string
	name: string
	priceCents: number
	soldOut: boolean
	store: string
	tag?: string
}

type DishRow = Omit<Dish, 'can'>

const DISH_ROWS: DishRow[] = [
	{
		description: 'Tomato, fior di latte, basil and olive oil. 8 slices.',
		id: 'margherita',
		image: '/audiences/dish-pizza.svg',
		name: 'Margherita',
		priceCents: 5490,
		soldOut: false,
		store: 'Forno Vila Madalena',
		tag: 'Most ordered',
	},
	{
		description: 'Calabresa, red onion and black olives. 8 slices.',
		id: 'calabresa',
		image: '/audiences/dish-calabresa.svg',
		name: 'Calabresa',
		priceCents: 5890,
		soldOut: false,
		store: 'Forno Vila Madalena',
	},
	{
		description: 'Four cheeses: mozzarella, gorgonzola, parmesan, catupiry.',
		id: 'quatro-queijos',
		image: '',
		name: 'Quatro queijos',
		priceCents: 6290,
		soldOut: false,
		store: 'Forno Vila Madalena',
		tag: 'New',
	},
	{
		description: 'Mortadella, burrata and pistachio pesto. 8 slices.',
		id: 'mortadela',
		image: '',
		name: 'Mortadela e burrata',
		priceCents: 6990,
		// The exception on the menu: sold out, so its add button says why.
		soldOut: true,
		store: 'Forno Vila Madalena',
	},
	{
		description: 'Crushed tomato, garlic and oregano. No cheese.',
		id: 'marinara',
		image: '',
		name: 'Marinara',
		priceCents: 4490,
		soldOut: false,
		store: 'Forno Vila Madalena',
	},
	{
		description: 'Chocolate, strawberries and condensed milk. 4 slices.',
		id: 'brigadeiro',
		image: '',
		name: 'Sweet brigadeiro',
		priceCents: 3990,
		soldOut: false,
		store: 'Forno Vila Madalena',
	},
]

export const DISHES: Dish[] = DISH_ROWS.map((row) => ({
	...row,
	can: {
		add: row.soldOut
			? refused('Sold out for today. It is back tomorrow from 11:00.')
			: allowed,
	},
}))

export const CUSTOMER = {
	address: 'Rua Harmonia, 412 — Vila Madalena',
	email: 'melissa.campos@example.com',
	initials: 'MC',
	name: 'Melissa Campos',
	street: 'Rua Harmonia, 412',
}

/** What sits in the cart: a count from the cart read, not from its rows. */
export const CART_ITEM_COUNT = 4
