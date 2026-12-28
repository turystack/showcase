import {
	ArrowLeftIcon,
	ArrowRightIcon,
	BackpackIcon,
	CircleCheckIcon,
	DownloadIcon,
	HeadphonesIcon,
	LampIcon,
	ReceiptIcon,
	SearchIcon,
	ShoppingCartIcon,
	SmartphoneIcon,
	SofaIcon,
	StarFilledIcon,
	Trash2Icon,
	TruckIcon,
	Undo2Icon,
} from '@turystack/react-icons'
import {
	Badge,
	Box,
	Button,
	Card,
	Carousel,
	Confirm,
	CopyButton,
	DateText,
	DescriptionList,
	EmptyState,
	Flex,
	Form,
	Grid,
	Image,
	Input,
	Layout,
	MaskInput,
	MoneyText,
	NumberInput,
	Page,
	Radio,
	Rating,
	Search,
	SegmentedControl,
	Select,
	Separator,
	Sheet,
	Typography,
} from '@turystack/react-ui'
import { type ReactNode, useState } from 'react'

import { AcmeLogo } from '@/components/audiences/acme-logo'
import {
	BUYER,
	CardFields,
	CheckoutFormat,
	CheckoutShell,
	CompactSummary,
	Consent,
	FormError,
	Identity,
	LegalLinks,
	MethodTabs,
	PayButton,
	PaymentTitle,
	PixCondition,
	PixPanel,
	ResultHeadline,
	SummaryLine,
} from '@/components/audiences/checkout/checkout-shared'
import { plural, REASONS } from '@/components/audiences/checkout/copy'

/**
 * A small general store from the shelf to the placed order: a catalogue, its
 * categories, one product's page, the cart, and the store's own checkout —
 * delivery, shipping and a one-off payment — with what comes after it.
 *
 * The variants are entry points into one live page. Category, search, cart
 * lines, the open product, the shipping option and the payment method are
 * state seeded from the variant, so a card opens its product, Add to cart
 * fills the drawer, the cart reprices as the quantities move, "Finalizar
 * compra" opens the checkout, and the shipping and the method reprice it.
 *
 * - `catalog` — every product in a grid, the categories above it, the search
 * - `category-filtered` — one category, with the trail back to everything
 * - `search-empty` — a query that matches nothing, and the way to clear it
 * - `item-detail` — one product: option, quantity, Add to cart, related items
 * - `cart` — the lines with their quantities, the totals and the way out
 * - `cart-empty` — nothing in the cart yet, and the way back to the shelves
 * - `cart-drawer` — the cart in a sheet over the catalogue
 * - `order-checkout` — the split checkout: delivery, shipping, card open
 * - `order-pix` — the same page with Pix chosen, and its discount
 * - `order-boleto` — the same page with the boleto chosen
 * - `order-card-declined` — the card refused, above the pay button
 * - `order-pix-waiting` — paid with Pix: the QR code and the countdown
 * - `order-confirmed` — the order placed: items, delivery and payment
 *
 * Amounts are integer cents. Normal shipping is free from R$ 999,00; Pix
 * takes 5% off the products.
 */
export type StorefrontVariant =
	| 'catalog'
	| 'category-filtered'
	| 'search-empty'
	| 'item-detail'
	| 'cart'
	| 'cart-empty'
	| 'cart-drawer'
	| 'order-checkout'
	| 'order-pix'
	| 'order-boleto'
	| 'order-card-declined'
	| 'order-pix-waiting'
	| 'order-confirmed'

type CategoryId =
	| 'electronics'
	| 'phones'
	| 'furniture'
	| 'lighting'
	| 'accessories'

type Category = {
	id: CategoryId
	label: string
	icon: typeof HeadphonesIcon
	/** Every product of the category shares one illustration. */
	image: string
}

const CATEGORIES: Category[] = [
	{
		icon: HeadphonesIcon,
		id: 'electronics',
		image: '/audiences/product-headphones.svg',
		label: 'Eletrônicos',
	},
	{
		icon: SmartphoneIcon,
		id: 'phones',
		image: '/audiences/product-phone.svg',
		label: 'Celulares',
	},
	{
		icon: SofaIcon,
		id: 'furniture',
		image: '/audiences/product-sofa.svg',
		label: 'Móveis',
	},
	{
		icon: LampIcon,
		id: 'lighting',
		image: '/audiences/product-lamp.svg',
		label: 'Iluminação',
	},
	{
		icon: BackpackIcon,
		id: 'accessories',
		image: '/audiences/product-accessory.svg',
		label: 'Acessórios',
	},
]

function categoryOf(id: CategoryId): Category {
	return CATEGORIES.find((category) => category.id === id) ?? CATEGORIES[0]
}

type Product = {
	id: string
	name: string
	categoryId: CategoryId
	/** Cents. */
	price: number
	rating: number
	reviewCount: number
	description: string
	badge?: string
	/** The one choice a product asks for before the cart, when it has one. */
	option?: {
		label: string
		valueList: string[]
	}
}

const COLORS = {
	label: 'Cor',
	valueList: [
		'Preto',
		'Branco',
		'Azul',
	],
}

const STORAGE_SIZES = {
	label: 'Armazenamento',
	valueList: [
		'128 GB',
		'256 GB',
	],
}

const PRODUCTS: Product[] = [
	{
		badge: 'Mais vendido',
		categoryId: 'electronics',
		description:
			'Fone sem fio com cancelamento de ruído e até 30 horas de bateria.',
		id: 'aurora',
		name: 'Fone Aurora',
		option: COLORS,
		price: 89900,
		rating: 4.8,
		reviewCount: 42,
	},
	{
		categoryId: 'electronics',
		description:
			'Caixa de som portátil, à prova d’água, com 12 horas de bateria.',
		id: 'pulse',
		name: 'Caixa de som Pulse',
		option: COLORS,
		price: 54900,
		rating: 4.6,
		reviewCount: 18,
	},
	{
		badge: 'Novo',
		categoryId: 'electronics',
		description: 'Fone de estúdio com cabo removível e almofadas macias.',
		id: 'studio',
		name: 'Fone Studio Pro',
		price: 149000,
		rating: 4.7,
		reviewCount: 9,
	},
	{
		categoryId: 'phones',
		description: 'Tela de 6,5", câmera dupla e bateria para o dia inteiro.',
		id: 'nova',
		name: 'Smartphone Nova',
		option: STORAGE_SIZES,
		price: 299900,
		rating: 4.7,
		reviewCount: 27,
	},
	{
		categoryId: 'phones',
		description: 'O essencial do Nova, mais leve e por menos.',
		id: 'nova-lite',
		name: 'Smartphone Nova Lite',
		option: STORAGE_SIZES,
		price: 179900,
		rating: 4.5,
		reviewCount: 12,
	},
	{
		badge: 'Mais vendido',
		categoryId: 'furniture',
		description: 'Sofá de três lugares em linho, com almofadas removíveis.',
		id: 'lino',
		name: 'Sofá Lino 3 lugares',
		option: {
			label: 'Cor',
			valueList: [
				'Areia',
				'Grafite',
				'Verde',
			],
		},
		price: 349000,
		rating: 4.8,
		reviewCount: 56,
	},
	{
		categoryId: 'furniture',
		description: 'Poltrona de leitura com pés de madeira maciça.',
		id: 'lume',
		name: 'Poltrona Lume',
		price: 129000,
		rating: 4.4,
		reviewCount: 9,
	},
	{
		categoryId: 'lighting',
		description: 'Luminária de mesa articulada, com luz quente e regulável.',
		id: 'arco',
		name: 'Luminária de mesa Arco',
		price: 24900,
		rating: 4.6,
		reviewCount: 38,
	},
	{
		categoryId: 'lighting',
		description: 'Luminária de piso de 1,6 m para iluminar a sala inteira.',
		id: 'haste',
		name: 'Luminária de piso Haste',
		price: 69000,
		rating: 4.5,
		reviewCount: 21,
	},
	{
		categoryId: 'accessories',
		description: 'Mochila urbana com compartimento acolchoado para notebook.',
		id: 'mochila',
		name: 'Mochila Urbana',
		option: COLORS,
		price: 34900,
		rating: 4.7,
		reviewCount: 64,
	},
	{
		categoryId: 'accessories',
		description: 'Carteira de couro com seis divisórias para cartões.',
		id: 'carteira',
		name: 'Carteira de couro',
		price: 15900,
		rating: 4.6,
		reviewCount: 47,
	},
	{
		categoryId: 'accessories',
		description: 'Relógio analógico de mostrador limpo e pulseira trocável.',
		id: 'relogio',
		name: 'Relógio Minimal',
		option: {
			label: 'Pulseira',
			valueList: [
				'Couro',
				'Aço',
				'Silicone',
			],
		},
		price: 59900,
		rating: 4.8,
		reviewCount: 15,
	},
]

