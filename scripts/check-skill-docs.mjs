#!/usr/bin/env node

/**
 * Evaluates skill-docs the way the browser does.
 *
 * `vite build` bundles the module without running it, so a module-scope throw
 * lands in the browser rather than in CI — which is exactly how "no title for
 * 'README'" shipped green. Loading it through Vite's SSR pipeline runs the real
 * body, with the real globs, against the real skill packages.
 *
 * This replaces the parallel reimplementation that check-skill-titles.mjs used
 * to be: the two disagreed about README, and the disagreement was the bug.
 */

import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import process from 'node:process'

import { createServer } from 'vite'

const EXPECTED = [
	[
		'architecture',
		'architecturePatternDocs',
	],
	[
		'harness',
		'harnessDocs',
	],
	[
		'modeling',
		'modelingPatternDocs',
	],
	[
		'backend',
		'backendPatternDocs',
	],
	[
		'frontend',
		'frontendPatternDocs',
	],
	[
		'primitives',
		'frontendPrimitivesPatternDocs',
	],
	[
		'product-discovery',
		'productDiscoveryDocs',
	],
	[
		'proof-mode',
		'proofModeDocs',
	],
	[
		'code-review',
		'codeReviewDocs',
	],
	[
		'blueprint',
		'blueprintDocs',
	],
	[
		'ux-pattern',
		'uxPatternDocs',
	],
]

/**
 * Its own cache directory. The config forces a re-optimise on start, and a
 * second server on the default `node_modules/.vite` wipes the one `pnpm dev`
 * is serving from: every open page answered 504 "Outdated Optimize Dep" until
 * the dev server was restarted.
 */
const cacheDir = mkdtempSync(path.join(tmpdir(), 'showcase-skill-docs-'))

const server = await createServer({
	cacheDir,
	configFile: 'vite.config.ts',
	logLevel: 'error',
	optimizeDeps: {
		noDiscovery: true,
	},
	server: {
		hmr: false,
		middlewareMode: true,
	},
})

const problems = []

try {
	const docs = await server.ssrLoadModule('/src/lib/skill-docs.ts')

	for (const path of docs.untitledSections) {
		problems.push(
			`no title for ${path} — add it to the title map, and to its sidebar in search-items.ts, before shipping the section`,
		)
	}

	for (const [name, exported] of EXPECTED) {
		const set = docs[exported]

		if (!Array.isArray(set) || set.length === 0) {
			problems.push(`${name}: ${exported} is empty — the glob resolved nothing`)
			continue
		}

		for (const doc of set) {
			if (doc.slug === 'README') {
				problems.push(`${name}: README leaked into the section list`)
			}

			// A slash or a dot left in the slug would be a URL segment the
			// `$section` route never matches.
			if (!/^[A-Za-z0-9-]+$/.test(doc.slug)) {
				problems.push(`${name}: '${doc.slug}' is not one URL-safe segment`)
			}

			if (!doc.title || doc.title === doc.slug) {
				problems.push(`${name}: '${doc.slug}' has no real title`)
			}
		}
	}
} catch (error) {
	problems.push(`skill-docs threw while loading: ${error.message}`)
} finally {
	await server.close()
	rmSync(cacheDir, {
		force: true,
		recursive: true,
	})
}

if (problems.length > 0) {
	process.stdout.write(`\n✖ ${problems.length} skill doc problem(s):\n`)
	for (const problem of problems) {
		process.stdout.write(`  ${problem}\n`)
	}
	process.stdout.write('\n')
	process.exitCode = 1
} else {
	process.stdout.write(
		`\n✓ ${EXPECTED.length} skill modules evaluate: no README, every section titled\n\n`,
	)
}
