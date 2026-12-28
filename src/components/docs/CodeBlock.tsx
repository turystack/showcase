import { Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

import { highlight } from '@/lib/highlight'
import { cn } from '@/lib/utils'

type Tab = {
	label: string
	code: string
	/** Overrides the block's language for this tab. */
	language?: string
}

type CodeBlockProps = {
	code?: string
	language?: string
	filename?: string
	tabs?: Tab[]
}

export function CodeBlock({
	code,
	language = 'tsx',
	filename,
	tabs,
}: CodeBlockProps) {
	const [copied, setCopied] = useState(false)
	const [activeTab, setActiveTab] = useState(0)
	const [highlightedHtml, setHighlightedHtml] = useState<string | null>(null)

	const activeCode = tabs ? tabs[activeTab].code : (code ?? '')
	const activeLanguage = tabs?.[activeTab].language ?? language

	useEffect(() => {
		setHighlightedHtml(null)
		highlight(activeCode, activeLanguage).then(setHighlightedHtml)
	}, [
		activeCode,
		activeLanguage,
	])

	const handleCopy = async () => {
		await navigator.clipboard.writeText(activeCode)
		setCopied(true)
		setTimeout(() => setCopied(false), 2000)
	}

	return (
		<div className="overflow-hidden rounded-lg border border-border bg-zinc-950">
			{tabs ? (
				<div className="flex items-center border-border border-b">
					{tabs.map((tab, index) => (
						<button
							className={cn(
								'px-4 py-2 text-xs transition-colors',
								index === activeTab
									? 'border-lib border-b-2 text-lib'
									: 'text-zinc-400 hover:text-zinc-200',
							)}
							key={tab.label}
							onClick={() => setActiveTab(index)}
							type="button"
						>
							{tab.label}
						</button>
					))}
				</div>
			) : (
				filename && (
					<div className="flex items-center justify-between border-border border-b px-4 py-2">
						<span className="text-muted-foreground text-xs">{filename}</span>
						<span className="rounded-lg bg-zinc-800 px-1.5 py-0.5 text-xs text-zinc-400">
							{language}
						</span>
					</div>
				)
			)}
			<div className="relative">
				<button
					aria-label="Copy code"
					className="absolute top-3 right-3 rounded-md border border-border bg-zinc-800 p-1.5 text-zinc-400 transition-colors hover:bg-zinc-700 hover:text-white"
					onClick={handleCopy}
					type="button"
				>
					{copied ? <Check size={14} /> : <Copy size={14} />}
				</button>
				{/*
				 * pr-14 keeps a long line's end clear of the copy button, even
				 * scrolled to the end. The padding counts only after an in-flow
				 * box, hence w-max on the highlighted wrapper.
				 */}
				<pre className="overflow-x-auto p-4 pr-14 text-sm leading-relaxed">
					{highlightedHtml ? (
						<div
							className="w-max min-w-full [&>pre]:bg-transparent! [&>pre]:p-0!"
							dangerouslySetInnerHTML={{
								__html: highlightedHtml,
							}}
						/>
					) : (
						<code className="text-zinc-100">{activeCode}</code>
					)}
				</pre>
			</div>
		</div>
	)
}