function productOf(id: string): Product {
	return PRODUCTS.find((product) => product.id === id) ?? PRODUCTS[0]
}

type CartLine = {
	productId: string
	option?: string
	quantity: number
}

const FILLED_CART: CartLine[] = [
	{
		option: 'Preto',
		productId: 'aurora',
		quantity: 1,
	},
	{
		productId: 'lume',
		quantity: 1,
	},
	{
		productId: 'carteira',
		quantity: 2,
	},
]

/** From this subtotal on, normal shipping is free. */
const FREE_SHIPPING_FROM = 99900

/** Interest-free installments the price is also shown in. */
const INSTALLMENTS = 10

type ShippingId = 'normal' | 'express'

type ShippingOption = {
	id: ShippingId
	label: string
	/** "5 a 8 dias úteis" — how long it takes. */
	days: string
	/** When it arrives for an order placed today, 20/11. */
	arrival: string
	/** Cents. */
	price: number
}

const SHIPPING_OPTIONS: ShippingOption[] = [
	{
		arrival: 'entre 27/11 e 02/12',
		days: '5 a 8 dias úteis',
		id: 'normal',
		label: 'Normal',
		price: 4990,
	},
	{
		arrival: 'entre 23/11 e 24/11',
		days: '1 a 2 dias úteis',
		id: 'express',
		label: 'Expressa',
		price: 8990,
	},
]

function shippingOf(id: ShippingId): ShippingOption {
	return (
		SHIPPING_OPTIONS.find((option) => option.id === id) ?? SHIPPING_OPTIONS[0]
	)
}

type Method = 'card' | 'pix' | 'boleto'

/** What Pix takes off the products, in whole percent. */
const PIX_DISCOUNT_PERCENT = 5

/** The order every post-checkout screen shows. */
const ORDER_NUMBER = '10482'

/** Where Melissa's orders go — the same address the checkout prefills. */
const DELIVERY_ADDRESS =
	'Rua Augusta, 1500, sala 4 · Consolação · São Paulo — SP · 01310-300'

/** Three business days after today, 20/11. */
const BOLETO_DUE = '2026-11-25T12:00:00-03:00'

const BOLETO_LINE = '34191.79001 01043.510047 91020.150008 6 12860000250700'

/** What the order pays for, once placed: the cart then, and the choices. */
type PlacedOrder = {
	cartLineList: CartLine[]
	installmentCount: number
	method: Method
	shippingId: ShippingId
}

type View =
	| 'catalog'
	| 'detail'
	| 'cart'
	| 'checkout'
	| 'pix-waiting'
	| 'confirmed'

type Scenario = {
	view: View
	categoryId?: CategoryId
	query?: string
	productId?: string
	cartLineList: CartLine[]
	drawerOpen?: boolean
	method?: Method
	shippingId?: ShippingId
	/** The card was refused on the last try. */
	declined?: boolean
	placedOrder?: PlacedOrder
}

const SCENARIOS: Record<StorefrontVariant, Scenario> = {
	cart: {
		cartLineList: FILLED_CART,
		view: 'cart',
	},
	'cart-drawer': {
		cartLineList: FILLED_CART,
		drawerOpen: true,
		view: 'catalog',
	},
	'cart-empty': {
		cartLineList: [],
		view: 'cart',
	},
	catalog: {
		cartLineList: FILLED_CART,
		view: 'catalog',
	},
	'category-filtered': {
		cartLineList: FILLED_CART,
		categoryId: 'electronics',
		view: 'catalog',
	},
	'item-detail': {
		cartLineList: FILLED_CART,
		productId: 'aurora',
		view: 'detail',
	},
	'order-boleto': {
		cartLineList: FILLED_CART,
		method: 'boleto',
		view: 'checkout',
	},
	'order-card-declined': {
		cartLineList: FILLED_CART,
		declined: true,
		view: 'checkout',
	},
	'order-checkout': {
		cartLineList: FILLED_CART,
		view: 'checkout',
	},
	'order-confirmed': {
		cartLineList: [],
		placedOrder: {
			cartLineList: FILLED_CART,
			installmentCount: INSTALLMENTS,
			method: 'card',
			shippingId: 'normal',
		},
		view: 'confirmed',
	},
	'order-pix': {
		cartLineList: FILLED_CART,
		method: 'pix',
		view: 'checkout',
	},
	'order-pix-waiting': {
		cartLineList: FILLED_CART,
		method: 'pix',
		view: 'pix-waiting',
	},
	'search-empty': {
		cartLineList: FILLED_CART,
		query: 'guarda-chuva',
		view: 'catalog',
	},
}

/** Lower-cased and without accents, so "luminaria" finds "Luminária". */
function normalized(text: string): string {
	return text
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
}

function lineTotal(line: CartLine): number {
	return productOf(line.productId).price * line.quantity
}

type OrderAmounts = {
	subtotal: number
	shipping: number
	/** Positive cents taken off; zero off Pix. */
	pixDiscount: number
	total: number
}

/**
 * Every figure of an order, from its lines and choices: the cart, the drawer,
 * the checkout and the placed order all read their totals from here.
 */
function amountsOf(
	cartLineList: CartLine[],
	shippingId: ShippingId = 'normal',
	method?: Method,
): OrderAmounts {
	const subtotal = cartLineList.reduce((sum, line) => sum + lineTotal(line), 0)
	const shipping =
		shippingId === 'normal' && subtotal >= FREE_SHIPPING_FROM
			? 0
			: shippingOf(shippingId).price
	const pixDiscount =
		method === 'pix' ? Math.round((subtotal * PIX_DISCOUNT_PERCENT) / 100) : 0

	return {
		pixDiscount,
		shipping,
		subtotal,
		total: subtotal + shipping - pixDiscount,
	}
}

/** One field of a Pix BR Code: id, two-digit length, value. */
function emvField(id: string, value: string): string {
	return `${id}${String(value.length).padStart(2, '0')}${value}`
}

/** CRC16-CCITT (0x1021, from 0xFFFF), the checksum a BR Code ends with. */
function crc16(payload: string): string {
	let crc = 0xffff

	for (const character of payload) {
		crc ^= (character.codePointAt(0) ?? 0) << 8
		for (let bit = 0; bit < 8; bit++) {
			crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1
			crc &= 0xffff
		}
	}

	return crc.toString(16).toUpperCase().padStart(4, '0')
}

/**
 * The order's Pix "copia e cola" in the EMV BR Code layout, for the amount it
 * comes to. The key is the RFC 4122 example UUID, so it is well formed and
 * pays no one.
 */
