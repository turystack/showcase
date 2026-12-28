/**
 * The storage and the worker the DataTransfer pages pretend to have.
 *
 * `DataTransferImport` hands a file to `onUpload` and, later, only its
 * `storage_key` to `onImport` — so a page that fakes the API needs somewhere
 * to keep the file between the two, and a worker that reads it whole. The
 * browser's preview reads only the head; this is the other side.
 */
import type { DataTransferFormat } from '@turystack/react-ui'

/** The fake bucket: what `onUpload` put there, by storage key. */
const storage = new Map<string, File>()

function wait(milliseconds: number) {
	return new Promise((resolve) => setTimeout(resolve, milliseconds))
}

/** The fake presigned upload: the file goes in, a key comes out. */
export async function uploadToFakeStorage(file: File, milliseconds: number) {
	await wait(milliseconds)

	const storage_key = `tmp/${Math.random().toString(36).slice(2, 8)}/${file.name}`

	storage.set(storage_key, file)

	return {
		storage_key,
	}
}

/** The worker's read of a CSV, cut down for the showcase: quotes, `,` or `;`, nothing trimmed. */
function readCsv(text: string) {
	const clean = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
	const semicolonSeparated = (clean.split('\n')[0] ?? '').includes(';')
	const delimiter = semicolonSeparated ? ';' : ','
	const records: string[][] = []
	let record: string[] = []
	let cell = ''
	let quoted = false

	for (let index = 0; index < clean.length; index += 1) {
		const character = clean[index]

		if (quoted && character === '"' && clean[index + 1] === '"') {
			cell += '"'
			index += 1
		} else if (character === '"') {
			quoted = !quoted
		} else if (!quoted && character === delimiter) {
			record.push(cell)
			cell = ''
		} else if (!quoted && character === '\n') {
			record.push(cell)
			records.push(record)
			record = []
			cell = ''
		} else {
			cell += character
		}
	}

	record.push(cell)
	records.push(record)

	const [head = [], ...body] = records.filter((entry) =>
		entry.some((value) => value !== ''),
	)

	return body.map((cells) =>
		Object.fromEntries(
			head.map((name, index) => [
				name,
				cells[index] ?? '',
			]),
		),
	)
}

/** Every row of a stored file, by header — the worker reads it all. */
export async function readStoredRows(
	storage_key: string,
	format: DataTransferFormat,
): Promise<Record<string, string>[]> {
	const file = storage.get(storage_key)

	if (!file) {
		throw new Error('The upload expired. Choose the file again.')
	}

	const text = await file.text()

	if (format === 'csv') {
		return readCsv(text)
	}

	const values: unknown[] =
		format === 'json'
			? JSON.parse(text)
			: text
					.split('\n')
					.filter((line) => line.trim() !== '')
					.map((line) => JSON.parse(line))

	return values.map((value) =>
		Object.fromEntries(
			Object.entries(value as Record<string, unknown>).map(([key, cell]) => [
				key,
				cell === null || cell === undefined ? '' : String(cell),
			]),
		),
	)
}
