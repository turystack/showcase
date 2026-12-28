import { createFileRoute } from '@tanstack/react-router'
import { SettingsIcon, UserRoundIcon } from '@turystack/react-icons'
import { AccountMenu, Layout } from '@turystack/react-ui'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from
 * `react-ui/src/components/account-menu/account-menu.types.ts`.
 */
const accountMenuProps = [
	{
		description: 'The person signed in now.',
		name: 'user',
		required: true,
		type: '{ name: string; email: string; avatarSrc?: string | null }',
	},
	{
		description: 'The last row: ends the session.',
		name: 'onSignOut',
		required: true,
		type: '() => void',
	},
	{
		default: 'false',
		description: '"Hello, {name}!" instead of the bare name.',
		name: 'greeting',
		type: 'boolean',
	},
	{
		description: 'Adds a pencil on the big avatar.',
		name: 'onEditAvatar',
		type: '() => void',
	},
	{
		description: 'Other accounts, listed after the current one.',
		name: 'accounts',
		type: 'AccountMenuAccount[]',
	},
	{
		description: 'Fires with the picked account’s id.',
		name: 'onSwitchAccount',
		type: '(accountId: string) => void',
	},
	{
		description: 'Adds an "Add account" row under the accounts.',
		name: 'onAddAccount',
		type: '() => void',
	},
	{
		description: 'The product’s rows, above sign out.',
		name: 'items',
		type: 'AccountMenuItem[]',
	},
	{
		default: 'false',
		description: 'Adds the System / Light / Dark choice.',
		name: 'appearance',
		type: 'boolean',
	},
	{
		description: 'More choices after the appearance: language…',
		name: 'preferences',
		type: 'AccountMenuPreference[]',
	},
	{
		default: '"avatar"',
		description: 'avatar for a topbar; row for the sidebar footer.',
		name: 'trigger',
		type: '"avatar" | "row"',
	},
	{
		description: 'Controlled menu visibility.',
		name: 'open',
		type: 'boolean',
	},
	{
		default: 'false',
		description: 'Uncontrolled initial menu visibility.',
		name: 'defaultOpen',
		type: 'boolean',
	},
	{
		description: 'Fires when the menu opens or closes.',
		name: 'onOpenChange',
		type: '(open: boolean) => void',
	},
]

/** Read from `AccountMenuItem` — ActionMenu's `ActionMenuItem`. */
const itemProps = [
	{
		description: 'Stable key.',
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'The row’s text.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		description: 'Icon before the label.',
		name: 'leftSection',
		type: 'React.ReactNode',
	},
	{
		description: 'Runs once the menu has closed and focus is back.',
		name: 'onSelect',
		required: true,
		type: '() => void',
	},
	{
		default: '"default"',
		description: 'default or destructive.',
		name: 'variant',
		type: '"default" | "destructive"',
	},
	{
		description: 'Draws a separator above the row.',
		name: 'divided',
		type: 'boolean',
	},
	{
		description: 'Blocks the row; the tooltip says why.',
		name: 'disabledReason',
		type: 'string',
	},
]

/** Read from `AccountMenuPreference`. */
const preferenceProps = [
	{
		description: 'Stable key.',
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'The label over the pill, drawn in capitals.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		description: 'The segments: label, value, leftSection icon.',
		name: 'options',
		required: true,
		type: 'AccountMenuPreferenceOption[]',
	},
	{
		description: 'The segment checked now.',
		name: 'value',
		required: true,
		type: 'string',
	},
	{
		description: 'Fires with the picked segment’s value.',
		name: 'onChange',
		required: true,
		type: '(value: string) => void',
	},
]

const LANGUAGES = [
	{
		label: 'English',
		value: 'en',
	},
	{
		label: 'Português',
		value: 'pt-br',
	},
	{
		label: 'Español',
		value: 'es',
	},
]

const ANA = {
	email: 'ana@acme.com',
	name: 'Ana Souza',
}

const OTHERS = [
	{
		email: 'ana@borealis.com',
		id: 'borealis',
		name: 'Ana at Borealis',
	},
	{
		email: 'ana.souza@gmail.com',
		id: 'personal',
		name: 'Ana (personal)',
	},
]