function pixCodeOf(amount: number): string {
	const payload = [
		emvField('00', '01'),
		emvField(
			'26',
			emvField('00', 'br.gov.bcb.pix') +
				emvField('01', '123e4567-e89b-12d3-a456-426614174000'),
		),
		emvField('52', '0000'),
		emvField('53', '986'),
		emvField('54', (amount / 100).toFixed(2)),
		emvField('58', 'BR'),
		emvField('59', 'ACME COMERCIO LTDA'),
		emvField('60', 'SAO PAULO'),
		emvField('62', emvField('05', `ACMELOJA${ORDER_NUMBER}`)),
		'6304',
	].join('')

	return payload + crc16(payload)
}

/* ------------------------------------------------------------------ */
/* Pieces                                                               */
/* ------------------------------------------------------------------ */

/** The star and the average, with how many reviews it is made of. */
function RatingSummary({ product }: { product: Product }) {
	return (
		<Flex
			align="center"
			gap="xs"
		>
			<StarFilledIcon size={14} />
			<Typography
				component="span"
				size="xs"
				tabular
				variant="muted"
			>
				{product.rating.toLocaleString('pt-BR')} ({product.reviewCount})
			</Typography>
		</Flex>
	)
}

/**
 * One product on a shelf. The whole card links to the product's page; the
 * click is taken over so the page opens in place.
 */
function ProductCard({
	headingLevel,
	onOpen,
	product,
}: {
	/** h2 straight under the page's h1, h3 under a section's h2. */
	headingLevel: 'h2' | 'h3'
	onOpen: (productId: string) => void
	product: Product
}) {
	const category = categoryOf(product.categoryId)

	return (
		<Card
			ariaLabel={product.name}
			height="full"
			href={`#produto-${product.id}`}
			onClick={(event) => {
				event.preventDefault()
				onOpen(product.id)
			}}
			size="sm"
		>
			<Card.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="sm"
				>
					<Image
						alt={product.name}
						fallback={<category.icon />}
						ratio="square"
						rounded="lg"
						src={category.image}
					/>
					<Flex
						align="center"
						gap="xs"
						justify="between"
					>
						<Typography
							component="span"
							size="xs"
							variant="muted"
						>
							{category.label}
						</Typography>
						{product.badge && (
							<Badge
								size="sm"
								variant="secondary"
							>
								{product.badge}
							</Badge>
						)}
					</Flex>
					<Typography
						component={headingLevel}
						size="sm"
						truncate
						weight="semibold"
					>
						{product.name}
					</Typography>
					<RatingSummary product={product} />
					<MoneyText
						size="base"
						value={product.price}
						weight="semibold"
					/>
				</Flex>
			</Card.Content>
		</Card>
	)
}

/** The category pills: every category, plus All. */
function CategoryPills({
	categoryId,
	onChange,
}: {
	categoryId?: CategoryId
	onChange: (categoryId?: CategoryId) => void
}) {
	return (
		<Flex
			gap="xs"
			wrap="wrap"
		>
			<Button
				current={categoryId === undefined}
				onClick={() => onChange(undefined)}
				shape="pill"
				size="sm"
				variant={categoryId === undefined ? 'default' : 'outline'}
			>
				Todos
			</Button>
			{CATEGORIES.map((category) => (
				<Button
					current={categoryId === category.id}
					key={category.id}
					leftSection={<category.icon size={14} />}
					onClick={() => onChange(category.id)}
					shape="pill"
					size="sm"
					variant={categoryId === category.id ? 'default' : 'outline'}
				>
					{category.label}
				</Button>
			))}
		</Flex>
	)
}

/**
 * One line of the cart: the product, its option, the quantity and what the
 * line costs. The drawer and the cart page draw the same line.
 *
 * Taking a line out confirms first (UST-7), from the bin and from Decrease
 * at one unit alike — so Decrease is never a dead button at 1: below one it
 * asks to remove, and "Manter no carrinho" leaves the line as it was.
 */
function CartLineRow({
	line,
	onQuantityChange,
	onRemove,
}: {
	line: CartLine
	onQuantityChange: (quantity: number) => void
	onRemove: () => void
}) {
	const product = productOf(line.productId)
	const category = categoryOf(product.categoryId)
	const [removing, setRemoving] = useState(false)

	return (
		<Grid
			columns={4}
			gap="md"
		>
			<Confirm
				cancelText="Manter no carrinho"
				confirmProps={{
					variant: 'destructive',
				}}
				confirmText="Remover"
				description="O item sai do carrinho. Você pode adicioná-lo de novo pela loja."
				onClose={() => setRemoving(false)}
				onConfirm={onRemove}
				open={removing}
				title={`Remover ${product.name} do carrinho?`}
			/>
			<Image
				alt={product.name}
				fallback={<category.icon />}
				ratio="square"
				rounded="md"
				src={category.image}
			/>
			<Grid.Item span={3}>
				<Flex
					align="stretch"
					direction="column"
					gap="sm"
				>
					<Flex
						align="start"
						gap="sm"
						justify="between"
					>
						<Flex
							align="stretch"
							direction="column"
							gap="none"
						>
							<Typography
								component="p"
								size="sm"
								weight="medium"
							>
								{product.name}
							</Typography>
							<Typography
								component="p"
								size="xs"
								variant="muted"
							>
								{line.option && product.option
									? `${product.option.label}: ${line.option}`
									: category.label}
							</Typography>
						</Flex>
						<MoneyText
							size="sm"
							value={lineTotal(line)}
							weight="semibold"
						/>
					</Flex>
					<Flex
						align="center"
						gap="sm"
						justify="between"
					>
						<Box>
							<NumberInput
								ariaLabel={`Quantidade de ${product.name}`}
								max={10}
								min={0}
								onChange={(value) => {
									if (value === 0) {
										setRemoving(true)
										return
									}
									onQuantityChange(value ?? 1)
								}}
								size="sm"
								value={line.quantity}
							/>
						</Box>
						<Button
							ariaLabel={`Remover ${product.name}`}
							onClick={() => setRemoving(true)}
							size="icon-sm"
							variant="ghost"
						>
							<Trash2Icon size={16} />
						</Button>
					</Flex>
				</Flex>
			</Grid.Item>
		</Grid>
	)
}

/** The lines one under the other, ruled apart. */
function CartLineList({
	cartLineList,
	onQuantityChange,
	onRemove,
}: {
	cartLineList: CartLine[]
	onQuantityChange: (index: number, quantity: number) => void
	onRemove: (index: number) => void
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			{cartLineList.map((line, index) => (
				<Flex
					align="stretch"
					direction="column"
					gap="md"
					key={`${line.productId}-${line.option ?? ''}`}
				>
					{index > 0 && <Separator />}
					<CartLineRow
						line={line}
						onQuantityChange={(quantity) => onQuantityChange(index, quantity)}
						onRemove={() => onRemove(index)}
					/>
				</Flex>
			))}
		</Flex>
	)
}

/** Subtotal, shipping and total, for the cart page and the drawer. */
function CartTotals({ cartLineList }: { cartLineList: CartLine[] }) {
	const { shipping, subtotal } = amountsOf(cartLineList)

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			<SummaryLine amount={subtotal}>Subtotal</SummaryLine>
			<SummaryLine
				amount={
					shipping === 0 ? (
						<Typography
							component="span"
							size="sm"
						>
							Grátis
						</Typography>
					) : (
						shipping
					)
				}
			>
				Frete
			</SummaryLine>
			<Separator spacing="sm" />
			<SummaryLine
				amount={subtotal + shipping}
				strong
			>
				Total
			</SummaryLine>
			<Typography
				component="p"
				size="xs"
				variant="muted"
			>
				ou {INSTALLMENTS}× de{' '}
				<MoneyText
					inheritColor
					size="inherit"
					value={Math.round((subtotal + shipping) / INSTALLMENTS)}
				/>{' '}
				sem juros
			</Typography>
		</Flex>
	)
}

