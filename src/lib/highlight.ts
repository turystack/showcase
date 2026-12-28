import { createHighlighter } from 'shiki'

const highlighterPromise = createHighlighter({
	langs: [
		'tsx',
		'typescript',
		'javascript',
		'jsx',
		'bash',
		'json',
		'swift',
		'kotlin',
	],
	themes: [
		'github-dark',
	],
})

const validLangs = [
	'tsx',
	'typescript',
	'javascript',
	'jsx',
	'bash',
	'json',
	'swift',
	'kotlin',
]

/** Whether `lang` gets real highlighting; anything else (`text`, `sql`) is plain. */
export function canHighlight(lang: string): boolean {
	return validLangs.includes(lang)
}

export async function highlight(code: string, lang: string): Promise<string> {
	const highlighter = await highlighterPromise
	const known = validLangs.includes(lang)
	const language = known ? lang : 'tsx'
	return highlighter.codeToHtml(code, {
		lang: language,
		theme: 'github-dark',
	})
}
