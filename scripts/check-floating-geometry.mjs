#!/usr/bin/env node

/**
 * The floating label's geometry, measured in a real browser.
 *
 * A floating label is right or wrong in pixels: whether the resting label sits
 * in the middle of the box, whether the floated label and the value read as one
 * centred block, whether a right section eats the label. None of that shows in
 * jsdom, and a theme that changes `--field-height-*` or `--field-inset-*` moves
 * all of it — so this builds a page of every control that can float a label
 * (src/checks/floating-geometry), in every section and state, at every size,
 * renders it in Chrome with the default theme and with Jade, and reads the
 * boxes back with getBoundingClientRect (measure.ts holds the rules, R1–R8).
 *
 * It reads `@turystack/react-ui` the way the site does — the linked dist — so
 * a react-ui change is measured after `pnpm build` there (check:linked-builds
 * catches a stale one).
 *
 * Browser: playwright-core from the sibling frontend-config package
 * (`PLAYWRIGHT_CORE` points elsewhere) driving the installed Google Chrome;
 * nothing is downloaded and nothing is installed here.
 *
 *   node scripts/check-floating-geometry.mjs                 # both themes
 *   node scripts/check-floating-geometry.mjs --theme jade    # one theme
 *   node scripts/check-floating-geometry.mjs --shots <dir>   # also screenshot
 */

import { existsSync, readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve } from 'node:path'
import process from 'node:process'
import { pathToFileURL } from 'node:url'

import react from '@vitejs/plugin-react-swc'
import { build } from 'vite'

const ROOT = resolve(import.meta.dirname, '..')
const WORK = resolve(ROOT, 'node_modules/.floating-geometry')
const OUT = join(WORK, 'dist')
const PAGE = 'scripts/floating-geometry/index.html'

function argument(name) {
	const at = process.argv.indexOf(name)
	return at >= 0 ? process.argv[at + 1] : undefined
}

const themes = argument('--theme')
	? [
			argument('--theme'),
		]
	: [
			'default',
			'jade',
		]
const shots = argument('--shots')

async function loadPlaywright() {
	const location =
		process.env.PLAYWRIGHT_CORE ??
		resolve(ROOT, '../frontend-config/node_modules/playwright-core/index.mjs')
	if (!existsSync(location)) {
		console.error(
			`check:floating-geometry: playwright-core not found at ${location}.\n` +
				'Set PLAYWRIGHT_CORE to its index.mjs.',
		)
		process.exit(1)
	}
	return import(pathToFileURL(location).href)
}

const TYPES = {
	'.css': 'text/css',
	'.html': 'text/html',
	'.js': 'text/javascript',
	'.svg': 'image/svg+xml',
	'.woff2': 'font/woff2',
}

/** The built page, served as-is on a free port. */
function serve() {
	const server = createServer((request, response) => {
		const path = decodeURIComponent(
			new URL(request.url ?? '/', 'http://x').pathname,
		)
		const file = join(OUT, path)
		if (!file.startsWith(OUT) || !existsSync(file)) {
			response.writeHead(404)
			response.end()
			return
		}
		response.writeHead(200, {
			'content-type': TYPES[extname(file)] ?? 'application/octet-stream',
		})
		response.end(readFileSync(file))
	})
	return new Promise((resolveServer) => {
		server.listen(0, '127.0.0.1', () => resolveServer(server))
	})
}

await build({
	base: './',
	build: {
		emptyOutDir: true,
		outDir: OUT,
		rollupOptions: {
			input: resolve(ROOT, PAGE),
		},
	},
	cacheDir: join(WORK, 'cache'),
	configFile: false,
	logLevel: 'warn',
	plugins: [
		react(),
	],
	resolve: {
		alias: {
			'@': resolve(ROOT, 'src'),
		},
		dedupe: [
			'react',
			'react-dom',
		],
	},
	root: ROOT,
})

const { chromium } = await loadPlaywright()
const server = await serve()
const { port } = server.address()
const browser = await chromium.launch({
	channel: 'chrome',
})

let failed = 0
let measured = 0

try {
	for (const theme of themes) {
		const page = await browser.newPage({
			viewport: {
				height: 1000,
				width: 1100,
			},
		})
		const errors = []
		page.on('pageerror', (error) => errors.push(String(error)))
		await page.route(/fonts\.(googleapis|gstatic)\.com/, (route) =>
			route.abort(),
		)
		await page.goto(`http://127.0.0.1:${port}/${PAGE}?theme=${theme}`)
		await page.waitForFunction(
			() => document.querySelectorAll('[data-case] .form-field').length > 0,
		)
		await page.evaluate(() => document.fonts.ready)
		const report = await page.evaluate(() => window.floatingGeometry.measure())
		if (errors.length > 0) {
			console.error(`${theme}: page errors\n  ${errors.join('\n  ')}`)
			failed += errors.length
		}
		measured += report.measured
		failed += report.failures.length
		console.log(
			`${theme}: ${report.fields} fields, ${report.measured} checks, ${report.failures.length} failed`,
		)
		for (const failure of report.failures) {
			console.log(`  ✗ ${failure.id} — ${failure.rule}: ${failure.detail}`)
		}
		if (shots) {
			await page.screenshot({
				fullPage: true,
				path: join(shots, `floating-geometry-${theme}.png`),
			})
		}
		await page.close()
	}
} finally {
	await browser.close()
	server.close()
}

if (failed > 0) {
	console.error(
		`check:floating-geometry: ${failed} of ${measured} checks failed`,
	)
	process.exit(1)
}

console.log(`check:floating-geometry: ${measured} checks passed`)