const ITEMS = [
	{
		id: 'profile',
		label: 'Profile',
		leftSection: <UserRoundIcon size={16} />,
		onSelect: () => undefined,
	},
	{
		id: 'settings',
		label: 'Settings',
		leftSection: <SettingsIcon size={16} />,
		onSelect: () => undefined,
	},
]

const usageCode = `import { AccountMenu } from '@turystack/react-ui'

// Topbar: the round avatar
<AccountMenu
  user={{ name: 'Ana Souza', email: 'ana@acme.com', avatarSrc }}
  greeting
  onEditAvatar={openPhoto}
  accounts={otherAccounts}
  onSwitchAccount={switchTo}
  onAddAccount={signInAnother}
  items={[{ id: 'profile', label: 'Profile', leftSection: <UserRound />, onSelect: openProfile }]}
  appearance
  preferences={[{ id: 'language', label: 'Language', value: locale,
    onChange: setLocale, options: [{ value: 'en', label: 'English' }] }]}
  onSignOut={signOut}
/>

// Sidebar footer: avatar, name over email
<Layout.Sidebar.Footer>
  <AccountMenu trigger="row" user={me} onSignOut={signOut} />
</Layout.Sidebar.Footer>`

export const Route = createFileRoute('/libs/react-ui/components/account-menu')({
	component: Page,
})

function ChoicesDemo() {
	const [language, setLanguage] = useState('en')

	return (
		<AccountMenu
			appearance
			items={ITEMS}
			onSignOut={() => undefined}
			preferences={[
				{
					id: 'language',
					label: 'Language',
					onChange: setLanguage,
					options: LANGUAGES,
					value: language,
				},
			]}
			user={ANA}
		/>
	)
}

function RowDemo() {
	return (
		<div
			className="h-72 w-full max-w-md overflow-clip rounded-lg border border-border"
			style={{
				transform: 'translate(0)',
			}}
		>
			<Layout.Sidebar.Provider height="fill">
				<Layout.Sidebar collapsible="icon">
					<Layout.Sidebar.Header>
						<Layout.Sidebar.Brand action={<Layout.Sidebar.Trigger />}>
							Acme
						</Layout.Sidebar.Brand>
					</Layout.Sidebar.Header>
					<Layout.Sidebar.Content>{null}</Layout.Sidebar.Content>
					<Layout.Sidebar.Footer>
						<AccountMenu
							onSignOut={() => undefined}
							trigger="row"
							user={ANA}
						/>
					</Layout.Sidebar.Footer>
				</Layout.Sidebar>
				<Layout>
					<Layout.Main>
						<Layout.Content>
							<p className="text-muted-foreground text-sm">Orders</p>
						</Layout.Content>
					</Layout.Main>
				</Layout>
			</Layout.Sidebar.Provider>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Access
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					AccountMenu
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					The signed-in person’s menu: who they are, other accounts, the
					product’s rows and sign out.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={accountMenuProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">AccountMenuItem</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The same item ActionMenu takes, so a row reads alike in both menus.
				</p>
				<PropsTable props={itemProps} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					AccountMenuPreference
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A choice drawn as a pill of segments; a pick applies at once and keeps
					the menu open.
				</p>
				<PropsTable props={preferenceProps} />
			</section>

			<SlotsSection slug="account-menu" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Topbar avatar</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Email, a big avatar and the greeting head the menu. Sign out is always
					the last row.
				</p>
				<ComponentPreview title="greeting, photo and product rows">
					<AccountMenu
						greeting
						items={ITEMS}
						onEditAvatar={() => undefined}
						onSignOut={() => undefined}
						user={ANA}
					/>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Appearance and language
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					appearance adds System / Light / Dark; preferences adds more pills.
					Each label reads in capitals.
				</p>
				<ComponentPreview title="appearance and preferences">
					<ChoicesDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Several accounts</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Discord style: one radio group, the current account first and checked,
					then the others, then Add account.
				</p>
				<ComponentPreview title="accounts, onSwitchAccount, onAddAccount">
					<AccountMenu
						accounts={OTHERS}
						onAddAccount={() => undefined}
						onSignOut={() => undefined}
						onSwitchAccount={() => undefined}
						user={ANA}
					/>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Sidebar row</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					trigger="row" is a Layout.Sidebar.Menu.Button: avatar, name over
					email. On the icon rail only the avatar shows.
				</p>
				<ComponentPreview title='trigger="row" in the footer'>
					<RowDemo />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="account-menu.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}
