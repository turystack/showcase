#!/usr/bin/env node

/**
 * Copies native-molda's code samples from the files that prove them.
 *
 * Every Swift and Kotlin snippet of `native-molda/README.md` is, word for word, a
 * region of the end-to-end tests that compile and run it against a generated
 * client (`native-molda/src/readme.test.ts` holds the two together). So the site
 * takes its samples from the README and never types one: a sample written here
 * by hand would be an API nobody compiled. The plain `query` read comes from
 * the example app (`native-molda/examples/customer`), which both platforms build.
 *
 * A sample is found by the heading it sits under, its language and its place
 * there, never by line number. `--check` re-derives and fails when the
 * generated file differs, so a README change reaches the site or stops the
 * build.
 */

import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import process from 'node:process'

const ROOT = resolve(import.meta.dirname, '..')
const MOLDA = resolve(ROOT, '../native-molda')
const OUTPUT = resolve(ROOT, 'src/data/molda-samples.ts')

/** name → [README heading, language, position among that language's blocks under it] */
const README_SAMPLES = {
	commands: [
		'## Configuration',
		'bash',
		0,
	],
	configuration: [
		'## Configuration',
		'ts',
		0,
	],
	gates: [
		'## Development',
		'bash',
		0,
	],
	gradle: [
		'## Adding the runtime',
		'kotlin',
		0,
	],
	installation: [
		'## Installation',
		'bash',
		0,
	],
	kotlinCall: [
		'### Calling',
		'kotlin',
		1,
	],
	kotlinClient: [
		'### Calling',
		'kotlin',
		0,
	],
	kotlinErrors: [
		'### Errors and their codes',
		'kotlin',
		0,
	],
	kotlinFormFields: [
		'### Form fields',
		'kotlin',
		0,
	],
	kotlinLabels: [
		'### Labels and native-ui options',
		'kotlin',
		0,
	],
	kotlinLogging: [
		'### Logging',
		'kotlin',
		0,
	],
	kotlinOfflineCache: [
		'### Offline cache and the inspector',
		'kotlin',
		0,
	],
	kotlinOpenEnum: [
		'### Open enums',
		'kotlin',
		0,
	],
	kotlinPatch: [
		'### PATCH: absent, null or a value',
		'kotlin',
		0,
	],
	kotlinServerState: [
		'### Server state',
		'kotlin',
		0,
	],
	kotlinValidation: [
		'### Validation',
		'kotlin',
		0,
	],
	kotlinWords: [
		'## Words through native-i18n',
		'kotlin',
		0,
	],
	swiftCall: [
		'### Calling',
		'swift',
		1,
	],
	swiftClient: [
		'### Calling',
		'swift',
		0,
	],
	swiftErrors: [
		'### Errors and their codes',
		'swift',
		0,
	],
	swiftFormFields: [
		'### Form fields',
		'swift',
		0,
	],
	swiftLabels: [
		'### Labels and native-ui options',
		'swift',
		0,
	],
	swiftLogging: [
		'### Logging',
		'swift',
		0,
	],
	swiftOfflineCache: [
		'### Offline cache and the inspector',
		'swift',
		0,
	],
	swiftOpenEnum: [
		'### Open enums',
		'swift',
		0,
	],
	swiftPackage: [
		'## Adding the runtime',
		'swift',
		0,
	],
	swiftPatch: [
		'### PATCH: absent, null or a value',
		'swift',
		0,
	],
	swiftServerState: [
		'### Server state',
		'swift',
		0,
	],
	swiftValidation: [
		'### Validation',
		'swift',
		0,
	],
	swiftWords: [
		'## Words through native-i18n',
		'swift',
		0,
	],
}

/** name → [file under native-molda/, first line of the region, line count]; the region is moved left. */
const EXAMPLE_SAMPLES = {
	kotlinProfileScreen: [
		'examples/customer/android/app/src/main/kotlin/com/acme/customer/example/ProfileScreen.kt',
		'val profile = remember { model.queryClient.query(',
		3,
	],
	swiftProfileScreen: [
		'examples/customer/ios/CustomerApp/ProfileScreen.swift',
		'_profile = State(initialValue: model.queryClient.query(',
		3,
	],
}

function fail(message) {
	process.stderr.write(`\n✖ native-molda samples: ${message}\n\n`)
	process.exit(1)
}

/** The text under `heading`, up to the next heading of any level. */
function section(markdown, heading) {
	const lines = markdown.split('\n')
	const start = lines.indexOf(heading)

	if (start === -1) {
		fail(`README.md has no "${heading}" heading`)
	}

	let end = start + 1
	let fenced = false

	while (end < lines.length) {
		if (lines[end].startsWith('```')) {
			fenced = !fenced
		}

		if (!fenced && lines[end].startsWith('#')) {
			break
		}

		end += 1
	}

	return lines.slice(start + 1, end).join('\n')
}

function readmeSample(markdown, name, [heading, language, position]) {
	const blocks = [
		...section(markdown, heading).matchAll(
			new RegExp(`^\`\`\`${language}\\n([\\s\\S]*?)^\`\`\`$`, 'gm'),
		),
	].map((match) => match[1].trimEnd())

	if (blocks[position] === undefined) {
		fail(
			`"${heading}" has ${blocks.length} ${language} block(s); ${name} wants #${position + 1}`,
		)
	}

	return blocks[position]
}

function exampleSample(name, [file, firstLine, count]) {
	const lines = readFileSync(resolve(MOLDA, file), 'utf8').split('\n')
	const start = lines.findIndex((line) => line.trim().startsWith(firstLine))

	if (start === -1) {
		fail(`${file} has no line starting "${firstLine}" (${name})`)
	}

	const region = lines.slice(start, start + count)
	const indent = Math.min(
		...region
			.filter((line) => line.trim() !== '')
			.map((line) => /^ */.exec(line)[0].length),
	)

	return region.map((line) => line.slice(indent)).join('\n')
}

/** A template literal holding `text` exactly. */
function literal(text) {
	return `\`${text.replaceAll('\\', '\\\\').replaceAll('`', '\\`').replaceAll('${', '\\${')}\``
}

function render() {
	const markdown = readFileSync(resolve(MOLDA, 'README.md'), 'utf8')
	const samples = {}

	for (const [name, place] of Object.entries(README_SAMPLES)) {
		samples[name] = readmeSample(markdown, name, place)
	}

	for (const [name, place] of Object.entries(EXAMPLE_SAMPLES)) {
		samples[name] = exampleSample(name, place)
	}

	const entries = Object.keys(samples)
		.sort()
		.map((name) => `\t${name}: ${literal(samples[name])},`)
		.join('\n')

	return `/**
 * Generated by scripts/molda-samples.mjs from native-molda/README.md and the example
 * app. Do not edit: run \`pnpm molda-samples:write\`.
 */
export const moldaSamples = {
${entries}
}
`
}

const expected = render()

if (process.argv.includes('--check')) {
	const actual = readFileSync(OUTPUT, 'utf8')

	if (actual !== expected) {
		fail(
			'src/data/molda-samples.ts differs from native-molda/README.md — run `pnpm molda-samples:write`',
		)
	}

	process.stdout.write(
		`\n✓ ${Object.keys(README_SAMPLES).length + Object.keys(EXAMPLE_SAMPLES).length} native-molda samples match the README and the example app\n\n`,
	)
} else {
	writeFileSync(OUTPUT, expected)
	process.stdout.write('\n✓ wrote src/data/molda-samples.ts\n\n')
}