/** The store's bar: the logo and the cart, with how many items it holds. */
function StoreShell({
	children,
	itemCount,
	onOpenCart,
}: {
	children: ReactNode
	itemCount: number
	onOpenCart: () => void
}) {
	return (
		<CheckoutFormat>
			<Layout height="fill">
				<Layout.Header
					bordered
					leftSection={<AcmeLogo />}
					rightSection={
						<Button
							ariaLabel={`Carrinho, ${plural(itemCount, {
								one: '# item',
								other: '# itens',
							})}`}
							leftSection={<ShoppingCartIcon size={16} />}
							onClick={onOpenCart}
							rightSection={
								itemCount > 0 ? (
									<Badge
										size="sm"
										variant="solid"
									>
										{itemCount}
									</Badge>
								) : undefined
							}
							variant="ghost"
						>
							Carrinho
						</Button>
					}
				/>
				<Layout.Main>
					<Layout.Content maxWidth="lg">{children}</Layout.Content>
				</Layout.Main>
			</Layout>
		</CheckoutFormat>
	)
}

/* ------------------------------------------------------------------ */
/* Views                                                                */
/* ------------------------------------------------------------------ */

function Catalog({
	categoryId,
	onCategoryChange,
	onOpenProduct,
	onQueryChange,
	query,
}: {
	categoryId?: CategoryId
	onCategoryChange: (categoryId?: CategoryId) => void
	onOpenProduct: (productId: string) => void
	onQueryChange: (query: string) => void
	query: string
}) {
	const category = categoryId ? categoryOf(categoryId) : undefined
	const typed = normalized(query.trim())
	const productList = PRODUCTS.filter(
		(product) =>
			(!categoryId || product.categoryId === categoryId) &&
			(!typed || normalized(product.name).includes(typed)),
	)

	return (
		<Page>
			<Page.Header
				breadcrumbs={
					category
						? [
								{
									href: '#loja',
									label: 'Todos os produtos',
								},
								{
									label: category.label,
								},
							]
						: undefined
				}
				description={
					typed
						? `${plural(productList.length, {
								one: '# resultado',
								other: '# resultados',
								zero: 'Nenhum resultado',
							})} para “${query.trim()}”`
						: plural(productList.length, {
								one: '# produto',
								other: '# produtos',
							})
				}
				title={category ? category.label : 'Todos os produtos'}
			/>
			<Page.Toolbar>
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					<Search
						filter={{
							ariaLabel: 'Buscar produtos',
							onChange: (value) => onQueryChange(value ?? ''),
							placeholder: 'Buscar na loja',
							value: query,
						}}
						onReset={() => onQueryChange('')}
					/>
					<CategoryPills
						categoryId={categoryId}
						onChange={onCategoryChange}
					/>
				</Flex>
			</Page.Toolbar>
			<Page.Content>
				{productList.length === 0 ? (
					<EmptyState
						action={
							<Button
								onClick={() => onQueryChange('')}
								variant="outline"
							>
								Limpar busca
							</Button>
						}
						bordered="dashed"
						description="Confira a grafia ou busque por outro termo."
						icon={<SearchIcon />}
						size="lg"
						title={`Nada encontrado para “${query.trim()}”`}
					/>
				) : (
					<Grid
						columns={{
							base: 1,
							lg: 4,
							md: 3,
							sm: 2,
						}}
						gap="md"
					>
						{productList.map((product) => (
							<ProductCard
								headingLevel="h2"
								key={product.id}
								onOpen={onOpenProduct}
								product={product}
							/>
						))}
					</Grid>
				)}
			</Page.Content>
		</Page>
	)
}

function ProductDetail({
	onAddToCart,
	onOpenProduct,
	product,
}: {
	onAddToCart: (line: CartLine) => void
	onOpenProduct: (productId: string) => void
	product: Product
}) {
	const category = categoryOf(product.categoryId)
	const [option, setOption] = useState(product.option?.valueList[1])
	const [quantity, setQuantity] = useState(1)
	const relatedList = [
		...PRODUCTS.filter(
			(item) =>
				item.categoryId === product.categoryId && item.id !== product.id,
		),
		...PRODUCTS.filter((item) => item.categoryId !== product.categoryId),
	].slice(0, 6)

	return (
		<Page width="wide">
			<Page.Header
				badge={
					product.badge ? (
						<Badge variant="secondary">{product.badge}</Badge>
					) : undefined
				}
				breadcrumbs={[
					{
						href: '#loja',
						label: 'Todos os produtos',
					},
					{
						href: `#categoria-${category.id}`,
						label: category.label,
					},
					{
						label: product.name,
					},
				]}
				title={product.name}
			/>
			<Page.Content>
				<Grid
					columns={{
						base: 1,
						md: 2,
					}}
					gap="xl"
				>
					<Image
						alt={product.name}
						fallback={<category.icon />}
						loading="eager"
						ratio="square"
						rounded="xl"
						src={category.image}
					/>
					<Flex
						align="stretch"
						direction="column"
						gap="lg"
					>
						<Flex
							align="center"
							gap="sm"
						>
							<Rating
								ariaLabel={`Nota ${product.rating.toLocaleString('pt-BR')} de 5`}
								readOnly
								size={16}
								value={Math.round(product.rating)}
							/>
							<Typography
								component="span"
								size="sm"
								tabular
								variant="muted"
							>
								{product.rating.toLocaleString('pt-BR')} ·{' '}
								{plural(product.reviewCount, {
									one: '# avaliação',
									other: '# avaliações',
								})}
							</Typography>
						</Flex>
						<Flex
							align="stretch"
							direction="column"
							gap="xs"
						>
							<MoneyText
								size="3xl"
								value={product.price}
								weight="bold"
							/>
							<Typography
								component="p"
								size="sm"
								variant="muted"
							>
								ou {INSTALLMENTS}× de{' '}
								<MoneyText
									inheritColor
									size="inherit"
									value={Math.round(product.price / INSTALLMENTS)}
								/>{' '}
								sem juros
							</Typography>
						</Flex>
						<Typography
							component="p"
							size="sm"
						>
							{product.description}
						</Typography>
						{product.option && (
							<Flex
								align="stretch"
								direction="column"
								gap="sm"
							>
								<Typography
									component="span"
									size="sm"
									weight="medium"
								>
									{product.option.label}
								</Typography>
								<SegmentedControl
									ariaLabel={product.option.label}
									onChange={setOption}
									optionLabel={(value: string) => value}
									options={product.option.valueList}
									optionValue={(value: string) => value}
									value={option}
								/>
							</Flex>
						)}
						<Flex
							align="center"
							gap="sm"
						>
							<Box>
								<NumberInput
									ariaLabel="Quantidade"
									max={10}
									min={1}
									onChange={(value) => setQuantity(value ?? 1)}
									value={quantity}
								/>
							</Box>
							<Box grow>
								<Button
									block
									leftSection={<ShoppingCartIcon size={16} />}
									onClick={() =>
										onAddToCart({
											option,
											productId: product.id,
											quantity,
										})
									}
								>
									Adicionar ao carrinho
								</Button>
							</Box>
						</Flex>
						<Separator />
						<Flex
							align="stretch"
							direction="column"
							gap="sm"
						>
							<Flex
								align="center"
								gap="sm"
							>
								<TruckIcon size={16} />
								<Typography
									component="span"
									size="sm"
									variant="muted"
								>
									Frete grátis a partir de{' '}
									<MoneyText
										inheritColor
										size="inherit"
										value={FREE_SHIPPING_FROM}
									/>
								</Typography>
							</Flex>
							<Flex
								align="center"
								gap="sm"
							>
								<Undo2Icon size={16} />
								<Typography
									component="span"
									size="sm"
									variant="muted"
								>
									Troca grátis em até 30 dias
								</Typography>
							</Flex>
						</Flex>
					</Flex>
				</Grid>
			</Page.Content>
			<Page.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="md"
				>
					<Typography
						component="h2"
						size="lg"
						weight="semibold"
					>
						Você também pode gostar
					</Typography>
					<Box paddingX="xl">
						<Carousel
							ariaLabel="Produtos relacionados"
							perView={{
								base: 1,
								md: 3,
								sm: 2,
							}}
							responsiveTo="container"
						>
							<Carousel.Content>
								{relatedList.map((item) => (
									<Carousel.Item key={item.id}>
										{/* Room for the card's edge, which the track would clip. */}
										<Box padding="xs">
											<ProductCard
												headingLevel="h3"
												onOpen={onOpenProduct}
												product={item}
											/>
										</Box>
									</Carousel.Item>
								))}
							</Carousel.Content>
							<Carousel.Previous />
							<Carousel.Next />
						</Carousel>
					</Box>
				</Flex>
			</Page.Content>
		</Page>
	)
}

