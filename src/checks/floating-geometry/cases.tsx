import {
	ColorPicker,
	CurrencyInput,
	DateInput,
	DateRangeInput,
	DateTimeInput,
	DocumentInput,
	Input,
	MaskInput,
	NumberInput,
	PasswordInput,
	PhoneInput,
	Select,
	TagsInput,
	Textarea,
	TimeInput,
} from '@turystack/react-ui'
import { Circle } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * The matrix the floating-label geometry gate renders: every control that can
 * carry a floating label, with every section it takes, in every state, at
 * every size. Each case is one Form.Field; `measure.ts` reads its boxes.
 */

export type FieldSize = 'sm' | 'md' | 'lg'

export type CaseState =
	| 'empty'
	| 'filled'
	| 'disabled'
	| 'invalid'
	| 'described'
	| 'readonly'

/** How the value's line is read off the value element. */
export type ValueModel =
	| 'input' // an <input>: the line is centred in its content box
	| 'content' // a span: its content box is the line
	| 'first-line' // a textarea: the first line starts at its content top

export type ControlSpec = {
	type: string
	section: string
	pinned: boolean // the control's own piece keeps the label up
	multiline?: boolean
	centered?: boolean // the value is centred (NumberInput)
	value: string // selector of the value element, inside the field
	valueModel: ValueModel
	placeholder?: false // the control shows no placeholder of its own
	render: (options: RenderOptions) => ReactNode
	skip?: CaseState[] // a state the control has no prop for
}

export type RenderOptions = {
	filled: boolean
	disabled: boolean
	readOnly: boolean
	size: FieldSize
}

const kinds = [
	{
		id: 'a',
		name: 'Apple',
	},
	{
		id: 'b',
		name: 'Banana',
	},
	{
		id: 'c',
		name: 'Cherry',
	},
]

function Glyph() {
	return <Circle size={16} />
}

function ClearButton() {
	return (
		<button
			aria-label="Clear"
			type="button"
		>
			<Glyph />
		</button>
	)
}

const INPUT = 'input.input-field'

function inputSpec(
	section: string,
	sections: {
		leftSection?: ReactNode
		rightSection?: ReactNode
		loading?: boolean
	},
): ControlSpec {
	return {
		pinned: false,
		render: ({ disabled, filled, readOnly, size }) => (
			<Input
				defaultValue={filled ? 'ana@work.com' : undefined}
				disabled={disabled}
				leftSection={sections.leftSection}
				loading={sections.loading}
				placeholder="ana@company.com"
				readOnly={readOnly}
				rightSection={sections.rightSection}
				size={size}
			/>
		),
		section,
		type: 'Input',
		value: INPUT,
		valueModel: 'input',
	}
}

function selectSpec(
	type: string,
	section: string,
	extra: {
		leftSection?: ReactNode
		rightSection?: ReactNode
		loading?: boolean
		clearable?: boolean
	},
): ControlSpec {
	const searchable = type === 'Select searchable'
	const multiple = type === 'Select multiple'
	return {
		pinned: false,
		render: ({ disabled, filled, size }) =>
			multiple ? (
				<Select
					clearable={extra.clearable ?? false}
					defaultValue={
						filled
							? [
									'a',
								]
							: undefined
					}
					disabled={disabled}
					leftSection={extra.leftSection}
					loading={extra.loading}
					mode="multiple"
					optionLabel="name"
					options={kinds}
					optionValue="id"
					placeholder="Pick fruits"
					rightSection={extra.rightSection}
					size={size}
				/>
			) : (
				<Select
					clearable={extra.clearable ?? false}
					defaultValue={filled ? 'a' : undefined}
					disabled={disabled}
					leftSection={extra.leftSection}
					loading={extra.loading}
					mode="single"
					optionLabel="name"
					options={kinds}
					optionValue="id"
					placeholder="Pick a fruit"
					rightSection={extra.rightSection}
					searchable={searchable}
					size={size}
				/>
			),
		section,
		skip: [
			'readonly',
		],
		type,
		value: multiple
			? '.select-trigger-value .badge-root, .select-placeholder'
			: '.select-trigger-label, .select-placeholder',
		valueModel: 'content',
	}
}

