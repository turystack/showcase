import {
	Alert,
	Button,
	type FormDraftSource,
	Input,
	Label,
	Textarea,
	useFormDraft,
} from '@turystack/react-ui'
import { useState, useSyncExternalStore } from 'react'

type EventValues = {
	name: string
	notes: string
}

const EMPTY: EventValues = {
	name: '',
	notes: '',
}

/** The three calls the hook asks of a form, over plain values. React Hook Form's useForm() already has them. */
function createForm() {
	let values = EMPTY
	const readers = new Set<() => void>()
	const subscribers = new Set<
		Parameters<FormDraftSource<EventValues>['subscribe']>[0]['callback']
	>()

	function change(next: EventValues) {
		values = next
		for (const read of readers) {
			read()
		}
		for (const callback of subscribers) {
			callback({
				defaultValues: EMPTY,
				values,
			})
		}
	}

	const source: FormDraftSource<EventValues> = {
		getValues: () => values,
		reset: (next) => change(next ?? EMPTY),
		subscribe: ({ callback }) => {
			subscribers.add(callback)

			return () => subscribers.delete(callback)
		},
	}

	return {
		read: () => values,
		set: (patch: Partial<EventValues>) =>
			change({
				...values,
				...patch,
			}),
		source,
		watch: (reader: () => void) => {
			readers.add(reader)

			return () => readers.delete(reader)
		},
	}
}

function EventForm({
	draftKey,
	onDraftKeyChange,
}: {
	draftKey: string | undefined
	onDraftKeyChange: (draftKey: string | undefined) => void
}) {
	const [form] = useState(createForm)
	const values = useSyncExternalStore(form.watch, form.read)
	const draft = useFormDraft({
		draftKey,
		form: form.source,
		name: 'showcase-event',
		onDraftKeyChange,
		scope: [
			'showcase',
		],
	})

	return (
		<div className="space-y-4">
			{draft.restored && (
				<Alert>
					<Alert.Title>We kept what you had typed</Alert.Title>
					<Alert.Action>
						<Button
							onClick={draft.discard}
							size="sm"
							variant="outline"
						>
							Start over
						</Button>
					</Alert.Action>
				</Alert>
			)}
			<div className="space-y-1.5">
				<Label htmlFor="draft-name">Event</Label>
				<Input
					id="draft-name"
					onChange={(name) =>
						form.set({
							name: name ?? '',
						})
					}
					placeholder="Summer sale"
					value={values.name}
				/>
			</div>
			<div className="space-y-1.5">
				<Label htmlFor="draft-notes">Notes</Label>
				<Textarea
					id="draft-notes"
					onChange={(notes) =>
						form.set({
							notes: notes ?? '',
						})
					}
					placeholder="Meeting point, boats, food"
					value={values.notes}
				/>
			</div>
			<p className="text-muted-foreground text-xs">
				{draft.savedAt
					? `Saved in this browser at ${draft.savedAt.toLocaleTimeString()}`
					: 'Nothing saved yet'}
			</p>
		</div>
	)
}

/** Leaving unmounts the form; coming back with the same key, as the URL would, gives the draft back. */
export function FormDraftDemo() {
	const [draftKey, setDraftKey] = useState<string>()
	const [open, setOpen] = useState(true)

	return (
		<div className="w-full max-w-md space-y-4">
			<Button
				onClick={() => setOpen((current) => !current)}
				size="sm"
				variant="outline"
			>
				{open ? 'Leave the form' : 'Come back'}
			</Button>
			{open && (
				<EventForm
					draftKey={draftKey}
					onDraftKeyChange={setDraftKey}
				/>
			)}
			<code className="block text-muted-foreground text-xs">
				/events/new{draftKey ? `?draft=${draftKey}` : ''}
			</code>
		</div>
	)
}
