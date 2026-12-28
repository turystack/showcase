#!/usr/bin/env node

/**
 * The Env catalog page lists exactly what `@turystack/nestjs-config/env` holds.
 *
 * The page's table is written out by hand — the showcase does not depend on
 * nestjs-config — and a hand copy of a catalog is the drift the catalog exists
 * to end: a name added to `ENV` that the page never shows, or an alias the
 * page still lists after it was dropped. This reads the built catalog from the
 * sibling package and fails on any difference in names, owners, secret flags,
 * where-lists or aliases. Descriptions may be shortened on the page, so they
 * are not compared.
 */

import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

const ROOT = resolve(import.meta.dirname, '..')
const PAGE = resolve(ROOT, 'src/routes/libs/nestjs-config/env-catalog.tsx')
const CATALOG = resolve(ROOT, '../nestjs-config/dist/env/index.js')

if (!existsSync(CATALOG)) {
	console.error(
		`✖ ${CATALOG} is missing — build nestjs-config (\`pnpm --dir ../nestjs-config build\`) before checking the Env catalog page`,
	)
	process.exit(1)
}

const { ENV, ENV_ALIASES } = await import(pathToFileURL(CATALOG).href)
const source = readFileSync(PAGE, 'utf8')

const block = (name) => {
	const start = source.indexOf(`const ${name} = [`)
	const end = source.indexOf('\n]\n', start)
	if (start < 0 || end < 0) {
		console.error(`✖ ${PAGE}: no \`const ${name} = [ … ]\` to read`)
		process.exit(1)
	}
	return source.slice(start, end)
}

const rows = [
	...block('catalog').matchAll(
		/name: '([A-Z0-9_]+)',\s*owner: '([^']+)',\s*secret: (true|false),\s*where: '([^']+)'/g,
	),
].map(([, name, owner, secret, where]) => ({
	name,
	owner,
	secret: secret === 'true',
	where,
}))

const pageAliases = [
	...block('aliases').matchAll(/\[\s*'([A-Z0-9_]+)',\s*'([A-Z0-9_]+)',\s*\]/g),
].map(([, from, to]) => `${from}→${to}`)

const problems = []
const byName = new Map(
	rows.map((row) => [
		row.name,
		row,
	]),
)

for (const [name, entry] of Object.entries(ENV)) {
	const row = byName.get(name)
	if (!row) {
		problems.push(`${name} is in the catalog but not on the page`)
		continue
	}
	const where = entry.where.join(' · ')
	if (row.owner !== entry.owner) {
		problems.push(
			`${name}: owner on the page is ${row.owner}, catalog says ${entry.owner}`,
		)
	}
	if (row.secret !== entry.secret) {
		problems.push(
			`${name}: secret on the page is ${row.secret}, catalog says ${entry.secret}`,
		)
	}
	if (row.where !== where) {
		problems.push(
			`${name}: where on the page is "${row.where}", catalog says "${where}"`,
		)
	}
}

for (const row of rows) {
	if (!Object.hasOwn(ENV, row.name)) {
		problems.push(`${row.name} is on the page but not in the catalog`)
	}
}

const catalogAliases = Object.entries(ENV_ALIASES).map(
	([from, to]) => `${from}→${to}`,
)
for (const alias of catalogAliases) {
	if (!pageAliases.includes(alias)) {
		problems.push(`alias ${alias} is in the catalog but not on the page`)
	}
}
for (const alias of pageAliases) {
	if (!catalogAliases.includes(alias)) {
		problems.push(`alias ${alias} is on the page but not in the catalog`)
	}
}

if (problems.length > 0) {
	console.error(
		`✖ Env catalog page disagrees with @turystack/nestjs-config/env:`,
	)
	for (const problem of problems) {
		console.error(`  ${problem}`)
	}
	process.exit(1)
}

console.log(
	`✓ Env catalog page matches the catalog (${rows.length} names, ${pageAliases.length} aliases)`,
)