function CartPage({
	cartLineList,
	onBackToCatalog,
	onCheckout,
	onQuantityChange,
	onRemove,
}: {
	cartLineList: CartLine[]
	onBackToCatalog: () => void
	onCheckout: () => void
	onQuantityChange: (index: number, quantity: number) => void
	onRemove: (index: number) => void
}) {
	const itemCount = cartLineList.reduce((sum, line) => sum + line.quantity, 0)

	return (
		<Page width="wide">
			<Page.Header
				back={{
					label: 'Continuar comprando',
					onClick: onBackToCatalog,
				}}
				description={
					itemCount > 0
						? plural(itemCount, {
								one: '# item',
								other: '# itens',
							})
						: undefined
				}
				title="Carrinho"
			/>
			<Page.Content>
				{cartLineList.length === 0 ? (
					<EmptyState
						action={
							<Button
								leftSection={<ArrowLeftIcon size={16} />}
								onClick={onBackToCatalog}
							>
								Ver produtos
							</Button>
						}
						bordered="dashed"
						description="Os produtos que você adicionar aparecem aqui."
						icon={<ShoppingCartIcon />}
						size="lg"
						title="Seu carrinho está vazio"
					/>
				) : (
					<Grid
						align="start"
						columns={{
							base: 1,
							md: 3,
						}}
						gap="lg"
					>
						<Grid.Item
							span={{
								base: 1,
								md: 2,
							}}
						>
							<Card>
								<Card.Content>
									<CartLineList
										cartLineList={cartLineList}
										onQuantityChange={onQuantityChange}
										onRemove={onRemove}
									/>
								</Card.Content>
							</Card>
						</Grid.Item>
						<Card>
							<Card.Header>
								<Card.Title headingLevel={2}>Resumo do pedido</Card.Title>
							</Card.Header>
							<Card.Content>
								<Flex
									align="stretch"
									direction="column"
									gap="lg"
								>
									<CartTotals cartLineList={cartLineList} />
									<Button
										block
										onClick={onCheckout}
										rightSection={<ArrowRightIcon size={16} />}
									>
										Finalizar compra
									</Button>
								</Flex>
							</Card.Content>
						</Card>
					</Grid>
				)}
			</Page.Content>
		</Page>
	)
}

/** The cart over whatever page is open: the lines, the totals and the way on. */
function CartDrawer({
	cartLineList,
	onCheckout,
	onOpenCartPage,
	onOpenChange,
	onQuantityChange,
	onRemove,
	open,
}: {
	cartLineList: CartLine[]
	onCheckout: () => void
	onOpenCartPage: () => void
	onOpenChange: (open: boolean) => void
	onQuantityChange: (index: number, quantity: number) => void
	onRemove: (index: number) => void
	open: boolean
}) {
	const itemCount = cartLineList.reduce((sum, line) => sum + line.quantity, 0)

	return (
		<Sheet
			onChange={onOpenChange}
			open={open}
			size="md"
		>
			<Sheet.Header
				bordered
				closable
			>
				<Sheet.Header.Title>Carrinho</Sheet.Header.Title>
				<Sheet.Header.Description>
					{plural(itemCount, {
						one: '# item',
						other: '# itens',
					})}
				</Sheet.Header.Description>
			</Sheet.Header>
			<Sheet.Body>
				{cartLineList.length === 0 ? (
					<EmptyState
						description="Os produtos que você adicionar aparecem aqui."
						icon={<ShoppingCartIcon />}
						title="Seu carrinho está vazio"
					/>
				) : (
					<CartLineList
						cartLineList={cartLineList}
						onQuantityChange={onQuantityChange}
						onRemove={onRemove}
					/>
				)}
			</Sheet.Body>
			{/* The totals stay in the footer, beside the button they lead to,
			    however long the list above them scrolls. */}
			{cartLineList.length > 0 && (
				<Sheet.Footer bordered>
					<Flex
						align="stretch"
						block
						direction="column"
						gap="md"
					>
						<CartTotals cartLineList={cartLineList} />
						<Flex
							gap="sm"
							justify="end"
						>
							<Button
								onClick={onOpenCartPage}
								variant="outline"
							>
								Ver carrinho
							</Button>
							<Button
								onClick={onCheckout}
								rightSection={<ArrowRightIcon size={16} />}
							>
								Finalizar compra
							</Button>
						</Flex>
					</Flex>
				</Sheet.Footer>
			)}
		</Sheet>
	)
}

/* ------------------------------------------------------------------ */
/* Checkout                                                             */
/* ------------------------------------------------------------------ */

/** One line of the order, read-only: the product, its option and units. */
function OrderLineRow({ line }: { line: CartLine }) {
	const product = productOf(line.productId)
	const category = categoryOf(product.categoryId)
	const units = plural(line.quantity, {
		one: '# unidade',
		other: '# unidades',
	})

	return (
		<Grid
			align="center"
			columns={6}
			gap="md"
		>
			<Image
				alt={product.name}
				fallback={<category.icon />}
				ratio="square"
				rounded="md"
				src={category.image}
			/>
			<Grid.Item span={5}>
				<Flex
					align="start"
					gap="md"
					justify="between"
				>
					<Flex
						align="stretch"
						direction="column"
						gap="none"
					>
						<Typography
							component="p"
							size="sm"
							weight="medium"
						>
							{product.name}
						</Typography>
						<Typography
							component="p"
							size="xs"
							variant="muted"
						>
							{line.option && product.option
								? `${product.option.label}: ${line.option} · ${units}`
								: units}
						</Typography>
					</Flex>
					<MoneyText
						size="sm"
						value={lineTotal(line)}
					/>
				</Flex>
			</Grid.Item>
		</Grid>
	)
}

/** The order's lines one under the other. */
function OrderLineList({ cartLineList }: { cartLineList: CartLine[] }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			{cartLineList.map((line) => (
				<OrderLineRow
					key={`${line.productId}-${line.option ?? ''}`}
					line={line}
				/>
			))}
		</Flex>
	)
}

/** "Grátis" where an amount would be. */
function FreeAmount() {
	return (
		<Typography
			component="span"
			size="sm"
		>
			Grátis
		</Typography>
	)
}

/**
 * Subtotal → shipping → the Pix discount with its reason → total. The
 * discount is a negative amount painted as good news: green, through
 * MoneyText's `tone`.
 */
function OrderTotals({
	amounts,
	shippingId,
}: {
	amounts: OrderAmounts
	shippingId: ShippingId
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="sm"
		>
			<SummaryLine amount={amounts.subtotal}>Subtotal</SummaryLine>
			<SummaryLine
				amount={amounts.shipping === 0 ? <FreeAmount /> : amounts.shipping}
			>
				Frete {shippingOf(shippingId).label.toLowerCase()}
			</SummaryLine>
			{amounts.pixDiscount > 0 && (
				<SummaryLine
					amount={-amounts.pixDiscount}
					tone="positive"
				>
					{`Desconto (${PIX_DISCOUNT_PERCENT}% no Pix)`}
				</SummaryLine>
			)}
			<Separator spacing="sm" />
			<SummaryLine
				amount={amounts.total}
				strong
			>
				Total hoje
			</SummaryLine>
		</Flex>
	)
}

