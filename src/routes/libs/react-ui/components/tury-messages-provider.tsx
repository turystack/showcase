import { createFileRoute } from '@tanstack/react-router'
import type { PartialTuryMessages, TuryMessages } from '@turystack/react-ui'
import {
	Button,
	Confirm,
	Stepper,
	TuryMessagesProvider,
	useTuryMessages,
} from '@turystack/react-ui'
import type { ReactNode } from 'react'
import { useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from
 * `react-ui/src/components/tury-messages-provider/tury-messages-provider.types.ts`.
 *
 * The messages contract itself is deliberately NOT a props table: it is well over
 * a hundred strings across two dozen groups, and a four-column table that long
 * is a wall, not documentation. It is rendered per group below, with the
 * default each key ships with, because the default is the thing a translator
 * actually needs to see.
 */
const providerProps = [
	{
		description: 'Partial overrides by group; omitted keys stay English.',
		name: 'messages',
		type: 'PartialTuryMessages',
	},
	{
		description: 'The subtree that reads these messages.',
		name: 'children',
		type: 'React.ReactNode',
	},
]

type LabelGroup = keyof TuryMessages

type LabelEntry<G extends LabelGroup> = {
	key: keyof TuryMessages[G] & string
	kind: string
	value: string
	note?: string
}

type LabelGroupDoc = {
	[G in LabelGroup]: {
		group: G
		read: string
		entries: readonly LabelEntry<G>[]
	}
}[LabelGroup]

/** What the table below reads: a group, without the typing that checks it. */
type LabelGroupView = {
	group: string
	read: string
	entries: readonly {
		key: string
		kind: string
		value: string
		note?: string
	}[]
}

/** The keys of the real contract that `Groups` leaves out, as `group.key`. */
type Undocumented<Groups extends readonly LabelGroupDoc[]> = {
	[G in LabelGroup]: `${G}.${Exclude<
		keyof TuryMessages[G],
		Extract<
			Groups[number],
			{
				group: G
			}
		>['entries'][number]['key']
	> &
		string}`
}[LabelGroup]

/**
 * The transcription, held to `TuryMessages` in both directions by the compiler.
 * A group or a key the library does not have fails on its own row; a key the
 * library has and this page leaves out fails here, where the error lists it as
 * a missing property — `common.retry`. The list used to be checked by eye, and
 * lost three keys and a whole group that way.
 */
function transcribed<const Groups extends readonly LabelGroupDoc[]>(
	groups: Groups &
		NoInfer<{
			[Key in Undocumented<Groups>]: 'in TuryMessages, missing from this page'
		}>,
) {
	return groups
}

/**
 * The contract, transcribed from react-i18n's `ComponentMessages` and its English
 * defaults. `read` names what consumes the group, taken from a sweep of
 * `useTuryMessages()` callers in the library rather than from memory.
 */
const labelGroups = transcribed([
	{
		entries: [
			{
				key: 'addAccount',
				kind: 'string',
				value: 'Add account',
			},
			{
				key: 'appearance',
				kind: 'string',
				note: 'Over the System / Light / Dark pill.',
				value: 'Appearance',
			},
			{
				key: 'editAvatar',
				kind: 'string',
				note: 'Names the pencil on the big avatar.',
				value: 'Change photo',
			},
			{
				key: 'greeting',
				kind: '(name: string) => string',
				note: 'Under the avatar, when greeting is on.',
				value: 'Hello, Ana!',
			},
			{
				key: 'signOut',
				kind: 'string',
				value: 'Sign out',
			},
			{
				key: 'switchAccount',
				kind: 'string',
				note: 'Heads the list of accounts.',
				value: 'Switch account',
			},
			{
				key: 'trigger',
				kind: '(name: string) => string',
				note: 'Names the avatar trigger.',
				value: 'Account of Ana',
			},
		],
		group: 'accountMenu',
		read: 'AccountMenu',
	},
	{
		entries: [
			{
				key: 'blockedTitle',
				kind: 'string',
				note: 'Heads the list of what forbids the action.',
				value: 'This cannot go ahead yet',
			},
			{
				key: 'blockerFallback',
				kind: 'string',
				note: 'A blocker the product left untranslated.',
				value: 'Something prevents this action',
			},
			{
				key: 'errorBlocked',
				kind: 'string',
				note: 'Why confirm is inert after a failed read.',
				value: 'The impact could not be read, so this cannot be confirmed.',
			},
			{
				key: 'errorTitle',
				kind: 'string',
				value: 'Could not read what this action reaches',
			},
			{
				key: 'impactedTitle',
				kind: 'string',
				value: 'This also reaches',
			},
			{
				key: 'irreversible',
				kind: 'string',
				note: 'The statement ticked before an irreversible action.',
				value: 'I understand this action cannot be undone.',
			},
			{
				key: 'kindCount',
				kind: '(count: number, noun: string) => string',
				note: 'The noun comes from the product’s kindLabel.',
				value: '150 organizations',
			},
			{
				key: 'pending',
				kind: 'string',
				note: 'Why confirm is inert while the impact is read.',
				value: 'Reading the impact…',
			},
			{
				key: 'remainder',
				kind: '(count: number) => string',
				note: 'Records the sample leaves out.',
				value: '+130 more',
			},
		],
		group: 'actionImpact',
		read: 'ActionImpact',
	},
	{
		entries: [
			{
				key: 'label',
				kind: 'string',
				note: 'Heads the open menu and names its items.',
				value: 'Options',
			},
			{
				key: 'more',
				kind: 'string',
				note: 'Names the kebab; `ariaLabel` overrides it.',
				value: 'More actions',
			},
		],
		group: 'actionMenu',
		read: 'ActionMenu, as its menu heading and kebab name',
	},
	{
		entries: [
			{
				key: 'label',
				kind: 'string',
				value: 'On this page',
			},
		],
		group: 'anchorNav',
		read: 'AnchorNav, as the name of its nav landmark',
	},
	{
		entries: [
			{
				key: 'title',
				kind: 'string',
				note: 'Heads the strip when no `title` is given.',
				value: 'Needs your attention',
			},
		],
		group: 'attentionStrip',
		read: 'AttentionStrip, as its default title',
	},
	{
		entries: [
			{
				key: 'add',
				kind: 'string',
				note: 'Per-column add-card control; `addLabel` overrides it.',
				value: 'Add',
			},
			{
				key: 'cancelled',
				kind: 'string',
				note: 'Announced when a lifted card is put back where it started.',
				value: 'Move cancelled. The card is back where it started.',
			},
			{
				key: 'dropped',
				kind: '(column: string, position: number, total: number) => string',
				note: 'Announced when a lifted card is dropped; 1-based position.',
				value: 'Dropped in Doing, position 2 of 4.',
			},
			{
				key: 'instructions',
				kind: 'string',
				note: 'Keyboard instructions read on every movable card.',
				value:
					'Press Space to pick up. Use the arrow keys to move, Space to drop, Escape to cancel.',
			},
			{
				key: 'moved',
				kind: '(column: string, position: number, total: number) => string',
				note: 'Announced as a lifted card travels.',
				value: 'Doing, position 3 of 4.',
			},
			{
				key: 'pickedUp',
				kind: '(column: string, position: number, total: number) => string',
				note: 'Announced when a card is lifted.',
				value: 'Picked up in To do, position 1 of 3.',
			},
		],
		group: 'board',
		read: 'Board — the add control and its keyboard-move announcements',
	},
	{
		entries: [
			{
				key: 'active',
				kind: 'string',
				value: 'Active',
			},
			{
				key: 'disabled',
				kind: 'string',
				value: 'Disabled',
			},
			{
				key: 'enabled',
				kind: 'string',
				value: 'Enabled',
			},
			{
				key: 'inactive',
				kind: 'string',
				value: 'Inactive',
			},
			{
				key: 'no',
				kind: 'string',
				value: 'No',
			},
			{
				key: 'yes',
				kind: 'string',
				value: 'Yes',
			},
		],
		group: 'booleanText',
		read: 'BooleanText, and the boolean filter in DataTransferExport',
	},
	{
		entries: [
			{
				key: 'label',
				kind: 'string',
				note: 'Names the <nav> landmark around the trail.',
				value: 'Breadcrumb',
			},
			{
				key: 'more',
				kind: 'string',
				note: 'Names the ellipsis standing in for folded crumbs.',
				value: 'More',
			},
		],
		group: 'breadcrumb',
		read: 'Breadcrumb — its landmark and the folded-crumbs ellipsis',
	},
	{
		entries: [
			{
				key: 'clear',
				kind: 'string',
				value: 'Clear selection',
			},
			{
				key: 'more',
				kind: 'string',
				note: 'Names the menu holding the actions that did not fit.',
				value: 'More actions',
			},
			{
				key: 'selected',
				kind: '(count: number) => string',
				value: '3 selected',
			},
		],
		group: 'bulkActions',
		read: 'BulkActions',
	},
	{
		entries: [
			{
				key: 'next',
				kind: 'string',
				value: 'Next slide',
			},
			{
				key: 'previous',
				kind: 'string',
				value: 'Previous slide',
			},
			{
				key: 'slide',
				kind: '(index: number, total: number) => string',
				note: 'Names a slide and its dot — index and total are 1-based.',
				value: 'Slide 2 of 5',
			},
		],
		group: 'carousel',
		read: 'Carousel',
	},
	{
		entries: [
			{
				key: 'done',
				kind: 'string',
				value: 'Done',
			},
			{
				key: 'hideCompleted',
				kind: 'string',
				value: 'Hide completed',
			},
			{
				key: 'progress',
				kind: '(done: number, total: number) => string',
				value: '2 of 5 complete',
			},
			{
				key: 'showCompleted',
				kind: '(count: number) => string',
				value: 'Show completed (3)',
			},
		],
		group: 'checklist',
		read: 'Checklist',
	},
	{
		entries: [
			{
				key: 'label',
				kind: 'string',
				value: 'Code',
			},
		],
		group: 'codeBlock',
		read: 'CodeBlock, as the name of its scroll region',
	},
	{
		entries: [
			{
				key: 'selectColor',
				kind: 'string',
				value: 'Select colour',
			},
			{
				key: 'transparent',
				kind: 'string',
				value: 'Transparent',
			},
		],
		group: 'colorPicker',
		read: 'ColorPicker',
	},
	{
		entries: [
			{
				key: 'dark',
				kind: 'string',
				note: 'Names the icon-only option that turns dark mode on.',
				value: 'Dark',
			},
			{
				key: 'label',
				kind: 'string',
				note: 'Names the radiogroup holding the three options.',
				value: 'Color scheme',
			},
			{
				key: 'light',
				kind: 'string',
				note: 'Names the option that turns the light scheme on.',
				value: 'Light',
			},
			{
				key: 'system',
				kind: 'string',
				note: 'Names the option that follows the operating system’s scheme.',
				value: 'System',
			},
		],
		group: 'colorSchemeSwitcher',
		read: 'ColorSchemeSwitcher — the group and its icon-only options',
	},
	{
		entries: [
			{
				key: 'apply',
				kind: 'string',
				value: 'Apply',
			},
			{
				key: 'cancel',
				kind: 'string',
				value: 'Cancel',
			},
			{
				key: 'clear',
				kind: 'string',
				value: 'Clear',
			},
			{
				key: 'close',
				kind: 'string',
				note: 'Closes a DataTransfer surface; names the Modal close button.',
				value: 'Close',
			},
			{
				key: 'copied',
				kind: 'string',
				note: 'Announced once the value is on the clipboard.',
				value: 'Copied',
			},
			{
				key: 'copy',
				kind: 'string',
				note: 'Names the icon-only copy control.',
				value: 'Copy',
			},
			{
				key: 'copyValue',
				kind: '(label: string) => string',
				note: 'Names a copy control by what it copies, not a bare “Copy”.',
				value: 'Copy Payment ID',
			},
			{
				key: 'from',
				kind: '(value: string) => string',
				note: 'Reads back a range with no upper bound.',
				value: 'From R$ 10,00',
			},
			{
				key: 'optional',
				kind: 'string',
				note: 'Beside an optional Label and an optional Stepper.Step.',
				value: '(optional)',
			},
			{
				key: 'progress',
				kind: 'string',
				note: 'Names the bar Modal.Footer and Sheet.Footer progress draw.',
				value: 'Progress',
			},
			{
				key: 'retry',
				kind: 'string',
				note: 'Names the control that runs a failed read again.',
				value: 'Try again',
			},
			{
				key: 'upTo',
				kind: '(value: string) => string',
				note: 'Reads back a range with no lower bound.',
				value: 'Up to R$ 50,00',
			},
		],
		group: 'common',
		read: 'Label, ranges, EditableText, failed states, DataTransfer…',
	},
	{
		entries: [
			{
				key: 'acknowledgeBlocked',
				kind: 'string',
				note: 'Why confirm is blocked while the statement is unticked.',
				value: 'Tick the statement above to continue.',
			},
			{
				key: 'cancel',
				kind: 'string',
				value: 'Cancel',
			},
			{
				key: 'confirm',
				kind: 'string',
				value: 'Confirm',
			},
			{
				key: 'error',
				kind: 'string',
				note: 'Shown when a rejected confirm carries no message of its own.',
				value: 'That did not work. Try again.',
			},
			{
				key: 'otpBlocked',
				kind: 'string',
				value: 'Enter the whole code to continue.',
			},
			{
				key: 'otpLabel',
				kind: 'string',
				value: 'One-time code',
			},
			{
				key: 'passwordBlocked',
				kind: 'string',
				value: 'Enter your password to continue.',
			},
			{
				key: 'passwordLabel',
				kind: 'string',
				value: 'Password',
			},
			{
				key: 'passwordPlaceholder',
				kind: 'string',
				note: 'Stands in the empty password field of a password challenge.',
				value: 'Your password',
			},
			{
				key: 'typedBlocked',
				kind: '(value: string) => string',
				value: 'Type acme-prod exactly to continue.',
			},
			{
				key: 'typedLabel',
				kind: '(value: string) => string',
				note: 'The argument is the text the user has to reproduce.',
				value: 'Type acme-prod to confirm',
			},
		],
		group: 'confirm',
		read: 'Confirm',
	},
	{
		entries: [
			{
				key: 'maximum',
				kind: 'string',
				value: 'Maximum value',
			},
			{
				key: 'minimum',
				kind: 'string',
				value: 'Minimum value',
			},
			{
				key: 'open',
				kind: 'string',
				note: "Names the button opening a currency range's min and max.",
				value: 'Set value range',
			},
			{
				key: 'rangePlaceholder',
				kind: 'string',
				value: 'Filter by value',
			},
		],
		group: 'currencyInput',
		read: 'CurrencyInput',
	},
	{
		entries: [
			{
				key: 'clear',
				kind: 'string',
				note: 'Names the control that empties the date field.',
				value: 'Clear date',
			},
			{
				key: 'open',
				kind: 'string',
				note: "Names the control opening the date field's calendar.",
				value: 'Open calendar',
			},
		],
		group: 'dateInput',
		read: 'DateInput, DateRangeInput, DateTimeInput, export filters',
	},
	{
		entries: [
			{
				key: 'custom',
				kind: 'string',
				value: 'Custom',
			},
			{
				key: 'last30Days',
				kind: 'string',
				value: 'Last 30 days',
			},
			{
				key: 'last7Days',
				kind: 'string',
				value: 'Last 7 days',
			},
			{
				key: 'lastMonth',
				kind: 'string',
				value: 'Last month',
			},
			{
				key: 'thisMonth',
				kind: 'string',
				value: 'This month',
			},
			{
				key: 'today',
				kind: 'string',
				value: 'Today',
			},
			{
				key: 'yesterday',
				kind: 'string',
				value: 'Yesterday',
			},
		],
		group: 'dateRangeInput',
		read: 'DateRangeInput — the built-in presets',
	},
	{
		entries: [
			{
				key: 'today',
				kind: 'string',
				value: 'Today',
			},
			{
				key: 'tomorrow',
				kind: 'string',
				value: 'Tomorrow',
			},
			{
				key: 'yesterday',
				kind: 'string',
				value: 'Yesterday',
			},
		],
		group: 'dateText',
		read: 'DateText',
	},
	{
		entries: [
			{
				key: 'cnpj',
				kind: 'string',
				value: 'CNPJ',
			},
			{
				key: 'cpf',
				kind: 'string',
				value: 'CPF',
			},
			{
				key: 'hide',
				kind: 'string',
				note: 'Names the control that masks the number again.',
				value: 'Hide document number',
			},
			{
				key: 'reveal',
				kind: 'string',
				value: 'Show document number',
			},
		],
		group: 'documentText',
		read: 'DocumentText, PhoneText',
	},
	{
		entries: [
			{
				key: 'day',
				kind: 'string',
				value: 'day',
			},
			{
				key: 'dayShort',
				kind: 'string',
				note: 'Symbol form used by the short variant — 2d 4h.',
				value: 'd',
			},
			{
				key: 'days',
				kind: 'string',
				value: 'days',
			},
			{
				key: 'hour',
				kind: 'string',
				value: 'hour',
			},
			{
				key: 'hourShort',
				kind: 'string',
				value: 'h',
			},
			{
				key: 'hours',
				kind: 'string',
				value: 'hours',
			},
			{
				key: 'minute',
				kind: 'string',
				value: 'minute',
			},
			{
				key: 'minuteShort',
				kind: 'string',
				value: 'min',
			},
			{
				key: 'minutes',
				kind: 'string',
				value: 'minutes',
			},
			{
				key: 'second',
				kind: 'string',
				value: 'second',
			},
			{
				key: 'secondShort',
				kind: 'string',
				value: 's',
			},
			{
				key: 'seconds',
				kind: 'string',
				value: 'seconds',
			},
		],
		group: 'durationText',
		read: 'DurationText',
	},
	{
		entries: [
			{
				key: 'edit',
				kind: 'string',
				note: 'Names the control that opens the editor (may be an icon).',
				value: 'Edit',
			},
			{
				key: 'empty',
				kind: 'string',
				note: 'Stands in for a value that is not set yet.',
				value: 'Empty',
			},
			{
				key: 'error',
				kind: 'string',
				note: 'Shown when a save was rejected without a message of its own.',
				value: 'That did not work. Try again.',
			},
			{
				key: 'save',
				kind: 'string',
				value: 'Save',
			},
		],
		group: 'editableText',
		read: 'EditableText',
	},
	{
		entries: [
			{
				key: 'accepted',
				kind: '(accept: string) => string',
				value: 'Accepted: .csv,.xlsx',
			},
			{
				key: 'hint',
				kind: 'string',
				value: 'Drag & drop files here, or click to select',
			},
		],
		group: 'filePicker',
		read: 'FilePicker, Uploader, DataTransferImport',
	},
	{
		entries: [
			{
				key: 'clear',
				kind: 'string',
				value: 'Clear filters',
			},
			{
				key: 'label',
				kind: 'string',
				value: 'Filters',
			},
		],
		group: 'filterBar',
		read: 'FilterBar',
	},
	{
		entries: [
			{
				key: 'remove',
				kind: '(label: string) => string',
				value: 'Remove Status filter',
			},
			{
				key: 'separator',
				kind: 'string',
				note: 'Between an active chip’s name and value — Status: Paid.',
				value: ':',
			},
		],
		group: 'filterChip',
		read: 'FilterChip — the separator and the remove control',
	},
	{
		entries: [
			{
				key: 'help',
				kind: 'string',
				note: 'Names the help button of a field with no label.',
				value: 'More information',
			},
			{
				key: 'helpAbout',
				kind: '(subject: string) => string',
				note: 'Names the help button by the label or legend it explains.',
				value: 'More about Workspace mode',
			},
		],
		group: 'form',
		read: 'Form.Field and Form.FieldSet — the tooltip help button',
	},
	{
		entries: [
			{
				key: 'after',
				kind: 'string',
				note: 'The badge on the after photo of a comparison.',
				value: 'After',
			},
			{
				key: 'before',
				kind: 'string',
				note: 'The badge on the before photo of a comparison.',
				value: 'Before',
			},
			{
				key: 'counter',
				kind: '(index: number, total: number) => string',
				note: 'Where the reader is — index and total are 1-based.',
				value: '3 of 8',
			},
			{
				key: 'divider',
				kind: 'string',
				note: 'Names the slider that moves the divider.',
				value: 'Comparison divider',
			},
			{
				key: 'dividerValue',
				kind: '(percent: number) => string',
				note: 'Read aloud as the divider moves.',
				value: '60% before, 40% after',
			},
			{
				key: 'next',
				kind: 'string',
				value: 'Next image',
			},
			{
				key: 'previous',
				kind: 'string',
				value: 'Previous image',
			},
			{
				key: 'resetZoom',
				kind: 'string',
				value: 'Reset zoom',
			},
			{
				key: 'zoomIn',
				kind: 'string',
				value: 'Zoom in',
			},
			{
				key: 'zoomMaximum',
				kind: 'string',
				note: 'Why zoom in is blocked at 400%.',
				value: 'Already at the maximum zoom',
			},
			{
				key: 'zoomMinimum',
				kind: 'string',
				note: 'Why zoom out and reset are blocked at 100%.',
				value: 'Already at actual size',
			},
			{
				key: 'zoomOut',
				kind: 'string',
				value: 'Zoom out',
			},
		],
		group: 'lightbox',
		read: 'Lightbox',
	},
	{
		entries: [
			{
				key: 'empty',
				kind: 'string',
				value: 'No data found',
			},
			{
				key: 'emptyDescription',
				kind: 'string',
				note: 'The line under the empty title, beside its icon.',
				value: 'When there is something to show, it appears here.',
			},
			{
				key: 'error',
				kind: 'string',
				value: 'The data could not be loaded',
			},
			{
				key: 'errorDescription',
				kind: 'string',
				note: 'The line under the error title: what the reader can do.',
				value: 'Check your connection and try again.',
			},
			{
				key: 'loadMore',
				kind: 'string',
				value: 'Load more',
			},
		],
		group: 'list',
		read: 'List, and Loaded’s own empty and error cards',
	},
	{
		entries: [
			{
				key: 'loading',
				kind: 'string',
				note: 'Names the spinner for assistive technology.',
				value: 'Loading',
			},
		],
		group: 'loader',
		read: 'Loader, and everything with a loading state',
	},
	{
		entries: [
			{
				key: 'loading',
				kind: 'string',
				note: 'Names the top bar shown while a page loads.',
				value: 'Loading page',
			},
		],
		group: 'loadingBar',
		read: 'LoadingBar, and Layout’s loadingBar',
	},
	{
		entries: [
			{
				key: 'cluster',
				kind: '(count: number) => string',
				note: 'Names a cluster button; picking it zooms in.',
				value: '3 places, zoom in',
			},
			{
				key: 'error',
				kind: 'string',
				note: 'Shown in place when the style or engine fails.',
				value: 'The map could not be loaded',
			},
			{
				key: 'loading',
				kind: 'string',
				value: 'Loading map',
			},
			{
				key: 'pin',
				kind: 'string',
				note: 'Names the pin, and how to move it.',
				value: 'Marked point. Drag it, or use the arrow keys to move it',
			},
			{
				key: 'toggleAttribution',
				kind: 'string',
				value: 'Show map attribution',
			},
			{
				key: 'zoomIn',
				kind: 'string',
				value: 'Zoom in',
			},
			{
				key: 'zoomOut',
				kind: 'string',
				value: 'Zoom out',
			},
		],
		group: 'mapView',
		read: 'MapView',
	},
	{
		entries: [
			{
				key: 'reason',
				kind: 'string',
				note: 'The reason when a 404 came with no words of its own.',
				value: 'This no longer exists or is not available to you.',
			},
			{
				key: 'title',
				kind: 'string',
				note: 'Heads the card of a record that does not exist.',
				value: 'Not found',
			},
		],
		group: 'notFound',
		read: 'the not_found read of Table, List, Select, Loaded',
	},
	{
		entries: [
			{
				key: 'atMaximum',
				kind: '(value: string) => string',
				note: 'Why Increase is blocked; value is the formatted max.',
				value: 'Maximum is 10',
			},
			{
				key: 'atMinimum',
				kind: '(value: string) => string',
				note: 'Why Decrease is blocked; value is the formatted min.',
				value: 'Minimum is 1',
			},
			{
				key: 'decrement',
				kind: 'string',
				note: 'Names the stepper that lowers the value.',
				value: 'Decrease',
			},
			{
				key: 'increment',
				kind: 'string',
				note: 'Names the stepper that raises the value.',
				value: 'Increase',
			},
		],
		group: 'numberInput',
		read: 'NumberInput',
	},
	{
		entries: [
			{
				key: 'categories',
				kind: 'string',
				note: 'Names the chip that narrows the notifications by category.',
				value: 'Categories',
			},
			{
				key: 'empty',
				kind: 'string',
				note: 'The empty state’s title: nothing is waiting for the reader.',
				value: "You're all caught up",
			},
			{
				key: 'emptyDescription',
				kind: 'string',
				note: 'The line under the empty title.',
				value: 'New notifications will appear here.',
			},
			{
				key: 'list',
				kind: 'string',
				note: 'Names the list of notifications.',
				value: 'Notifications',
			},
			{
				key: 'markAllRead',
				kind: 'string',
				value: 'Mark all as read',
			},
			{
				key: 'nothingUnread',
				kind: 'string',
				note: 'Why "Mark all as read" is inert.',
				value: 'Nothing unread',
			},
			{
				key: 'search',
				kind: 'string',
				note: 'Prompt in the field that searches the notifications.',
				value: 'Search notifications',
			},
			{
				key: 'status',
				kind: 'string',
				note: 'Names the All / Unread control.',
				value: 'Show',
			},
			{
				key: 'statusAll',
				kind: 'string',
				value: 'All',
			},
			{
				key: 'statusUnread',
				kind: 'string',
				value: 'Unread',
			},
			{
				key: 'title',
				kind: 'string',
				note: 'Titles the popover and the sheet.',
				value: 'Notifications',
			},
			{
				key: 'today',
				kind: 'string',
				note: 'Heads the day group of today.',
				value: 'Today',
			},
			{
				key: 'trigger',
				kind: '(unread: number) => string',
				note: 'The bell’s accessible name; 0 drops the count.',
				value: 'Notifications, 3 unread',
			},
			{
				key: 'unread',
				kind: 'string',
				note: 'Read to assistive technology beside an unread row’s dot.',
				value: 'Unread',
			},
			{
				key: 'viewAll',
				kind: 'string',
				value: 'View all',
			},
			{
				key: 'yesterday',
				kind: 'string',
				note: 'Heads the day group of yesterday.',
				value: 'Yesterday',
			},
		],
		group: 'notifications',
		read: 'NotificationCenter, NotificationList and NotificationFilter',
	},
	{
		entries: [
			{
				key: 'allLoaded',
				kind: 'string',
				note: 'Why Load more is inert: nothing after the cursor.',
				value: 'Everything is loaded',
			},
			{
				key: 'label',
				kind: 'string',
				note: 'Names the <nav> landmark around the controls.',
				value: 'Pagination',
			},
			{
				key: 'loadMore',
				kind: 'string',
				note: 'The button that appends the next cursor page.',
				value: 'Load more',
			},
			{
				key: 'next',
				kind: 'string',
				note: 'Names the arrow to the next page.',
				value: 'Next page',
			},
			{
				key: 'onFirstPage',
				kind: 'string',
				note: 'Why the previous arrow is inert on page one.',
				value: "You're on the first page",
			},
			{
				key: 'onLastPage',
				kind: 'string',
				note: 'Why the next arrow is inert on the last page.',
				value: "You're on the last page",
			},
			{
				key: 'previous',
				kind: 'string',
				note: 'Names the arrow to the previous page.',
				value: 'Previous page',
			},
			{
				key: 'range',
				kind: '(from: number, to: number, total: number) => string',
				note: 'from and to are 1-based row numbers.',
				value: '21-40 of 100',
			},
			{
				key: 'rowsPerPage',
				kind: 'string',
				note: 'Page-size Select caption and accessible name.',
				value: 'Rows per page',
			},
		],
		group: 'pagination',
		read: 'Pagination',
	},
	{
		entries: [
			{
				key: 'denied',
				kind: 'string',
				note: 'Reason Protected gives a control blocked by permission.',
				value: 'You do not have permission to do this',
			},
		],
		group: 'protected',
		read: 'Protected, and BulkActions for a permission it lacks',
	},
	{
		entries: [
			{
				key: 'hide',
				kind: 'string',
				note: 'Names the control that masks the typed password again.',
				value: 'Hide password',
			},
			{
				key: 'medium',
				kind: 'string',
				note: 'Strength verdict for 3 of the 5 rules met.',
				value: 'Medium',
			},
			{
				key: 'show',
				kind: 'string',
				note: 'Names the control that reveals the typed password.',
				value: 'Show password',
			},
			{
				key: 'strong',
				kind: 'string',
				note: 'Strength verdict for 4 of the 5 rules met.',
				value: 'Strong',
			},
			{
				key: 'veryStrong',
				kind: 'string',
				note: 'Strength verdict for all 5 rules met.',
				value: 'Very strong',
			},
			{
				key: 'veryWeak',
				kind: 'string',
				note: 'Strength verdict for at most 1 of the 5 rules met.',
				value: 'Very weak',
			},
			{
				key: 'weak',
				kind: 'string',
				note: 'Strength verdict for 2 of the 5 rules met.',
				value: 'Weak',
			},
		],
		group: 'passwordInput',
		read: 'PasswordInput — the show/hide control and the strength meter',
	},
	{
		entries: [
			{
				key: 'country',
				kind: 'string',
				note: 'Names the control that opens the country list.',
				value: 'Country code',
			},
			{
				key: 'empty',
				kind: 'string',
				note: 'When no country matches the search.',
				value: 'No country found',
			},
			{
				key: 'search',
				kind: 'string',
				note: 'Prompt of the list search field.',
				value: 'Search for a country…',
			},
		],
		group: 'phoneInput',
		read: 'PhoneInput',
	},
	{
		entries: [
			{
				key: 'call',
				kind: 'string',
				value: 'Call',
			},
			{
				key: 'whatsapp',
				kind: 'string',
				value: 'Open in WhatsApp',
			},
		],
		group: 'phoneText',
		read: 'PhoneText',
	},
	{
		entries: [
			{
				key: 'denied',
				kind: 'string',
				value:
					'Camera access was denied. Allow it in the browser settings to scan.',
			},
			{
				key: 'failed',
				kind: 'string',
				value: 'The camera could not be started. It may be in use elsewhere.',
			},
			{
				key: 'insecure',
				kind: 'string',
				value: 'The camera only works on a secure (HTTPS) page.',
			},
			{
				key: 'manualEntry',
				kind: 'string',
				note: 'Names the typed or keyboard-scanner field.',
				value: 'Type or scan a code',
			},
			{
				key: 'noCamera',
				kind: 'string',
				value: 'No camera was found on this device.',
			},
			{
				key: 'paused',
				kind: 'string',
				value: 'Scanning paused',
			},
			{
				key: 'retry',
				kind: 'string',
				value: 'Try again',
			},
			{
				key: 'scanning',
				kind: 'string',
				value: 'Point the camera at a code',
			},
			{
				key: 'starting',
				kind: 'string',
				value: 'Starting the camera…',
			},
			{
				key: 'submit',
				kind: 'string',
				value: 'Use code',
			},
			{
				key: 'torch',
				kind: 'string',
				note: 'Names the flashlight toggle.',
				value: 'Flashlight',
			},
			{
				key: 'unsupported',
				kind: 'string',
				value: 'This browser cannot scan codes with the camera.',
			},
		],
		group: 'qrScanner',
		read: 'QrScanner — status line, camera errors and manual entry',
	},
	{
		entries: [
			{
				key: 'boolean_too_long',
				kind: '({ max }) => string',
				value: 'This yes/no filter can have at most 16 characters.',
			},
			{
				key: 'date_invalid',
				kind: 'string',
				value: 'This date does not exist or is out of range.',
			},
			{
				key: 'date_range_conflicting_bounds',
				kind: 'string',
				value:
					'These date limits contradict each other. Use one start and one end.',
			},
			{
				key: 'date_range_duplicated_operator',
				kind: 'string',
				value: 'Each date limit can appear only once.',
			},
			{
				key: 'date_range_empty',
				kind: 'string',
				value: 'No date falls between these limits.',
			},
			{
				key: 'date_range_invalid_format',
				kind: 'string',
				value: 'This date filter is not valid.',
			},
			{
				key: 'date_range_too_long',
				kind: '({ max }) => string',
				value: 'This date filter can have at most 100 characters.',
			},
			{
				key: 'ids_invalid_value',
				kind: 'string',
				value: 'One of these identifiers is not valid.',
			},
			{
				key: 'ids_too_long',
				kind: '({ max }) => string',
				value: 'This identifier list can have at most 150 characters.',
			},
			{
				key: 'ids_too_many',
				kind: '({ max }) => string',
				value: 'Select at most 50 items.',
			},
			{
				key: 'ids_wrong_prefix',
				kind: '({ expected }) => string',
				value:
					'One of these identifiers belongs to something else — expected ids starting with org_.',
			},
			{
				key: 'list_invalid_value',
				kind: '({ allowed }) => string',
				value: 'Choose from: draft, paid, void.',
			},
			{
				key: 'list_too_long',
				kind: '({ max }) => string',
				value: 'This list can have at most 46 characters.',
			},
			{
				key: 'money_range_conflicting_bounds',
				kind: 'string',
				value:
					'These amount limits contradict each other. Use one minimum and one maximum.',
			},
			{
				key: 'money_range_duplicated_operator',
				kind: 'string',
				value: 'Each amount limit can appear only once.',
			},
			{
				key: 'money_range_empty',
				kind: 'string',
				value: 'No amount falls between these limits.',
			},
			{
				key: 'money_range_invalid_format',
				kind: 'string',
				value: 'This amount filter is not valid.',
			},
			{
				key: 'money_range_too_long',
				kind: '({ max }) => string',
				value: 'This amount filter can have at most 64 characters.',
			},
			{
				key: 'pagination_conflicting_cursors',
				kind: 'string',
				value: 'Go forward or back, not both at once.',
			},
			{
				key: 'pagination_cursor_too_long',
				kind: '({ max }) => string',
				value: 'This page link can have at most 4096 characters.',
			},
			{
				key: 'pagination_integer_invalid',
				kind: 'string',
				value: 'Page number and size take whole digits only.',
			},
			{
				key: 'pagination_integer_too_long',
				kind: '({ max }) => string',
				value: 'This page number or size can have at most 32 characters.',
			},
			{
				key: 'pagination_mixed_modes',
				kind: 'string',
				value: 'Use a page number or a cursor, not both.',
			},
			{
				key: 'range_conflicting_bounds',
				kind: 'string',
				value:
					'These limits contradict each other. Use one minimum and one maximum.',
			},
			{
				key: 'range_duplicated_operator',
				kind: 'string',
				value: 'Each limit can appear only once.',
			},
			{
				key: 'range_empty',
				kind: 'string',
				value: 'No value falls between these limits.',
			},
			{
				key: 'range_invalid_format',
				kind: 'string',
				value: 'This number filter is not valid.',
			},
			{
				key: 'range_too_long',
				kind: '({ max }) => string',
				value: 'This number filter can have at most 100 characters.',
			},
			{
				key: 'search_empty_term',
				kind: 'string',
				value: 'Type something to search for.',
			},
			{
				key: 'search_invalid_field',
				kind: '({ allowed }) => string',
				value: 'Search in one of: name, email.',
			},
			{
				key: 'search_mode_not_allowed',
				kind: '({ allowed }) => string',
				value: 'This search supports: exact, starts_with.',
			},
			{
				key: 'search_too_long',
				kind: '({ max }) => string',
				value: 'Search with at most 100 characters.',
			},
			{
				key: 'sort_conflicting_direction',
				kind: 'string',
				value: 'A field cannot be sorted in both directions.',
			},
			{
				key: 'sort_invalid_field',
				kind: '({ allowed }) => string',
				value: 'Sort by one of: created_at, name.',
			},
			{
				key: 'sort_too_long',
				kind: '({ max }) => string',
				value: 'This sort can have at most 36 characters.',
			},
			{
				key: 'sort_too_many_fields',
				kind: '({ max }) => string',
				value: 'Sort by at most 3 fields.',
			},
			{
				key: 'tags_invalid_value',
				kind: '({ allowed?, max_length }) => string',
				note: 'Without allowed: Tags can have at most 32 characters.',
				value: 'Choose tags from: vip, promo.',
			},
			{
				key: 'tags_too_long',
				kind: '({ max }) => string',
				value: 'This tag list can have at most 268 characters.',
			},
			{
				key: 'tags_too_many',
				kind: '({ max }) => string',
				value: 'Use at most 10 tags.',
			},
			{
				key: 'timezone_invalid',
				kind: 'string',
				value: 'This time zone is not recognised.',
			},
			{
				key: 'timezone_too_long',
				kind: '({ max }) => string',
				value: 'This time zone can have at most 64 characters.',
			},
		],
		group: 'queryDsl',
		read: 'apps translating query-dsl params.code — not react-ui',
	},
	{
		entries: [
			{
				key: 'bold',
				kind: 'string',
				value: 'Bold',
			},
			{
				key: 'bulletList',
				kind: 'string',
				value: 'Bulleted list',
			},
			{
				key: 'divider',
				kind: 'string',
				value: 'Divider',
			},
			{
				key: 'heading',
				kind: '(level: number) => string',
				note: '1 is the largest.',
				value: 'Heading 2',
			},
			{
				key: 'italic',
				kind: 'string',
				value: 'Italic',
			},
			{
				key: 'link',
				kind: 'string',
				value: 'Link',
			},
			{
				key: 'linkAddress',
				kind: 'string',
				note: 'Names the field of the link popover.',
				value: 'Link address',
			},
			{
				key: 'linkInvalid',
				kind: 'string',
				value: 'Enter a web address, an email or a phone number',
			},
			{
				key: 'loading',
				kind: 'string',
				note: 'Announced while the editor is on its way.',
				value: 'Loading the editor',
			},
			{
				key: 'orderedList',
				kind: 'string',
				value: 'Numbered list',
			},
			{
				key: 'paragraph',
				kind: 'string',
				value: 'Normal text',
			},
			{
				key: 'quote',
				kind: 'string',
				value: 'Quote',
			},
			{
				key: 'redo',
				kind: 'string',
				value: 'Redo',
			},
			{
				key: 'removeLink',
				kind: 'string',
				value: 'Remove link',
			},
			{
				key: 'textStyle',
				kind: 'string',
				note: 'Names the menu of titles.',
				value: 'Text style',
			},
			{
				key: 'toolbar',
				kind: 'string',
				note: 'Names the row of buttons.',
				value: 'Text formatting',
			},
			{
				key: 'undo',
				kind: 'string',
				value: 'Undo',
			},
		],
		group: 'richTextInput',
		read: 'RichTextInput',
	},
	{
		entries: [
			{
				key: 'placeholder',
				kind: 'string',
				note: 'The trigger’s text while nothing is chosen.',
				value: 'Choose one',
			},
			{
				key: 'trigger',
				kind: '(current: string) => string',
				note: 'Names the trigger after the scope in use.',
				value: 'Acme Logistics, switch',
			},
		],
		group: 'scopeSwitcher',
		read: 'ScopeSwitcher',
	},
	{
		entries: [
			{
				key: 'allDay',
				kind: 'string',
				note: 'Labels the all-day strip; ends an all-day slot’s name.',
				value: 'All day',
			},
			{
				key: 'capacity',
				kind: '(booked: number, capacity: number) => string',
				note: 'How full a slot is.',
				value: '3 of 8',
			},
			{
				key: 'full',
				kind: 'string',
				note: 'Ends the name of a slot with no room left.',
				value: 'Full',
			},
			{
				key: 'instructions',
				kind: 'string',
				note: 'Read on the time grid: how to pick a range.',
				value:
					'Drag across free time to pick a range. With the keyboard, use the arrow keys to move, Shift with Up or Down to extend, Enter to confirm and Escape to clear.',
			},
			{
				key: 'monthInstructions',
				kind: 'string',
				note: 'Read on the month grid: how to pick days.',
				value:
					'Drag across days to pick a range. With the keyboard, use the arrow keys to move, Shift with an arrow key to extend, Enter to confirm and Escape to clear.',
			},
			{
				key: 'more',
				kind: '(count: number) => string',
				note: 'Opens the slots of a day that did not fit.',
				value: '+3 more',
			},
			{
				key: 'moveCanceled',
				kind: 'string',
				note: 'Announced when a moving slot goes back.',
				value: 'Move canceled.',
			},
			{
				key: 'moveInstructions',
				kind: 'string',
				note: 'Read on a slot that can be moved.',
				value:
					'Drag to move. With the keyboard, press M, use the arrow keys, then Enter to confirm or Escape to cancel.',
			},
			{
				key: 'moving',
				kind: '(title: string, range: string) => string',
				note: 'Announced while a slot moves.',
				value: 'Moving Yoga to Monday, November 23, 14:00–15:00.',
			},
			{
				key: 'nextDay',
				kind: 'string',
				value: 'Next day',
			},
			{
				key: 'nextMonth',
				kind: 'string',
				value: 'Next month',
			},
			{
				key: 'nextWeek',
				kind: 'string',
				value: 'Next week',
			},
			{
				key: 'previousDay',
				kind: 'string',
				value: 'Previous day',
			},
			{
				key: 'previousMonth',
				kind: 'string',
				value: 'Previous month',
			},
			{
				key: 'previousWeek',
				kind: 'string',
				value: 'Previous week',
			},
			{
				key: 'selecting',
				kind: '(range: string) => string',
				note: 'Announced while a range grows.',
				value: 'Selecting Monday, November 23, 14:00–15:30.',
			},
			{
				key: 'today',
				kind: 'string',
				value: 'Today',
			},
		],
		group: 'scheduler',
		read: 'Scheduler — toolbar, capacity, picking and moving announcements',
	},
	{
		entries: [
			{
				key: 'filters',
				kind: 'string',
				note: 'Names the button opening the off-row filters popover.',
				value: 'Filters',
			},
			{
				key: 'less',
				kind: 'string',
				note: 'Folds the second row of filters away again.',
				value: 'Show less',
			},
			{
				key: 'more',
				kind: 'string',
				note: 'Opens the second row of filters that did not fit.',
				value: 'Show more',
			},
			{
				key: 'placeholder',
				kind: 'string',
				note: 'Empty query field when the filter has no placeholder.',
				value: 'Search',
			},
			{
				key: 'reset',
				kind: 'string',
				note: 'Clears every filter and the query at once.',
				value: 'Reset',
			},
		],
		group: 'search',
		read: 'Search',
	},
	{
		entries: [
			{
				key: 'create',
				kind: '(query: string) => string',
				note: 'Creatable Select row for an unmatched query; overridable.',
				value: 'Create "acme"',
			},
			{
				key: 'empty',
				kind: 'string',
				note: 'With no option to show; emptySection replaces it.',
				value: 'No options found',
			},
			{
				key: 'error',
				kind: 'string',
				note: 'What the dropdown says when its options could not be loaded.',
				value: 'The options could not be loaded',
			},
		],
		group: 'select',
		read: 'Select',
	},
	{
		entries: [
			{
				key: 'drawInstead',
				kind: 'string',
				note: 'Switches the pad back from the typed name to drawing.',
				value: 'Draw instead',
			},
			{
				key: 'empty',
				kind: 'string',
				note: 'Announced while the pad holds no signature.',
				value: 'Empty',
			},
			{
				key: 'hint',
				kind: 'string',
				note: 'Describes the pad: how to sign, and the typed way.',
				value: 'Draw with a mouse, finger or pen, or type your name instead.',
			},
			{
				key: 'placeholder',
				kind: 'string',
				note: 'Painted on an empty pad, above the baseline.',
				value: 'Sign here',
			},
			{
				key: 'signed',
				kind: 'string',
				note: 'Announced once the pad holds a signature.',
				value: 'Signed',
			},
			{
				key: 'typeInstead',
				kind: 'string',
				note: 'Switches the pad to typing the name.',
				value: 'Type your name',
			},
			{
				key: 'typedName',
				kind: 'string',
				note: 'Names the field that takes the typed signature.',
				value: 'Full name',
			},
			{
				key: 'undo',
				kind: 'string',
				note: 'Names the icon-only button removing the last stroke.',
				value: 'Undo last stroke',
			},
		],
		group: 'signaturePad',
		read: 'SignaturePad',
	},
	{
		entries: [
			{
				key: 'results',
				kind: 'string',
				note: 'Results listbox name without ariaLabel or placeholder.',
				value: 'Search results',
			},
		],
		group: 'spotlightSearch',
		read: 'SpotlightSearch',
	},
	{
		entries: [
			{
				key: 'decrease',
				kind: 'string',
				note: 'Read before a delta that went down.',
				value: 'Down',
			},
			{
				key: 'increase',
				kind: 'string',
				note: 'Read before a delta that went up.',
				value: 'Up',
			},
			{
				key: 'unchanged',
				kind: 'string',
				note: 'Read before a delta of zero.',
				value: 'Unchanged',
			},
		],
		group: 'stat',
		read: 'Stat',
	},
	{
		entries: [
			{
				key: 'blocked',
				kind: 'string',
				note: 'Why a step ahead of the current one cannot be opened yet.',
				value: 'Finish the current step first',
			},
			{
				key: 'completed',
				kind: 'string',
				note: 'Names the Stepper.Completed panel for assistive technology.',
				value: 'Completed',
			},
			{
				key: 'error',
				kind: 'string',
				note: 'Read beside a step marked error.',
				value: 'Needs attention',
			},
			{
				key: 'finish',
				kind: 'string',
				note: 'The Next button on the last step.',
				value: 'Finish',
			},
			{
				key: 'next',
				kind: 'string',
				value: 'Next',
			},
			{
				key: 'previous',
				kind: 'string',
				value: 'Back',
			},
			{
				key: 'step',
				kind: '(active: number, total: number) => string',
				note: 'Announced by the live region; both arguments are 1-based.',
				value: 'Step 2 of 4',
			},
		],
		group: 'stepper',
		read: 'Stepper',
	},
	{
		entries: [
			{
				key: 'empty',
				kind: 'string',
				value: 'No records found',
			},
			{
				key: 'emptyDescription',
				kind: 'string',
				note: 'The line under the empty title, beside its icon.',
				value: 'When there are records, they appear here.',
			},
			{
				key: 'error',
				kind: 'string',
				note: 'What the table says when its rows could not be loaded.',
				value: 'The records could not be loaded',
			},
			{
				key: 'errorDescription',
				kind: 'string',
				note: 'The line under the error title: what the reader can do.',
				value: 'Check your connection and try again.',
			},
			{
				key: 'selectAll',
				kind: 'string',
				note: 'Names the header checkbox selecting every row on the page.',
				value: 'Select all rows',
			},
			{
				key: 'selectRow',
				kind: '(row?: string) => string',
				note: "Names a row's checkbox by the row's name, if any.",
				value: 'Select row Ana Silva',
			},
		],
		group: 'table',
		read: 'Table',
	},
	{
		entries: [
			{
				key: 'remove',
				kind: '(label: string) => string',
				note: 'Names the × removing one tag; the arg is the tag’s text.',
				value: 'Remove Black Friday',
			},
		],
		group: 'tag',
		read: 'Tag, naming its remove control',
	},
	{
		entries: [
			{
				key: 'hours',
				kind: 'string',
				note: 'Names the hours segment of the field.',
				value: 'hours',
			},
			{
				key: 'minutes',
				kind: 'string',
				note: 'Names the minutes segment.',
				value: 'minutes',
			},
			{
				key: 'seconds',
				kind: 'string',
				note: 'Names the seconds segment, shown with withSeconds.',
				value: 'seconds',
			},
		],
		group: 'timeInput',
		read: 'TimeInput and DateTimeInput — each segment’s name',
	},
	{
		entries: [
			{
				key: 'allColumns',
				kind: 'string',
				value: 'All columns',
			},
			{
				key: 'clearFilters',
				kind: 'string',
				value: 'Clear filters',
			},
			{
				key: 'columns',
				kind: 'string',
				value: 'Columns',
			},
			{
				key: 'columnsChosen',
				kind: '(chosen: number, total: number) => string',
				value: '6 of 9',
			},
			{
				key: 'columnsNone',
				kind: 'string',
				note: 'Why Export is disabled: every column was unticked.',
				value: 'Choose at least one column',
			},
			{
				key: 'download',
				kind: 'string',
				note: 'Takes the exported file; enabled once the file exists.',
				value: 'Download',
			},
			{
				key: 'downloadTemplate',
				kind: 'string',
				value: 'Download the template',
			},
			{
				key: 'export',
				kind: 'string',
				value: 'Export',
			},
			{
				key: 'exportDescription',
				kind: '(entity: string) => string',
				value: 'Choose which bookings leave, and in which shape.',
			},
			{
				key: 'exportTitle',
				kind: '(entity: string) => string',
				value: 'Export bookings',
			},
			{
				key: 'failureFileTooLarge',
				kind: 'string',
				note: 'A job failed with file_too_large.',
				value: 'The file passed the size limit',
			},
			{
				key: 'failureProcessing',
				kind: 'string',
				note: 'A job failed with processing_error.',
				value: 'Something went wrong while processing the file',
			},
			{
				key: 'fileChosen',
				kind: '(name: string) => string',
				value: 'bookings.csv selected',
			},
			{
				key: 'fileColumn',
				kind: 'string',
				value: 'Column in your file',
			},
			{
				key: 'fileDetails',
				kind: '(encoding: string, delimiter: string | null) => string',
				note: 'How the preview read the file.',
				value: 'UTF-8 · separated by ;',
			},
			{
				key: 'fileFailed',
				kind: 'string',
				note: 'A failed export that gave no failure code.',
				value: 'The file could not be generated',
			},
			{
				key: 'filePending',
				kind: 'string',
				note: 'The export was accepted and its file is still being built.',
				value: 'Preparing the file…',
			},
			{
				key: 'fileReady',
				kind: 'string',
				note: 'The export’s file exists and can be taken.',
				value: 'The file is ready',
			},
			{
				key: 'fileTooLarge',
				kind: '(max: string) => string',
				note: 'The picker refused a file above maxFileSize.',
				value: 'That file is larger than 50 MB',
			},
			{
				key: 'filters',
				kind: 'string',
				value: 'Filters',
			},
			{
				key: 'format',
				kind: 'string',
				value: 'Format',
			},
			{
				key: 'formatUnsupported',
				kind: '(formats: string) => string',
				note: 'The picker refused a format not offered.',
				value: 'Choose a CSV, JSON, JSONL file',
			},
			{
				key: 'ignore',
				kind: 'string',
				note: 'The choice that leaves a field unfilled.',
				value: 'Do not import',
			},
			{
				key: 'import',
				kind: 'string',
				value: 'Import',
			},
			{
				key: 'importDescription',
				kind: '(entity: string) => string',
				value: 'Bring bookings in from a file.',
			},
			{
				key: 'importTitle',
				kind: '(entity: string) => string',
				value: 'Import bookings',
			},
			{
				key: 'jobCounts',
				kind: '(counts: { failed; processed; total }) => string',
				note: 'Where a job stands, under its badge.',
				value: '40 of 120 rows processed · 3 failed',
			},
			{
				key: 'jobFailed',
				kind: 'string',
				note: 'A job whose run ended without finishing.',
				value: 'Failed',
			},
			{
				key: 'jobQueued',
				kind: 'string',
				note: 'A job accepted and not started yet.',
				value: 'Queued',
			},
			{
				key: 'jobRunning',
				kind: 'string',
				note: 'A job the worker is going through.',
				value: 'Running',
			},
			{
				key: 'jobSucceeded',
				kind: 'string',
				note: 'A job that reached every row.',
				value: 'Finished',
			},
			{
				key: 'mappingRequired',
				kind: '(label: string) => string',
				value: 'Guest needs a column',
			},
			{
				key: 'previewDuplicateHeader',
				kind: '(header: string) => string',
				note: 'The file names a header twice; the worker refuses it.',
				value: 'The file names the column “Code” twice',
			},
			{
				key: 'previewEncoding',
				kind: 'string',
				note: 'An encoding the worker cannot read (UTF-16BE).',
				value:
					'That file’s encoding cannot be read. Save it as UTF-8 and try again',
			},
			{
				key: 'previewNotArray',
				kind: 'string',
				note: 'A JSON file whose top level is not a list.',
				value: 'A JSON file must hold a list of rows',
			},
			{
				key: 'previewNotice',
				kind: 'string',
				note: 'The preview is a sample; the worker checks every row.',
				value:
					'This is the start of the file. Every row is checked during the import; failed rows are listed with the reason.',
			},
			{
				key: 'previewRows',
				kind: '(rows: number) => string',
				value: 'First 10 rows',
			},
			{
				key: 'previewUnreadable',
				kind: 'string',
				note: 'No header with rows in the first 64 KB.',
				value: 'That file could not be read: no header with rows under it',
			},
			{
				key: 'previewWarnings',
				kind: '(rows: number) => string',
				note: 'Preview rows the schema warns about.',
				value: '2 with warnings',
			},
			{
				key: 'recordExported',
				kind: 'string',
				note: 'An export row written to the file.',
				value: 'Exported',
			},
			{
				key: 'recordFailed',
				kind: 'string',
				note: 'A failed row. Its codes are read under it.',
				value: 'Failed',
			},
			{
				key: 'recordImported',
				kind: 'string',
				note: 'An import row the resource took in.',
				value: 'Imported',
			},
			{
				key: 'recordPending',
				kind: 'string',
				note: 'A row the worker has not reached yet.',
				value: 'Pending',
			},
			{
				key: 'recordRow',
				kind: 'string',
				note: 'Heads the column of file line numbers in the records list.',
				value: 'Row',
			},
			{
				key: 'recordStatus',
				kind: 'string',
				note: 'Heads the column saying what became of each row.',
				value: 'Result',
			},
			{
				key: 'resultLater',
				kind: 'string',
				note: 'Says the work outlives the surface; resultLink follows.',
				value:
					'This keeps running after you close it. Follow the result on its page:',
			},
			{
				key: 'rowError',
				kind: '(code: string) => string',
				note: 'A row error code as words; unknown codes stay readable.',
				value: 'Not a valid email',
			},
			{
				key: 'sending',
				kind: 'string',
				note: 'Shown while the export or import request is in flight.',
				value: 'Sending the request…',
			},
			{
				key: 'stepData',
				kind: 'string',
				note: 'Export step one: which rows, shape and columns.',
				value: 'Data',
			},
			{
				key: 'stepDone',
				kind: 'string',
				value: 'Result',
			},
			{
				key: 'stepFile',
				kind: 'string',
				value: 'File',
			},
			{
				key: 'stepMap',
				kind: 'string',
				value: 'Columns',
			},
			{
				key: 'stepPreview',
				kind: 'string',
				note: 'Import step three: the head of the file, mapped.',
				value: 'Preview',
			},
			{
				key: 'uploading',
				kind: 'string',
				note: 'Shown while the file goes up to storage.',
				value: 'Uploading the file…',
			},
		],
		group: 'transfer',
		read: 'DataTransferExport, DataTransferImport',
	},
	{
		entries: [
			{
				key: 'reason',
				kind: 'string',
				note: 'The reason when the one handed over is blank.',
				value: 'This is not available to you right now.',
			},
			{
				key: 'title',
				kind: 'string',
				note: 'Heads the reason card; the reason sits under it.',
				value: 'Not available',
			},
		],
		group: 'unavailable',
		read: 'Unavailable, and the denied read of Table, List, Select, Loaded',
	},
	{
		entries: [
			{
				key: 'cancel',
				kind: 'string',
				value: 'Keep editing',
			},
			{
				key: 'confirm',
				kind: 'string',
				value: 'Leave without saving',
			},
			{
				key: 'description',
				kind: 'string',
				value: 'You have unsaved changes. Leaving now will discard them.',
			},
			{
				key: 'title',
				kind: 'string',
				value: 'Leave without saving?',
			},
		],
		group: 'unsaved',
		read: 'the useUnsaved hook',
	},
	{
		entries: [
			{
				key: 'anyOfKind',
				kind: '(kind: string) => string',
				value: 'any image',
			},
			{
				key: 'cancel',
				kind: 'string',
				value: 'Cancel',
			},
			{
				key: 'cancelFile',
				kind: '(name: string) => string',
				value: 'Cancel uploading logo.png',
			},
			{
				key: 'canceled',
				kind: 'string',
				value: 'Upload canceled, nothing was saved',
			},
			{
				key: 'dismiss',
				kind: 'string',
				value: 'Dismiss',
			},
			{
				key: 'failed',
				kind: 'string',
				value: 'Upload failed',
			},
			{
				key: 'full',
				kind: '(count: number) => string',
				value: 'Holds up to 3 files. Remove one to add another.',
			},
			{
				key: 'imageAtLeast',
				kind: '(width: number | undefined, height: number | undefined) => string',
				value: 'At least 400 × 300 px',
			},
			{
				key: 'imageAtMost',
				kind: '(width: number | undefined, height: number | undefined) => string',
				value: 'At most 4000 px wide',
			},
			{
				key: 'maxFiles',
				kind: '(count: number) => string',
				value: 'Up to 3 files',
			},
			{
				key: 'maxSize',
				kind: '(size: string) => string',
				value: 'Max 5 MB per file',
			},
			{
				key: 'rejectedAccept',
				kind: 'string',
				value: 'Not an accepted file type',
			},
			{
				key: 'rejectedImageBounds',
				kind: '(width: number, height: number) => string',
				value: '120 × 80 px is outside the allowed size',
			},
			{
				key: 'rejectedMaxFiles',
				kind: '(count: number) => string',
				value: 'Only 3 files fit',
			},
			{
				key: 'rejectedMaxSize',
				kind: '(size: string) => string',
				value: 'Larger than 5 MB',
			},
			{
				key: 'rejections',
				kind: 'string',
				value: 'Files not added',
			},
			{
				key: 'remove',
				kind: '(name: string) => string',
				value: 'Remove logo.png',
			},
			{
				key: 'replace',
				kind: 'string',
				value: 'Replace',
			},
			{
				key: 'replaceFile',
				kind: '(name: string) => string',
				value: 'Replace logo.png',
			},
			{
				key: 'retry',
				kind: 'string',
				value: 'Retry',
			},
			{
				key: 'retryFile',
				kind: '(name: string) => string',
				value: 'Retry uploading logo.png',
			},
			{
				key: 'saved',
				kind: 'string',
				value: 'Uploaded',
			},
			{
				key: 'selected',
				kind: 'string',
				value: 'Waiting to upload',
			},
			{
				key: 'types',
				kind: '(list: string) => string',
				value: 'Accepts PNG, JPEG, or PDF',
			},
			{
				key: 'uploading',
				kind: '(percent: number | undefined) => string',
				value: 'Uploading… 40%',
			},
			{
				key: 'waitForUploads',
				kind: 'string',
				value: 'Wait for the uploads to finish',
			},
		],
		group: 'uploader',
		read: 'Uploader',
	},
])

/** Counted, not typed: a number in the prose was the first thing to go stale. */
const labelEntries = (labelGroups as readonly LabelGroupView[]).flatMap(
	(group) => group.entries,
)
const labelCount = labelEntries.length
const interpolatedCount = labelEntries.filter((entry) =>
	entry.kind.includes('=>'),
).length

/**
 * A translation of twelve of the groups, used by the previews on this page and
 * printed in full under Usage. It is not the whole contract, and an app should
 * not start from it: react-i18n ships pt-BR complete, as `componentMessages['pt-br']`,
 * and a half-translated app is the failure this provider exists to prevent.
 */
const ptBR: PartialTuryMessages = {
	breadcrumb: {
		label: 'Trilha de navegação',
		more: 'Mais',
	},
	colorPicker: {
		selectColor: 'Selecionar cor',
		transparent: 'Transparente',
	},
	common: {
		apply: 'Aplicar',
		cancel: 'Cancelar',
		clear: 'Limpar',
		close: 'Fechar',
		from: (value) => `A partir de ${value}`,
		optional: '(opcional)',
		upTo: (value) => `Até ${value}`,
	},
	confirm: {
		acknowledgeBlocked: 'Marque a declaração acima para continuar.',
		cancel: 'Cancelar',
		confirm: 'Confirmar',
		error: 'Não deu certo. Tente de novo.',
		otpBlocked: 'Digite o código inteiro para continuar.',
		otpLabel: 'Código de uso único',
		passwordBlocked: 'Digite sua senha para continuar.',
		passwordLabel: 'Senha',
		typedBlocked: (value) => `Digite ${value} exatamente para continuar.`,
		typedLabel: (value) => `Digite ${value} para confirmar`,
	},
	currencyInput: {
		maximum: 'Valor máximo',
		minimum: 'Valor mínimo',
		open: 'Definir faixa de valores',
		rangePlaceholder: 'Filtrar por valor',
	},
	dateRangeInput: {
		custom: 'Personalizado',
		last7Days: 'Últimos 7 dias',
		last30Days: 'Últimos 30 dias',
		lastMonth: 'Mês passado',
		thisMonth: 'Este mês',
		today: 'Hoje',
		yesterday: 'Ontem',
	},
	list: {
		empty: 'Nenhum dado encontrado',
		error: 'Não foi possível carregar os dados',
		loadMore: 'Carregar mais',
	},
	loader: {
		loading: 'Carregando',
	},
	pagination: {
		allLoaded: 'Tudo já foi carregado',
		label: 'Paginação',
		loadMore: 'Carregar mais',
		next: 'Próxima página',
		onFirstPage: 'Você está na primeira página',
		onLastPage: 'Você está na última página',
		previous: 'Página anterior',
		range: (from, to, total) => `${from}-${to} de ${total}`,
		rowsPerPage: 'Linhas por página',
	},
	stepper: {
		completed: 'Concluído',
		finish: 'Concluir',
		next: 'Avançar',
		previous: 'Voltar',
		step: (active, total) => `Etapa ${active} de ${total}`,
	},
	table: {
		empty: 'Nenhum registro encontrado',
	},
	unsaved: {
		cancel: 'Continuar editando',
		confirm: 'Sair sem salvar',
		description: 'Você tem alterações não salvas. Sair agora vai descartá-las.',
		title: 'Sair sem salvar?',
	},
}

/** Overriding one string in one group, to show the siblings survive. */
const oneString: PartialTuryMessages = {
	stepper: {
		next: 'Continuar',
	},
}

const usageCode = `import { TuryMessagesProvider } from '@turystack/react-ui'
import type { PartialTuryMessages } from '@turystack/react-ui'

// Module scope, not inline: the provider memoises on this reference, so an
// object literal written in JSX rebuilds the merged table on every render.
const ptBR: PartialTuryMessages = {
  breadcrumb: {
    label: 'Trilha de navegação',
    more: 'Mais',
  },
  colorPicker: {
    selectColor: 'Selecionar cor',
    transparent: 'Transparente',
  },
  common: {
    apply: 'Aplicar',
    cancel: 'Cancelar',
    clear: 'Limpar',
    close: 'Fechar',
    from: (value) => \`A partir de \${value}\`,
    optional: '(opcional)',
    upTo: (value) => \`Até \${value}\`,
  },
  confirm: {
    acknowledgeBlocked: 'Marque a declaração acima para continuar.',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    error: 'Não deu certo. Tente de novo.',
    otpBlocked: 'Digite o código inteiro para continuar.',
    otpLabel: 'Código de uso único',
    passwordBlocked: 'Digite sua senha para continuar.',
    passwordLabel: 'Senha',
    typedBlocked: (value) => \`Digite \${value} exatamente para continuar.\`,
    typedLabel: (value) => \`Digite \${value} para confirmar\`,
  },
  currencyInput: {
    maximum: 'Valor máximo',
    minimum: 'Valor mínimo',
    open: 'Definir faixa de valores',
    rangePlaceholder: 'Filtrar por valor',
  },
  dateRangeInput: {
    custom: 'Personalizado',
    last30Days: 'Últimos 30 dias',
    last7Days: 'Últimos 7 dias',
    lastMonth: 'Mês passado',
    thisMonth: 'Este mês',
    today: 'Hoje',
    yesterday: 'Ontem',
  },
  list: {
    empty: 'Nenhum dado encontrado',
    error: 'Não foi possível carregar os dados',
    loadMore: 'Carregar mais',
  },
  loader: {
    loading: 'Carregando',
  },
  pagination: {
    allLoaded: 'Tudo já foi carregado',
    label: 'Paginação',
    loadMore: 'Carregar mais',
    next: 'Próxima página',
    onFirstPage: 'Você está na primeira página',
    onLastPage: 'Você está na última página',
    previous: 'Página anterior',
    range: (from, to, total) => \`\${from}-\${to} de \${total}\`,
    rowsPerPage: 'Linhas por página',
  },
  stepper: {
    completed: 'Concluído',
    finish: 'Concluir',
    next: 'Avançar',
    previous: 'Voltar',
    step: (active, total) => \`Etapa \${active} de \${total}\`,
  },
  table: {
    empty: 'Nenhum registro encontrado',
  },
  unsaved: {
    cancel: 'Continuar editando',
    confirm: 'Sair sem salvar',
    description: 'Você tem alterações não salvas. Sair agora vai descartá-las.',
    title: 'Sair sem salvar?',
  },
}

<TuryMessagesProvider messages={ptBR}>
  <App />
</TuryMessagesProvider>

// One string, one group — the siblings keep their defaults
<TuryMessagesProvider messages={{ stepper: { next: 'Continuar' } }}>
  <Checkout />
</TuryMessagesProvider>

// Reading them yourself, for a string of your own that has to match
import { useTuryMessages } from '@turystack/react-ui'

function EmptyState() {
  const messages = useTuryMessages()
  return <p>{messages.list.empty}</p>
}

// Merging by hand, without rendering a provider
import { defaultMessages, mergeMessages } from '@turystack/react-ui'

const messages = mergeMessages(ptBR)    // every group, pt-BR over the defaults
const english = mergeMessages(undefined) // === defaultMessages`

function GroupTable({ group }: { group: LabelGroupView }) {
	return (
		<div className="overflow-hidden rounded-lg border border-border">
			<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-border border-b bg-muted/50 px-4 py-2">
				<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-foreground text-xs">
					{group.group}
				</code>
				<span className="text-muted-foreground text-xs">
					read by {group.read}
				</span>
			</div>
			<dl className="divide-y divide-border">
				{group.entries.map((entry) => (
					<div
						className="grid gap-x-4 gap-y-1 px-4 py-3 sm:grid-cols-[16rem_1fr]"
						key={entry.key}
					>
						<dt className="flex flex-wrap items-baseline gap-2">
							<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-foreground text-xs">
								{entry.key}
							</code>
							<code className="text-lib text-xs">{entry.kind}</code>
						</dt>
						<dd className="space-y-1 text-sm">
							<p className="text-foreground">“{entry.value}”</p>
							{entry.note && (
								<p className="text-muted-foreground text-xs">{entry.note}</p>
							)}
						</dd>
					</div>
				))}
			</dl>
		</div>
	)
}

/** Reads the context directly, so a preview can show what a subtree sees. */
function Readout({ title }: { title: string }) {
	const messages = useTuryMessages()

	const lines = [
		[
			'pagination.range(21, 40, 100)',
			messages.pagination.range(21, 40, 100),
		],
		[
			'pagination.rowsPerPage',
			messages.pagination.rowsPerPage,
		],
		[
			'stepper.step(2, 4)',
			messages.stepper.step(2, 4),
		],
		[
			'common.from("R$ 10,00")',
			messages.common.from('R$ 10,00'),
		],
		[
			'common.upTo("R$ 50,00")',
			messages.common.upTo('R$ 50,00'),
		],
		[
			'list.empty',
			messages.list.empty,
		],
	]

	return (
		<div className="w-full space-y-2 rounded-lg border border-border p-4">
			<p className="font-medium text-foreground text-sm">{title}</p>
			<dl className="space-y-1">
				{lines.map(([key, value]) => (
					<div
						className="flex flex-wrap items-baseline gap-2"
						key={key}
					>
						<dt className="text-muted-foreground text-xs">{key}</dt>
						<dd className="text-foreground text-sm">{value}</dd>
					</div>
				))}
			</dl>
		</div>
	)
}

function Flow() {
	const [active, setActive] = useState(0)

	return (
		<div className="w-full">
			<Stepper
				active={active}
				onActiveChange={setActive}
				size="sm"
			>
				<Stepper.Step label="Account">
					<p className="text-muted-foreground text-sm">Name and e-mail.</p>
				</Stepper.Step>
				<Stepper.Step label="Payment">
					<p className="text-muted-foreground text-sm">Card details.</p>
				</Stepper.Step>
				<Stepper.Completed>
					<p className="text-muted-foreground text-sm">Done.</p>
				</Stepper.Completed>
				<Stepper.Previous />
				<Stepper.Next />
			</Stepper>
		</div>
	)
}

function Column({ children, title }: { children: ReactNode; title: string }) {
	return (
		<div className="w-full space-y-2 rounded-lg border border-border p-4">
			<p className="font-medium text-foreground text-sm">{title}</p>
			{children}
		</div>
	)
}

/** A typed Confirm, whose blocked hint has no per-instance prop at all. */
function TranslatedConfirm() {
	const [open, setOpen] = useState(false)

	return (
		<TuryMessagesProvider messages={ptBR}>
			<div className="flex flex-col items-center gap-3">
				<Button
					onClick={() => setOpen(true)}
					variant="destructive"
				>
					Excluir projeto
				</Button>
				<Confirm
					confirmationValue="acme-prod"
					confirmProps={{
						variant: 'destructive',
					}}
					description="O projeto e tudo dentro dele vai junto."
					mode="typed"
					onClose={() => setOpen(false)}
					open={open}
					title="Excluir acme-prod?"
				/>
			</div>
		</TuryMessagesProvider>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Core
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					TuryMessagesProvider
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					Every word the library writes on its own, in one place.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={providerProps} />
			</section>

			<SlotsSection slug="tury-messages-provider" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Why it exists</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A primitive that hardcodes a word decides the product’s language for
					the app consuming it, and the app has no way to argue.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The contract</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					{labelGroups.length} groups, {labelCount} strings: key, type, English
					default and, when the name is unclear, its purpose.
				</p>
				<div className="space-y-4">
					{labelGroups.map((group) => (
						<GroupTable
							group={group}
							key={group.group}
						/>
					))}
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Overriding is per group
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						PartialTuryMessages
					</code>{' '}
					is a partial at both levels: every group is optional, and every key
					inside a group is optional.
				</p>
				<CodeBlock
					code={`export function mergeMessages(
  overrides: PartialTuryMessages | undefined,
): TuryMessages {
  if (!overrides) {
    return defaultMessages
  }

  const merged: Record<string, unknown> = {}
  for (const [group, strings] of Object.entries(defaultMessages)) {
    merged[group] = {
      ...strings,
      ...overrides[group as keyof TuryMessages],
    }
  }
  return merged as TuryMessages
}`}
					filename="tury-messages-provider.utils.ts"
					language="ts"
				/>
				<p className="max-w-prose text-muted-foreground text-sm">
					The same stepper three times. The middle one overrides only{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						stepper.next
					</code>
					; the rest of the group stays English.
				</p>
				<ComponentPreview
					className="flex-col items-stretch gap-4"
					title="Nothing, one string, and the whole group"
				>
					<Column title="No provider — the English defaults">
						<Flow />
					</Column>
					<Column title="messages={{ stepper: { next: 'Continuar' } }}">
						<TuryMessagesProvider messages={oneString}>
							<Flow />
						</TuryMessagesProvider>
					</Column>
					<Column title="messages={ptBR}">
						<TuryMessagesProvider messages={ptBR}>
							<Flow />
						</TuryMessagesProvider>
					</Column>
				</ComponentPreview>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						mergeMessages
					</code>{' '}
					is exported, so you can resolve the table without a provider, e.g. in
					a test.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					useTuryMessages() needs no provider
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The context is created holding{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						defaultMessages
					</code>
					, not{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						undefined
					</code>
					, so{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						useTuryMessages()
					</code>{' '}
					outside a provider returns them instead of throwing.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					The hook is worth using for your own copy too, wherever a string of
					yours sits next to one of the library’s and has to agree with it.
				</p>
				<ComponentPreview
					className="flex-col items-stretch gap-4"
					title="The same hook, inside and outside a provider"
				>
					<Readout title="No provider" />
					<TuryMessagesProvider messages={ptBR}>
						<Readout title="Inside TuryMessagesProvider messages={ptBR}" />
					</TuryMessagesProvider>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The {interpolatedCount} that interpolate
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						stepper.step(active, total)
					</code>
					,{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						pagination.range(from, to, total)
					</code>{' '}
					and every other function-typed entry are functions, not templates.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					These are the strings a translator most often breaks, because dropping
					an argument still compiles.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					What a translation actually buys
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The{' '}
					<code className="rounded-lg bg-muted px-1.5 py-0.5 text-xs">
						confirm
					</code>{' '}
					group is the one that shows why this has to live in a provider rather
					than in props.
				</p>
				<ComponentPreview title="A typed Confirm with messages={ptBR}">
					<TranslatedConfirm />
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="messages.ts"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute(
	'/libs/react-ui/components/tury-messages-provider',
)({
	component: Page,
})
