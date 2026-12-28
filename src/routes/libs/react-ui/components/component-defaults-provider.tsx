import { createFileRoute } from '@tanstack/react-router'
import {
	ComponentDefaultsProvider,
	Form,
	Input,
	PasswordInput,
	Select,
} from '@turystack/react-ui'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

const componentDefaultsProviderProps = [
	{
		description: 'Defaults per component, merged over any provider above.',
		name: 'defaults',
		type: 'ComponentDefaults',
	},
]

const componentDefaultsProps = [
	{
		description: 'Badge size.',
		name: 'Badge',
		type: '{ size?: BadgeSize }',
	},
	{
		description: 'Button size; the variant stays the screen’s choice.',
		name: 'Button',
		type: '{ size?: ButtonSize }',
	},
	{
		description: 'Card padding and gap.',
		name: 'Card',
		type: '{ size?: CardSize }',
	},
	{
		description: 'Checkbox size.',
		name: 'Checkbox',
		type: '{ size?: CheckboxSize }',
	},
	{
		description: 'Color picker size.',
		name: 'ColorPicker',
		type: '{ size?: ColorPickerSize }',
	},
	{
		description: 'Space between a form’s fields.',
		name: 'Form',
		type: '{ gap?: FormGap }',
	},
	{
		description: 'Label floating inside every text-like control.',
		name: 'FormField',
		type: '{ labelFloating?: boolean }',
	},
	{
		description: 'Every field built on Input follows it.',
		name: 'Input',
		type: '{ size?: InputSize; variant?: InputVariant }',
	},
	{
		description: 'Number field size.',
		name: 'NumberInput',
		type: '{ size?: InputSize }',
	},
	{
		description: 'OTP cell size.',
		name: 'OTPInput',
		type: '{ size?: OTPInputSize }',
	},
	{
		description: 'Trigger size and style.',
		name: 'Select',
		type: '{ size?: SelectSize; variant?: SelectVariant }',
	},
	{
		description: 'Track and thumb size.',
		name: 'Slider',
		type: '{ size?: SliderSize }',
	},
	{
		description: 'Switch size.',
		name: 'Switch',
		type: '{ size?: SwitchSize }',
	},
	{
		description: 'Row spacing.',
		name: 'Table',
		type: '{ density?: TableDensity }',
	},
	{
		description: 'Tab list style.',
		name: 'Tabs',
		type: '{ variant?: TabsVariant }',
	},
	{
		description: 'Textarea size.',
		name: 'Textarea',
		type: '{ size?: InputSize }',
	},
]

const usageCode = `import { ComponentDefaultsProvider, TuryProvider } from '@turystack/react-ui'
import themeDefaults from '@acme/theme/web/defaults'

// The theme's defaults.json, at the root: every field floats its label
<TuryProvider defaults={themeDefaults}>
  <App />
</TuryProvider>

// A subtree narrows them: the toolbar's fields are small, the rest stays
<ComponentDefaultsProvider defaults={{ Input: { size: 'sm' } }}>
  <FilterBar>…</FilterBar>
</ComponentDefaultsProvider>

// An explicit prop always wins over any default
<Form.Field label="Notes" labelFloating={false}>
  <Textarea />
</Form.Field>`

const options = [
	{
		label: 'Owner',
		value: 'owner',
	},
	{
		label: 'Member',
		value: 'member',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Core
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					ComponentDefaultsProvider
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					The default props a theme gives each component, so its behaviour is
					the same everywhere.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={componentDefaultsProviderProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					ComponentDefaults
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Only axes a theme may vary. An explicit prop always wins; a default
					fills a prop left unset.
				</p>
				<PropsTable props={componentDefaultsProps} />
			</section>

			<SlotsSection slug="component-defaults-provider" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					One default, every field
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					FormField labelFloating from the provider: no field repeats it, and
					none is left out.
				</p>
				<ComponentPreview title="FormField: { labelFloating: true }">
					<ComponentDefaultsProvider
						defaults={{
							FormField: {
								labelFloating: true,
							},
						}}
					>
						<div className="w-full max-w-sm">
							<Form>
								<Form.Field label="Email">
									<Input name="email" />
								</Form.Field>
								<Form.Field label="Password">
									<PasswordInput name="password" />
								</Form.Field>
								<Form.Field label="Role">
									<Select
										mode="single"
										optionLabel="label"
										options={options}
										optionValue="value"
									/>
								</Form.Field>
							</Form>
						</div>
					</ComponentDefaultsProvider>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Nested</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					An inner provider merges per component and prop: these fields are sm,
					the label still floats.
				</p>
				<ComponentPreview title="Input: { size: 'sm' } inside">
					<ComponentDefaultsProvider
						defaults={{
							FormField: {
								labelFloating: true,
							},
						}}
					>
						<ComponentDefaultsProvider
							defaults={{
								Input: {
									size: 'sm',
								},
							}}
						>
							<div className="w-full max-w-sm">
								<Form>
									<Form.Field label="Search orders">
										<Input name="search" />
									</Form.Field>
								</Form>
							</div>
						</ComponentDefaultsProvider>
					</ComponentDefaultsProvider>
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

export const Route = createFileRoute(
	'/libs/react-ui/components/component-defaults-provider',
)({
	component: Page,
})