/** The summary column: the order's eyebrow, the total as the hero, the lines. */
function OrderSummary({
	amounts,
	cartLineList,
	shippingId,
}: {
	amounts: OrderAmounts
	cartLineList: CartLine[]
	shippingId: ShippingId
}) {
	const itemCount = cartLineList.reduce((sum, line) => sum + line.quantity, 0)

	return (
		<Flex
			align="stretch"
			direction="column"
			gap="xl"
		>
			<Flex
				align="stretch"
				direction="column"
				gap="sm"
			>
				<Typography
					component="p"
					size="sm"
					variant="muted"
					weight="medium"
				>
					Pedido na Acme
				</Typography>
				<Typography
					component="h1"
					size="3xl"
					weight="bold"
				>
					{plural(itemCount, {
						one: '# item',
						other: '# itens',
					})}
				</Typography>
				<MoneyText
					size="5xl"
					tabular
					value={amounts.total}
					weight="bold"
				/>
				<Typography
					component="p"
					size="base"
					variant="muted"
				>
					Compra única, sem recorrência. Entrega no endereço ao lado.
				</Typography>
			</Flex>
			<OrderLineList cartLineList={cartLineList} />
			<OrderTotals
				amounts={amounts}
				shippingId={shippingId}
			/>
		</Flex>
	)
}

/** The same order folded for a phone: the count and the total on one row. */
function OrderCompact({
	amounts,
	cartLineList,
	shippingId,
}: {
	amounts: OrderAmounts
	cartLineList: CartLine[]
	shippingId: ShippingId
}) {
	const itemCount = cartLineList.reduce((sum, line) => sum + line.quantity, 0)

	return (
		<CompactSummary
			title={`Pedido · ${plural(itemCount, {
				one: '# item',
				other: '# itens',
			})}`}
			total={amounts.total}
		>
			<Flex
				align="stretch"
				direction="column"
				gap="md"
			>
				<OrderLineList cartLineList={cartLineList} />
				<OrderTotals
					amounts={amounts}
					shippingId={shippingId}
				/>
			</Flex>
		</CompactSummary>
	)
}

/** Recipient, CEP, street, number, complement, district, city and state. */
function DeliveryFields() {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Form.Field label="Destinatário">
				<Input
					autoComplete="name"
					defaultValue={BUYER.name}
					placeholder="Melissa Campos"
				/>
			</Form.Field>
			<Grid
				columns={{
					base: 1,
					sm: 3,
				}}
				gap="md"
			>
				<Form.Field label="CEP">
					<MaskInput
						autoComplete="postal-code"
						defaultValue="01310-300"
						inputMode="numeric"
						mask="00000-000"
						placeholder="00000-000"
					/>
				</Form.Field>
				<Grid.Item
					span={{
						base: 1,
						sm: 2,
					}}
				>
					<Form.Field label="Rua">
						<Input
							autoComplete="address-line1"
							defaultValue="Rua Augusta"
							placeholder="Preenchida pelo CEP"
						/>
					</Form.Field>
				</Grid.Item>
			</Grid>
			<Grid
				columns={{
					base: 2,
					sm: 3,
				}}
				gap="md"
			>
				<Form.Field label="Número">
					<Input
						defaultValue="1500"
						placeholder="1500"
					/>
				</Form.Field>
				<Grid.Item
					span={{
						base: 1,
						sm: 2,
					}}
				>
					<Form.Field
						label={{
							content: 'Complemento',
							optional: true,
						}}
					>
						<Input
							autoComplete="address-line2"
							defaultValue="Sala 4"
							placeholder="Apto, sala, bloco"
						/>
					</Form.Field>
				</Grid.Item>
			</Grid>
			<Grid
				columns={{
					base: 1,
					sm: 3,
				}}
				gap="md"
			>
				<Form.Field label="Bairro">
					<Input
						defaultValue="Consolação"
						placeholder="Consolação"
					/>
				</Form.Field>
				<Form.Field label="Cidade">
					<Input
						autoComplete="address-level2"
						defaultValue="São Paulo"
						placeholder="São Paulo"
					/>
				</Form.Field>
				<Form.Field label="UF">
					<Input
						autoComplete="address-level1"
						defaultValue="SP"
						maxLength={2}
						placeholder="SP"
					/>
				</Form.Field>
			</Grid>
		</Flex>
	)
}

/** Shipping as radio cards: how long each takes, when it lands, its price. */
function ShippingCards({
	onChange,
	subtotal,
	value,
}: {
	onChange: (value: ShippingId) => void
	subtotal: number
	value: ShippingId
}) {
	return (
		<Radio.Group
			ariaLabel="Opção de frete"
			card
			items={SHIPPING_OPTIONS.map((option) => {
				const free = option.id === 'normal' && subtotal >= FREE_SHIPPING_FROM

				return {
					description: `${option.days} · chega ${option.arrival}`,
					label: option.label,
					rightSection: free ? (
						<FreeAmount />
					) : (
						<MoneyText
							size="sm"
							value={option.price}
							weight="medium"
						/>
					),
					value: option.id,
				}
			})}
			onChange={(next) => onChange(next as ShippingId)}
			value={value}
		/>
	)
}

/**
 * One installment plan as the payment provider quotes it: the count and the
 * amount of each. The provider's figure — never a division on the screen.
 */
type InstallmentPlan = {
	count: number
	amount: number
}

/** The provider's plans for an order total, up to the store's limit. */
function installmentPlansOf(total: number): InstallmentPlan[] {
	return Array.from(
		{
			length: INSTALLMENTS,
		},
		(_, index) => ({
			amount: Math.round(total / (index + 1)),
			count: index + 1,
		}),
	)
}

/** One installment plan, written by the formatter: "10× de R$ 250,70 sem juros". */
function InstallmentLabel({ plan }: { plan: InstallmentPlan }) {
	return (
		<Typography
			component="span"
			size="inherit"
		>
			{plan.count === 1 ? 'À vista — ' : `${plan.count}× de `}
			<MoneyText
				inheritColor
				size="inherit"
				value={plan.amount}
			/>
			{plan.count === 1 ? '' : ' sem juros'}
		</Typography>
	)
}

function InstallmentsField({
	onChange,
	total,
	value,
}: {
	onChange: (count: number) => void
	total: number
	value: number
}) {
	return (
		<Form.Field label="Parcelas">
			<Select
				/* A count is always chosen: nothing to clear. */
				clearable={false}
				mode="single"
				onChange={(next) => {
					if (next) {
						onChange(Number(next))
					}
				}}
				optionLabel={(plan: InstallmentPlan) => `${plan.count}×`}
				options={installmentPlansOf(total)}
				optionValue={(plan: InstallmentPlan) => String(plan.count)}
				renderOption={(plan) => <InstallmentLabel plan={plan} />}
				renderValue={(plan) => <InstallmentLabel plan={plan} />}
				value={String(value)}
			/>
		</Form.Field>
	)
}

/** Pix's condition: the discount, the code's life, the screen moving on. */
function PixMethodFields({ amounts }: { amounts: OrderAmounts }) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<PixCondition />
			<Typography
				component="p"
				size="sm"
				variant="muted"
			>
				{`No Pix, ${PIX_DISCOUNT_PERCENT}% de desconto nos produtos: `}
				<MoneyText
					inheritColor
					size="inherit"
					value={amounts.total}
				/>{' '}
				no total.
			</Typography>
		</Flex>
	)
}

function BoletoMethodFields() {
	return (
		<Typography
			component="p"
			size="sm"
		>
			O boleto vence em 3 dias úteis. O pedido é separado e enviado depois que o
			banco confirmar o pagamento, em até 2 dias úteis.
		</Typography>
	)
}

const PRIMARY: Record<Method, string> = {
	boleto: 'Gerar boleto',
	card: 'Pagar',
	pix: 'Gerar código Pix',
}

