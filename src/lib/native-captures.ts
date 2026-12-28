/**
 * Where the native screens come from.
 *
 * A SwiftUI or Compose screen cannot render in this site, so every preview is
 * a file someone captured on a simulator and an emulator. Files sit under
 * `src/assets/native-ui/`, named by convention, and the glob below finds the
 * ones that exist at build time. A missing file is a frame that names the path
 * it is waiting for. A stand-in drawing would read as the real thing.
 *
 *     audiences/<audience>/demo.<platform>.gif
 *     audiences/<audience>/<layout>/<variant>.<platform>.png
 *     components/<component>/demo.<platform>.gif
 *     components/<component>/<variant>.<platform>.png
 */

export type NativePlatform = 'ios' | 'android'

const ROOT = '/src/assets/native-ui/'

const files = import.meta.glob<string>(
	'/src/assets/native-ui/**/*.{png,jpg,webp,gif,mp4}',
	{
		eager: true,
		import: 'default',
		query: '?url',
	},
)

const EXTENSIONS = {
	demo: [
		'gif',
		'mp4',
		'webp',
	],
	print: [
		'png',
		'webp',
		'jpg',
	],
} as const

export type Capture = {
	/** The path a file is expected at, relative to `src/assets/native-ui/`. */
	expected: string
	/** The URL to load, when the file exists. */
	url?: string
	kind: 'image' | 'video'
}

function resolve(base: string, kind: keyof typeof EXTENSIONS): Capture {
	for (const extension of EXTENSIONS[kind]) {
		const url = files[`${ROOT}${base}.${extension}`]

		if (url) {
			return {
				expected: `${base}.${extension}`,
				kind: extension === 'mp4' ? 'video' : 'image',
				url,
			}
		}
	}

	return {
		expected: `${base}.${EXTENSIONS[kind][0]}`,
		kind: 'image',
	}
}

/** The main animation of an audience or a component, on one platform. */
export function demoCapture(
	scope: 'audiences' | 'components',
	slug: string,
	platform: NativePlatform,
): Capture {
	return resolve(`${scope}/${slug}/demo.${platform}`, 'demo')
}

/** One still of one variant, on one platform. */
export function printCapture(path: string, platform: NativePlatform): Capture {
	return resolve(`${path}.${platform}`, 'print')
}

/** How many capture files exist, for the overview counts. */
export function captureCount(prefix: string): number {
	return Object.keys(files).filter((path) =>
		path.startsWith(`${ROOT}${prefix}`),
	).length
}

export type { CaptureVariant } from '@turystack/native-ui/contract'
