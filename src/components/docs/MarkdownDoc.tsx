import type { ComponentProps, ReactNode } from 'react'
import { Children, isValidElement, useEffect, useId, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

import { canHighlight, highlight } from '@/lib/highlight'

type MarkdownDocProps = {
	/**
	 * Where the skill's `examples/` folder is published under `public/`. Skill
	 * files reference their screenshots relative to themselves
	 * (`examples/web/x.webp`), which only resolves once it is rebased here.
	 */
	assetBase?: string
	content: string
}

type MarkdownComponents = NonNullable<
	ComponentProps<typeof ReactMarkdown>['components']
>

function skillImage(assetBase: string): MarkdownComponents['img'] {
	return ({ alt, src }) => {
		const relative = typeof src === 'string' && !/^(https?:)?\//.test(src)
		const resolved = relative
			? `${assetBase}/${src.replace(/^examples\//, '')}`
			: src

		return (
			<a
				className="my-4 block"
				href={typeof resolved === 'string' ? resolved : undefined}
				rel="noreferrer"
				target="_blank"
			>
				<img
					alt={alt ?? ''}
					className="h-auto max-w-full rounded-lg border border-border"
					loading="lazy"
					src={typeof resolved === 'string' ? resolved : undefined}
				/>
				{alt && (
					<span className="mt-1.5 block font-mono text-muted-foreground text-xs">
						{alt}
					</span>
				)}
			</a>
		)
	}
}

function HighlightedBlock({
	code,
	language,
}: {
	code: string
	language: string
}) {
	const [html, setHtml] = useState<string | null>(null)
	const plain = !canHighlight(language)

	useEffect(() => {
		if (plain) {
			return
		}

		let active = true
		highlight(code, language).then((result) => {
			if (active) {
				setHtml(result)
			}
		})
		return () => {
			active = false
		}
	}, [
		code,
		language,
		plain,
	])

	if (plain || !html) {
		return (
			<pre className="my-4 overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-[13px] leading-relaxed">
				{code}
			</pre>
		)
	}

	return (
		<div
			className="my-4 overflow-x-auto rounded-lg border border-border bg-zinc-950 p-4 text-[13px] leading-relaxed [&>pre]:m-0 [&>pre]:bg-transparent! [&>pre]:p-0 [&_code]:font-mono"
			// safe: the html is generated locally by shiki from this repo's own .md
			dangerouslySetInnerHTML={{
				__html: html,
			}}
		/>
	)
}

function readColorScheme() {
	return document.documentElement.dataset.colorScheme === 'dark'
		? 'dark'
		: 'light'
}

/** The resolved scheme the ColorSchemeProvider writes on <html>. */
function useResolvedColorScheme() {
	const [scheme, setScheme] = useState(readColorScheme)

	useEffect(() => {
		const observer = new MutationObserver(() => setScheme(readColorScheme()))
		observer.observe(document.documentElement, {
			attributeFilter: [
				'data-color-scheme',
			],
		})

		return () => observer.disconnect()
	}, [])

	return scheme
}

function MermaidDiagram({ code }: { code: string }) {
	const [svg, setSvg] = useState('')
	const id = useId().replace(/[^a-zA-Z0-9]/g, '')
	const scheme = useResolvedColorScheme()

	useEffect(() => {
		let active = true

		const render = async () => {
			try {
				const { default: mermaid } = await import('mermaid')
				mermaid.initialize({
					flowchart: {
						curve: 'basis',
						htmlLabels: true,
						padding: 12,
					},
					fontFamily: 'inherit',
					securityLevel: 'loose',
					startOnLoad: false,
					// On a failed render mermaid otherwise appends its own "Syntax
					// error in text" SVG to <body>, outside this component, where it
					// stays until the page reloads. The fallback below is the error
					// display: the diagram's source, in place.
					suppressErrorRendering: true,
					theme: scheme === 'dark' ? 'dark' : 'neutral',
				})
				const rendered = await mermaid.render(`mmd${id}`, code)
				if (active) {
					setSvg(rendered.svg)
				}
			} catch {
				// Older mermaid builds ignore the option above; remove what a failed
				// render may still have left behind.
				document.getElementById(`dmmd${id}`)?.remove()

				if (active) {
					setSvg('')
				}
			}
		}

		void render()

		return () => {
			active = false
		}
	}, [
		code,
		id,
		scheme,
	])

	if (!svg) {
		return (
			<pre className="my-4 overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-[13px] leading-relaxed">
				{code}
			</pre>
		)
	}

	return (
		<div
			className="my-4 flex justify-center overflow-x-auto rounded-lg border border-border bg-card p-6 [&_svg]:h-auto [&_svg]:max-w-full"
			// safe: the svg is generated locally by mermaid from this repo's own .md
			dangerouslySetInnerHTML={{
				__html: svg,
			}}
		/>
	)
}

function extractCodeBlock(children: ReactNode): {
	code: string
	language: string
} | null {
	try {
		const child = Children.only(children)
		const element = isValidElement<{
			children?: ReactNode
			className?: string
		}>(child)
		if (element) {
			const language =
				child.props.className?.match(/language-([\w-]+)/)?.[1] ?? ''
			return {
				code: String(child.props.children ?? '').replace(/\n$/, ''),
				language,
			}
		}
	} catch {
		return null
	}
	return null
}

const components: ComponentProps<typeof ReactMarkdown>['components'] = {
	a: ({ children, href }) => (
		<a
			className="text-lib underline underline-offset-2"
			href={href}
		>
			{children}
		</a>
	),
	blockquote: ({ children }) => (
		<blockquote className="my-4 border-lib/40 border-l-2 pl-4 text-muted-foreground [&>p]:my-2">
			{children}
		</blockquote>
	),
	code: ({ children, className }) => {
		const fenced = className?.includes('language-')
		if (fenced) {
			return <code className={className}>{children}</code>
		}
		return (
			<code className="rounded-lg bg-secondary px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
				{children}
			</code>
		)
	},
	em: ({ children }) => <em>{children}</em>,
	h1: ({ children }) => (
		<h1 className="mb-4 font-bold font-display text-3xl tracking-tight">
			{children}
		</h1>
	),
	h2: ({ children }) => (
		<h2 className="mt-10 mb-4 border-border border-b pb-2 font-display font-semibold text-xl">
			{children}
		</h2>
	),
	h3: ({ children }) => (
		<h3 className="mt-8 mb-3 font-display font-semibold text-lg">{children}</h3>
	),
	hr: () => <hr className="my-8 border-border" />,
	li: ({ children }) => <li className="leading-relaxed">{children}</li>,
	ol: ({ children }) => (
		<ol className="my-3 list-decimal space-y-1.5 pl-6 text-muted-foreground">
			{children}
		</ol>
	),
	p: ({ children, node }) => {
		// Two or more screenshots on one line are variants of the same state
		// (iOS and Android), so they sit side by side instead of stacking.
		const images = node?.children.filter(
			(child) => child.type === 'element' && child.tagName === 'img',
		)
		const onlyImages = node?.children.every(
			(child) =>
				(child.type === 'element' && child.tagName === 'img') ||
				(child.type === 'text' && child.value.trim() === ''),
		)

		if (onlyImages && images && images.length > 1) {
			return (
				<div className="my-4 flex flex-wrap items-start gap-6 [&>a]:my-0">
					{children}
				</div>
			)
		}

		return (
			<p className="my-3 text-muted-foreground leading-relaxed">{children}</p>
		)
	},
	pre: ({ children }) => {
		const block = extractCodeBlock(children)

		if (block?.language === 'mermaid') {
			return <MermaidDiagram code={block.code} />
		}

		if (block) {
			return (
				<HighlightedBlock
					code={block.code}
					language={block.language}
				/>
			)
		}

		return (
			<pre className="my-4 overflow-x-auto rounded-lg border border-border bg-card p-4 font-mono text-[13px] leading-relaxed [&_code]:bg-transparent [&_code]:p-0">
				{children}
			</pre>
		)
	},
	strong: ({ children }) => (
		<strong className="font-semibold text-foreground">{children}</strong>
	),
	table: ({ children }) => (
		<div className="my-4 overflow-x-auto rounded-lg border border-border">
			<table className="w-full text-sm">{children}</table>
		</div>
	),
	tbody: ({ children }) => <tbody>{children}</tbody>,
	td: ({ children }) => (
		<td className="border-border border-t px-3 py-2 align-top text-muted-foreground">
			{children}
		</td>
	),
	th: ({ children }) => (
		<th className="bg-secondary px-3 py-2 text-left font-semibold text-foreground">
			{children}
		</th>
	),
	ul: ({ children }) => (
		<ul className="my-3 list-disc space-y-1.5 pl-6 text-muted-foreground">
			{children}
		</ul>
	),
}

/** Renders a skill .md file with the docs visual language. */
export function MarkdownDoc({ assetBase, content }: MarkdownDocProps) {
	return (
		<div className="max-w-none">
			<ReactMarkdown
				components={
					assetBase
						? {
								...components,
								img: skillImage(assetBase),
							}
						: components
				}
				remarkPlugins={[
					remarkGfm,
				]}
			>
				{content}
			</ReactMarkdown>
		</div>
	)
}