/** A section of the payment column: a small heading over its fields. */
function PaymentSection({
	children,
	title,
}: {
	children: ReactNode
	title: string
}) {
	return (
		<Flex
			align="stretch"
			direction="column"
			gap="md"
		>
			<Typography
				component="h3"
				size="base"
				weight="semibold"
			>
				{title}
			</Typography>
			{children}
		</Flex>
	)
}

/**
 * The store's checkout: the order on the left, and on the right where it
 * goes, how fast, and how it is paid. Shipping and method reprice both
 * columns. A refused card is said at the top of the payment column, with
 * Pix as the way out; the typed fields stay.
 */
function OrderCheckout({
	cartLineList,
	declined,
	installmentCount,
	method,
	onBackToCart,
	onInstallmentCountChange,
	onMethodChange,
	onPay,
	onShippingChange,
	shippingId,
}: {
	cartLineList: CartLine[]
	declined: boolean
	installmentCount: number
	method: Method
	onBackToCart: () => void
	onInstallmentCountChange: (count: number) => void
	onMethodChange: (method: Method) => void
	onPay: () => void
	onShippingChange: (shippingId: ShippingId) => void
	shippingId: ShippingId
}) {
	const amounts = amountsOf(cartLineList, shippingId, method)
	const pixAmounts = amountsOf(cartLineList, shippingId, 'pix')
	// The card fields start empty, or as the refused attempt left them; until
	// they are typed, "Pagar" waits with what is missing (UST-8).
	const [cardComplete, setCardComplete] = useState(declined)
	const changeMethod = (next: Method) => {
		setCardComplete(false)
		onMethodChange(next)
	}

	return (
		<CheckoutShell
			backLabel="Voltar ao carrinho"
			compact={
				<OrderCompact
					amounts={amounts}
					cartLineList={cartLineList}
					shippingId={shippingId}
				/>
			}
			onBack={onBackToCart}
			payment={
				<Form
					gap="lg"
					onSubmit={(event) => {
						event.preventDefault()
						onPay()
					}}
				>
					<PaymentTitle method={method} />
					{declined && method === 'card' ? (
						<FormError
							action={
								<Flex
									gap="sm"
									wrap="wrap"
								>
									<Button
										onClick={() => changeMethod('pix')}
										size="lg"
										variant="outline"
									>
										Pagar com Pix
									</Button>
								</Flex>
							}
							code="payment.card_declined"
						/>
					) : null}
					<Identity email={BUYER.email} />
					<PaymentSection title="Entrega">
						<DeliveryFields />
					</PaymentSection>
					<PaymentSection title="Frete">
						<ShippingCards
							onChange={onShippingChange}
							subtotal={amounts.subtotal}
							value={shippingId}
						/>
					</PaymentSection>
					<MethodTabs
						onChange={changeMethod}
						value={method}
					>
						{method === 'card' ? (
							<CardFields
								filled={declined}
								installments={
									<InstallmentsField
										onChange={onInstallmentCountChange}
										total={amountsOf(cartLineList, shippingId).total}
										value={installmentCount}
									/>
								}
								onCompleteChange={setCardComplete}
							/>
						) : method === 'pix' ? (
							<PixMethodFields amounts={pixAmounts} />
						) : (
							<BoletoMethodFields />
						)}
					</MethodTabs>
					<Consent>
						Ao confirmar, você concorda em pagar{' '}
						<MoneyText
							inheritColor
							size="inherit"
							value={amounts.total}
						/>{' '}
						por este pedido, sem cobranças futuras.
					</Consent>
					<PayButton
						disabledReason={
							method === 'card' && !cardComplete
								? REASONS.cardIncompletePay
								: undefined
						}
						total={amounts.total}
					>
						{PRIMARY[method]}
					</PayButton>
					<LegalLinks />
				</Form>
			}
			summary={
				<OrderSummary
					amounts={amounts}
					cartLineList={cartLineList}
					shippingId={shippingId}
				/>
			}
		/>
	)
}

/** Paid with Pix, not confirmed yet: the order stays, read-only. */
function OrderPixWaiting({
	cartLineList,
	onBackToStore,
	onChooseAnotherMethod,
	shippingId,
}: {
	cartLineList: CartLine[]
	onBackToStore: () => void
	onChooseAnotherMethod: () => void
	shippingId: ShippingId
}) {
	const amounts = amountsOf(cartLineList, shippingId, 'pix')

	return (
		<CheckoutShell
			backLabel="Voltar à loja"
			compact={
				<OrderCompact
					amounts={amounts}
					cartLineList={cartLineList}
					shippingId={shippingId}
				/>
			}
			onBack={onBackToStore}
			payment={
				<Flex
					align="stretch"
					direction="column"
					gap="lg"
				>
					<PaymentTitle method="pix" />
					<Identity email={BUYER.email} />
					<Typography
						component="p"
						size="sm"
						variant="muted"
					>
						{`Pedido nº ${ORDER_NUMBER}. O pedido é confirmado assim que o Pix cair.`}
					</Typography>
					<PixPanel
						amount={amounts.total}
						code={pixCodeOf(amounts.total)}
						onOtherMethod={onChooseAnotherMethod}
						state="waiting"
					/>
					<Button
						block
						onClick={onChooseAnotherMethod}
						size="lg"
						variant="ghost"
					>
						Escolher outro método
					</Button>
					<LegalLinks />
				</Flex>
			}
			summary={
				<OrderSummary
					amounts={amounts}
					cartLineList={cartLineList}
					shippingId={shippingId}
				/>
			}
		/>
	)
}

/** How the placed order was paid, in one line. */
function PaymentSummary({
	order,
	total,
}: {
	order: PlacedOrder
	total: number
}) {
	if (order.method === 'pix') {
		return <>Pix · aprovado</>
	}
	if (order.method === 'boleto') {
		return <>Boleto bancário</>
	}
	const plan = installmentPlansOf(total)[order.installmentCount - 1]

	return (
		<>Visa •••• 0002 · {plan ? <InstallmentLabel plan={plan} /> : 'à vista'}</>
	)
}

/**
 * The boleto the order waits on: the amount, the due date, the linha
 * digitável to copy (digits only reach the clipboard) and the PDF.
 */
function BoletoToPay({ amount }: { amount: number }) {
	return (
		<Flex
			direction="column"
			gap="md"
		>
			<DescriptionList
				columns={2}
				items={[
					{
						label: 'Valor',
						value: (
							<MoneyText
								size="inherit"
								value={amount}
								weight="semibold"
							/>
						),
					},
					{
						label: 'Vencimento',
						value: (
							<DateText
								size="inherit"
								value={BOLETO_DUE}
							/>
						),
					},
				]}
			/>
			<Input
				ariaLabel="Linha digitável"
				readOnly
				rightSection={<CopyButton value={BOLETO_LINE.replace(/\D/g, '')} />}
				value={BOLETO_LINE}
			/>
			<Button
				block
				leftSection={<DownloadIcon size={16} />}
				variant="outline"
			>
				Baixar boleto em PDF
			</Button>
		</Flex>
	)
}

/**
 * The order placed, in the store again: what was bought, where it goes and
 * when, and how it was paid. A boleto order is placed but waits on the bank.
 */