export const CONTROLS: ControlSpec[] = [
	inputSpec('none', {}),
	inputSpec('left-icon', {
		leftSection: <Glyph />,
	}),
	inputSpec('right-icon', {
		rightSection: <Glyph />,
	}),
	inputSpec('right-button', {
		rightSection: <ClearButton />,
	}),
	inputSpec('loading', {
		loading: true,
	}),
	inputSpec('both', {
		leftSection: <Glyph />,
		rightSection: <ClearButton />,
	}),
	{
		...inputSpec('search', {
			leftSection: <Glyph />,
			rightSection: <ClearButton />,
		}),
		type: 'Search',
	},
	{
		pinned: false,
		render: ({ disabled, filled, readOnly, size }) => (
			<PasswordInput
				defaultValue={filled ? 'secret' : undefined}
				disabled={disabled}
				placeholder="Your password"
				readOnly={readOnly}
				size={size}
			/>
		),
		section: 'eye',
		type: 'PasswordInput',
		value: INPUT,
		valueModel: 'input',
	},
	{
		pinned: false,
		render: ({ disabled, filled, readOnly, size }) => (
			<PasswordInput
				defaultValue={filled ? 'secret' : undefined}
				disabled={disabled}
				leftSection={<Glyph />}
				placeholder="Your password"
				readOnly={readOnly}
				size={size}
			/>
		),
		section: 'eye-left-icon',
		type: 'PasswordInput',
		value: INPUT,
		valueModel: 'input',
	},
	...(
		[
			[
				'none',
				{},
			],
			[
				'left-icon',
				{
					leftSection: <Glyph />,
				},
			],
			[
				'right-icon',
				{
					rightSection: <Glyph />,
				},
			],
		] as const
	).map(
		([section, sections]): ControlSpec => ({
			multiline: true,
			pinned: false,
			render: ({ disabled, filled, readOnly, size }) => (
				<Textarea
					defaultValue={filled ? 'Some notes' : undefined}
					disabled={disabled}
					leftSection={
						'leftSection' in sections ? sections.leftSection : undefined
					}
					placeholder="Anything we should know"
					readOnly={readOnly}
					rightSection={
						'rightSection' in sections ? sections.rightSection : undefined
					}
					size={size}
				/>
			),
			section,
			type: 'Textarea',
			value: 'textarea',
			valueModel: 'first-line',
		}),
	),
	selectSpec('Select', 'none', {}),
	selectSpec('Select', 'left-icon', {
		leftSection: <Glyph />,
	}),
	selectSpec('Select', 'right-icon', {
		rightSection: <Glyph />,
	}),
	selectSpec('Select', 'clear', {
		clearable: true,
	}),
	selectSpec('Select', 'loading', {
		loading: true,
	}),
	selectSpec('Select searchable', 'none', {}),
	selectSpec('Select searchable', 'left-icon', {
		leftSection: <Glyph />,
	}),
	selectSpec('Select searchable', 'clear', {
		clearable: true,
	}),
	selectSpec('Select multiple', 'none', {}),
	selectSpec('Select multiple', 'left-icon', {
		leftSection: <Glyph />,
	}),
	selectSpec('Select multiple', 'clear', {
		clearable: true,
	}),
	...(
		[
			[
				'none',
				{},
			],
			[
				'left-icon',
				{
					leftSection: <Glyph />,
				},
			],
			[
				'right-icon',
				{
					rightSection: <Glyph />,
				},
			],
			[
				'loading',
				{
					loading: true,
				},
			],
		] as const
	).map(
		([section, sections]): ControlSpec => ({
			pinned: false,
			render: ({ disabled, filled, readOnly, size }) => (
				<MaskInput
					defaultValue={filled ? '01310-100' : undefined}
					disabled={disabled}
					leftSection={
						'leftSection' in sections ? sections.leftSection : undefined
					}
					loading={'loading' in sections ? sections.loading : undefined}
					mask="00000-000"
					placeholder="00000-000"
					readOnly={readOnly}
					rightSection={
						'rightSection' in sections ? sections.rightSection : undefined
					}
					size={size}
				/>
			),
			section,
			type: 'MaskInput',
			value: INPUT,
			valueModel: 'input',
		}),
	),
	...(
		[
			[
				'none',
				{},
			],
			[
				'left-icon',
				{
					leftSection: <Glyph />,
				},
			],
			[
				'right-icon',
				{
					rightSection: <Glyph />,
				},
			],
			[
				'loading',
				{
					loading: true,
				},
			],
		] as const
	).map(
		([section, sections]): ControlSpec => ({
			pinned: false,
			render: ({ disabled, filled, size }) => (
				<TagsInput
					defaultValue={
						filled
							? [
									'urgent',
								]
							: undefined
					}
					disabled={disabled}
					leftSection={
						'leftSection' in sections ? sections.leftSection : undefined
					}
					loading={'loading' in sections ? sections.loading : undefined}
					placeholder="Add a tag"
					rightSection={
						'rightSection' in sections ? sections.rightSection : undefined
					}
					size={size}
				/>
			),
			section,
			skip: [
				'readonly',
			],
			type: 'TagsInput',
			value: '.tags-input-root > .badge-root, input.tags-input-field',
			valueModel: 'content',
		}),
	),
	{
		centered: true,
		pinned: true,
		render: ({ disabled, filled, readOnly, size }) => (
			<NumberInput
				defaultValue={filled ? 3 : undefined}
				disabled={disabled}
				placeholder="0"
				readOnly={readOnly}
				size={size}
			/>
		),
		section: 'steppers',
		type: 'NumberInput',
		value: 'input.number-input-field',
		valueModel: 'input',
	},
	...(
		[
			[
				'none',
				{},
			],
			[
				'right-icon',
				{
					rightSection: <Glyph />,
				},
			],
			[
				'loading',
				{
					loading: true,
				},
			],
		] as const
	).map(
		([section, sections]): ControlSpec => ({
			pinned: true,
			render: ({ disabled, filled, readOnly, size }) => (
				<CurrencyInput
					defaultValue={filled ? 199000 : undefined}
					disabled={disabled}
					loading={'loading' in sections ? sections.loading : undefined}
					placeholder="0,00"
					readOnly={readOnly}
					rightSection={
						'rightSection' in sections ? sections.rightSection : undefined
					}
					size={size}
					variant="brl"
				/>
			),
			section,
			type: 'CurrencyInput',
			value: 'input.currency-input-field',
			valueModel: 'input',
		}),
	),
	{
		pinned: true,
		render: ({ disabled, filled, size }) => (
			<CurrencyInput
				defaultValue={
					filled
						? {
								from: 1000,
								to: 5000,
							}
						: undefined
				}
				disabled={disabled}
				mode="range"
				size={size}
				variant="brl"
			/>
		),
		section: 'symbol-clear',
		skip: [
			'readonly',
		],
		type: 'CurrencyInput range',
		value: INPUT,
		valueModel: 'input',
	},
	...(
		[
			[
				'none',
				{},
			],
			[
				'right-icon',
				{
					rightSection: <Glyph />,
				},
			],
		] as const
	).map(
		([section, sections]): ControlSpec => ({
			pinned: false,
			render: ({ disabled, filled, readOnly, size }) => (
				<DocumentInput
					defaultValue={
						filled
							? {
									number: '123.456.789-09',
									type: 'cpf',
								}
							: undefined
					}
					disabled={disabled}
					readOnly={readOnly}
					rightSection={
						'rightSection' in sections ? sections.rightSection : undefined
					}
					size={size}
					variant="cpf"
				/>
			),
			section,
			type: 'DocumentInput cpf',
			value: INPUT,
			valueModel: 'input',
		}),
	),
	{
		pinned: true,
		render: ({ disabled, filled, readOnly, size }) => (
			<DocumentInput
				defaultValue={
					filled
						? {
								number: '123.456.789-09',
								type: 'cpf',
							}
						: undefined
				}
				disabled={disabled}
				readOnly={readOnly}
				size={size}
				variant="any"
			/>
		),
		section: 'type-menu',
		type: 'DocumentInput any',
		value: INPUT,
		valueModel: 'input',
	},
	{
		pinned: true,
		placeholder: false,
		render: ({ disabled, filled, readOnly, size }) => (
			<PhoneInput
				defaultCountry="BR"
				defaultValue={
					filled
						? {
								iso: 'BR',
								number: '11987654321',
							}
						: undefined
				}
				disabled={disabled}
				readOnly={readOnly}
				size={size}
			/>
		),
		section: 'country',
		type: 'PhoneInput',
		value: INPUT,
		valueModel: 'input',
	},
	{
		pinned: true,
		placeholder: false,
		render: ({ disabled, filled, size }) => (
			<DateInput
				defaultValue={filled ? new Date(2026, 11, 2) : undefined}
				disabled={disabled}
				size={size}
			/>
		),
		section: 'calendar',
		skip: [
			'readonly',
		],
		type: 'DateInput',
		value: INPUT,
		valueModel: 'input',
	},
	{
		pinned: true,
		placeholder: false,
		render: ({ disabled, filled, size }) => (
			<DateTimeInput
				defaultValue={filled ? new Date(2026, 11, 2, 9, 30) : undefined}
				disabled={disabled}
				size={size}
			/>
		),
		section: 'calendar',
		skip: [
			'readonly',
		],
		type: 'DateTimeInput',
		value: INPUT,
		valueModel: 'input',
	},
	{
		pinned: true,
		placeholder: false,
		render: ({ disabled, filled, size }) => (
			<DateRangeInput
				defaultValue={
					filled
						? {
								from: new Date(2026, 11, 2),
								to: new Date(2026, 11, 9),
							}
						: undefined
				}
				disabled={disabled}
				size={size}
			/>
		),
		section: 'calendar',
		skip: [
			'readonly',
		],
		type: 'DateRangeInput',
		value: INPUT,
		valueModel: 'input',
	},
	{
		pinned: true,
		placeholder: false,
		render: ({ disabled, filled, readOnly, size }) => (
			<TimeInput
				defaultValue={filled ? '09:30' : undefined}
				disabled={disabled}
				readOnly={readOnly}
				size={size}
			/>
		),
		section: 'clock',
		type: 'TimeInput',
		value: 'input.time-input-segment',
		valueModel: 'input',
	},
	{
		pinned: true,
		render: ({ disabled, filled, size }) => (
			<ColorPicker
				defaultValue={filled ? '#16a34a' : undefined}
				disabled={disabled}
				size={size}
			/>
		),
		section: 'swatch',
		skip: [
			'readonly',
		],
		type: 'ColorPicker',
		value: '.color-picker-value-text',
		valueModel: 'content',
	},
]

export const SIZES: FieldSize[] = [
	'sm',
	'md',
	'lg',
]

export const STATES: CaseState[] = [
	'empty',
	'filled',
	'disabled',
	'invalid',
	'described',
	'readonly',
]
