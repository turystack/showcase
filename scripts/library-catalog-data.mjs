#!/usr/bin/env node

/**
 * The data behind the Catalog page, taken from the card each library carries.
 *
 * The cards live in the `turystack.catalog` field of every library's
 * `package.json`, and `../scripts/library-catalog.mjs` is the one reader of
 * them: it refuses an invalid card and a harness catalogue that is out of date.
 * This runs it and reshapes its answer, so the page, the catalogue of the
 * harness and the libraries cannot say three different things.
 *
 * Usage: node scripts/library-catalog-data.mjs [--check]
 */

import { execFileSync } from 'node:child_process'
import {
	existsSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import process from 'node:process'

const ROOT = resolve(import.meta.dirname, '..')
const READER = resolve(ROOT, '../scripts/library-catalog.mjs')
const ROUTES = resolve(ROOT, 'src/routes/libs')
const TARGET = resolve(ROOT, 'src/data/library-catalog.json')

function readCards() {
	const directory = mkdtempSync(join(tmpdir(), 'showcase-catalog-'))
	const file = join(directory, 'cards.json')

	try {
		execFileSync(
			process.execPath,
			[
				READER,
				'--check',
				'--json',
				file,
			],
			{
				stdio: [
					'ignore',
					'ignore',
					'inherit',
				],
			},
		)

		return JSON.parse(readFileSync(file, 'utf8'))
	} finally {
		rmSync(directory, {
			force: true,
			recursive: true,
		})
	}
}

/** One library as the page reads it: its approvals by the name of each one. */
function toRow({ approval = {}, ...card }, infrastructure) {
	return {
		...card,
		approvals: Object.entries(approval).map(([key, reason]) => ({
			name: infrastructure[key],
			reason,
		})),
	}
}

function stop(message) {
	process.stdout.write(`\n✖ library catalog: ${message}\n\n`)
	process.exit(1)
}

let cards

try {
	cards = readCards()
} catch {
	stop('the cards cannot be read — the reason is above')
}

const pageless = cards.libraries
	.map(({ library }) => library)
	.filter(
		(library) =>
			!existsSync(join(ROUTES, `${library}.tsx`)) &&
			!existsSync(join(ROUTES, library)),
	)

if (pageless.length > 0) {
	stop(`${pageless.join(', ')} has a card and no page under /libs`)
}

const generated = `${JSON.stringify(
	{
		areas: cards.areas,
		libraries: cards.libraries.map((card) => toRow(card, cards.infrastructure)),
	},
	null,
	'\t',
)}\n`

if (process.argv.includes('--check')) {
	const current = existsSync(TARGET) ? readFileSync(TARGET, 'utf8') : ''

	if (current !== generated) {
		stop(
			'src/data/library-catalog.json is not what the libraries say — run `pnpm library-catalog:write`',
		)
	}
} else {
	writeFileSync(TARGET, generated, 'utf8')
}

process.stdout.write(
	`\n✓ library catalog: ${cards.libraries.length} cards, each with its page\n\n`,
)