function OrderConfirmed({
	onContinueShopping,
	order,
}: {
	onContinueShopping: () => void
	order: PlacedOrder
}) {
	const amounts = amountsOf(order.cartLineList, order.shippingId, order.method)
	const shipping = shippingOf(order.shippingId)
	const awaitingBoleto = order.method === 'boleto'

	return (
		<Page width="wide">
			<Page.Content>
				<Flex
					align="stretch"
					direction="column"
					gap="lg"
				>
					<ResultHeadline
						description={
							awaitingBoleto
								? `Pedido nº ${ORDER_NUMBER}. Ele é enviado assim que o banco confirmar o pagamento do boleto.`
								: `Pedido nº ${ORDER_NUMBER}. Enviamos os detalhes para ${BUYER.email}.`
						}
						icon={
							awaitingBoleto ? (
								<ReceiptIcon size={40} />
							) : (
								<CircleCheckIcon size={40} />
							)
						}
						title={awaitingBoleto ? 'Pedido recebido' : 'Pedido confirmado'}
					/>
					<Flex
						gap="sm"
						justify="center"
						wrap="wrap"
					>
						<Button rightSection={<ArrowRightIcon size={16} />}>
							Acompanhar pedido
						</Button>
						<Button
							onClick={onContinueShopping}
							variant="outline"
						>
							Continuar comprando
						</Button>
					</Flex>
				</Flex>
			</Page.Content>
			<Page.Content>
				<Grid
					align="start"
					columns={{
						base: 1,
						md: 3,
					}}
					gap="lg"
				>
					<Grid.Item
						span={{
							base: 1,
							md: 2,
						}}
					>
						<Card>
							<Card.Header>
								<Card.Title headingLevel={2}>Itens do pedido</Card.Title>
							</Card.Header>
							<Card.Content>
								<Flex
									align="stretch"
									direction="column"
									gap="lg"
								>
									<OrderLineList cartLineList={order.cartLineList} />
									<Separator />
									<OrderTotals
										amounts={amounts}
										shippingId={order.shippingId}
									/>
								</Flex>
							</Card.Content>
						</Card>
					</Grid.Item>
					<Flex
						align="stretch"
						direction="column"
						gap="lg"
					>
						<Card>
							<Card.Header>
								<Card.Title headingLevel={2}>Entrega</Card.Title>
							</Card.Header>
							<Card.Content>
								<DescriptionList
									items={[
										{
											label: 'Endereço',
											value: `${BUYER.name} · ${DELIVERY_ADDRESS}`,
										},
										{
											label: 'Frete',
											value: `${shipping.label} · ${shipping.days}`,
										},
										{
											label: 'Previsão',
											value: awaitingBoleto
												? 'Contada a partir da confirmação do boleto'
												: `Chega ${shipping.arrival}`,
										},
									]}
								/>
							</Card.Content>
						</Card>
						<Card>
							<Card.Header>
								<Card.Title headingLevel={2}>Pagamento</Card.Title>
							</Card.Header>
							<Card.Content>
								<Flex
									align="stretch"
									direction="column"
									gap="md"
								>
									<DescriptionList
										items={[
											{
												label: 'Status',
												value: awaitingBoleto ? (
													<Badge variant="warning">Aguardando pagamento</Badge>
												) : (
													<Badge variant="success">Aprovado</Badge>
												),
											},
											{
												label: 'Método',
												value: (
													<PaymentSummary
														order={order}
														total={amounts.total}
													/>
												),
											},
										]}
									/>
									{awaitingBoleto && <BoletoToPay amount={amounts.total} />}
								</Flex>
							</Card.Content>
						</Card>
					</Flex>
				</Grid>
			</Page.Content>
		</Page>
	)
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

function StorefrontPage({ scenario }: { scenario: Scenario }) {
	const [view, setView] = useState(scenario.view)
	const [categoryId, setCategoryId] = useState(scenario.categoryId)
	const [query, setQuery] = useState(scenario.query ?? '')
	const [productId, setProductId] = useState(
		scenario.productId ?? PRODUCTS[0].id,
	)
	const [cartLineList, setCartLineList] = useState(scenario.cartLineList)
	const [drawerOpen, setDrawerOpen] = useState(scenario.drawerOpen ?? false)
	const [shippingId, setShippingId] = useState<ShippingId>(
		scenario.shippingId ?? 'normal',
	)
	const [method, setMethod] = useState<Method>(scenario.method ?? 'card')
	const [installmentCount, setInstallmentCount] = useState(INSTALLMENTS)
	const [placedOrder, setPlacedOrder] = useState(scenario.placedOrder)
	const [declined, setDeclined] = useState(scenario.declined ?? false)
	const itemCount = cartLineList.reduce((sum, line) => sum + line.quantity, 0)

	const openProduct = (id: string) => {
		setProductId(id)
		setView('detail')
	}
	const openCatalog = (id?: CategoryId) => {
		setCategoryId(id)
		setView('catalog')
	}
	const openCheckout = () => {
		setDrawerOpen(false)
		setView('checkout')
	}
	const changeQuantity = (index: number, quantity: number) =>
		setCartLineList((current) =>
			current.map((line, lineIndex) =>
				lineIndex === index
					? {
							...line,
							quantity,
						}
					: line,
			),
		)
	const remove = (index: number) =>
		setCartLineList((current) =>
			current.filter((_, lineIndex) => lineIndex !== index),
		)
	// The same product in the same option is one line with more units.
	const addToCart = (added: CartLine) => {
		setCartLineList((current) =>
			current.some(
				(line) =>
					line.productId === added.productId && line.option === added.option,
			)
				? current.map((line) =>
						line.productId === added.productId && line.option === added.option
							? {
									...line,
									quantity: Math.min(line.quantity + added.quantity, 10),
								}
							: line,
					)
				: [
						...current,
						added,
					],
		)
		setDrawerOpen(true)
	}
	// Pix waits for the bank with the cart still there, so another method can
	// be chosen; card and boleto place the order and empty the cart.
	const pay = () => {
		if (method === 'pix') {
			setView('pix-waiting')
			return
		}
		setPlacedOrder({
			cartLineList,
			installmentCount,
			method,
			shippingId,
		})
		setCartLineList([])
		setView('confirmed')
	}

	if (view === 'checkout') {
		return (
			<OrderCheckout
				cartLineList={cartLineList}
				declined={declined}
				installmentCount={installmentCount}
				method={method}
				onBackToCart={() => setView('cart')}
				onInstallmentCountChange={setInstallmentCount}
				onMethodChange={(next) => {
					// The refusal was about the card it was tried on.
					setDeclined(false)
					setMethod(next)
				}}
				onPay={pay}
				onShippingChange={setShippingId}
				shippingId={shippingId}
			/>
		)
	}
	if (view === 'pix-waiting') {
		return (
			<OrderPixWaiting
				cartLineList={cartLineList}
				onBackToStore={() => openCatalog()}
				onChooseAnotherMethod={() => setView('checkout')}
				shippingId={shippingId}
			/>
		)
	}

	return (
		<StoreShell
			itemCount={itemCount}
			onOpenCart={() => setDrawerOpen(true)}
		>
			{view === 'confirmed' && placedOrder ? (
				<OrderConfirmed
					onContinueShopping={() => openCatalog()}
					order={placedOrder}
				/>
			) : view === 'detail' ? (
				<ProductDetail
					key={productId}
					onAddToCart={addToCart}
					onOpenProduct={openProduct}
					product={productOf(productId)}
				/>
			) : view === 'cart' ? (
				<CartPage
					cartLineList={cartLineList}
					onBackToCatalog={() => openCatalog()}
					onCheckout={openCheckout}
					onQuantityChange={changeQuantity}
					onRemove={remove}
				/>
			) : (
				<Catalog
					categoryId={categoryId}
					onCategoryChange={openCatalog}
					onOpenProduct={openProduct}
					onQueryChange={setQuery}
					query={query}
				/>
			)}
			<CartDrawer
				cartLineList={cartLineList}
				onCheckout={openCheckout}
				onOpenCartPage={() => {
					setDrawerOpen(false)
					setView('cart')
				}}
				onOpenChange={setDrawerOpen}
				onQuantityChange={changeQuantity}
				onRemove={remove}
				open={drawerOpen}
			/>
		</StoreShell>
	)
}

export function Storefront({ variant }: { variant: StorefrontVariant }) {
	return (
		<StorefrontPage
			key={variant}
			scenario={SCENARIOS[variant] ?? SCENARIOS.catalog}
		/>
	)
}
