import { createFileRoute } from '@tanstack/react-router'
import { FileSchema } from '@turystack/fields'
import { formatBytes, mebibytes, megabytes } from '@turystack/units'
import { useMemo } from 'react'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/fields/files')({
	component: Page,
})

const SIZE_CASES = [
	{
		limit: 'default — mebibytes(5)',
		maxSize: undefined,
		size: megabytes(5),
		sizeLabel: 'megabytes(5)',
	},
	{
		limit: 'default — mebibytes(5)',
		maxSize: undefined,
		size: mebibytes(5),
		sizeLabel: 'mebibytes(5)',
	},
	{
		limit: 'default — mebibytes(5)',
		maxSize: undefined,
		size: mebibytes(5) + 1,
		sizeLabel: 'mebibytes(5) + 1',
	},
	{
		limit: 'megabytes(5)',
		maxSize: megabytes(5),
		size: mebibytes(5),
		sizeLabel: 'mebibytes(5)',
	},
] as const

/**
 * Validates real `File` objects with the FileSchema the showcase loads (the
 * package's dist), so the table shows what the build on disk answers.
 */
function SizeLimits() {
	const rows = useMemo(
		() =>
			SIZE_CASES.map((entry) => {
				const file = new File(
					[
						new Uint8Array(entry.size),
					],
					'report.pdf',
					{
						type: 'application/pdf',
					},
				)
				const result = FileSchema({
					accept: [
						'application/pdf',
					],
					maxSize: entry.maxSize,
				}).safeParse(file)
				const [first] = result.success ? [] : result.error.issues
				const params = (
					first as
						| {
								params?: Record<string, unknown>
						  }
						| undefined
				)?.params

				return {
					...entry,
					outcome: result.success
						? 'ok'
						: JSON.stringify(params ?? first?.code),
				}
			}),
		[],
	)

	return (
		<div className="space-y-4 rounded-lg border border-border p-4">
			<p className="font-medium text-lib text-xs">Live · FileSchema maxSize</p>
			<div className="overflow-x-auto rounded-lg border border-border">
				<table className="w-full text-sm">
					<thead>
						<tr className="border-border border-b bg-muted/50">
							<th className="px-4 py-3 text-left font-medium text-muted-foreground">
								maxSize
							</th>
							<th className="px-4 py-3 text-left font-medium text-muted-foreground">
								file size
							</th>
							<th className="px-4 py-3 text-left font-medium text-muted-foreground">
								safeParse
							</th>
						</tr>
					</thead>
					<tbody>
						{rows.map((row, index) => (
							<tr
								className={
									index < rows.length - 1 ? 'border-border border-b' : ''
								}
								key={`${row.limit}-${row.sizeLabel}`}
							>
								<td className="px-4 py-3 align-top">
									<code className="text-xs">{row.limit}</code>
								</td>
								<td className="px-4 py-3 align-top text-muted-foreground">
									<code className="text-xs">{row.sizeLabel}</code>
									<span className="mt-1 block text-xs">
										{row.size.toLocaleString('en-US')} B ·{' '}
										{formatBytes(row.size, 'en-US', {
											maximumFractionDigits: 2,
											system: 'binary',
										})}
									</span>
								</td>
								<td className="px-4 py-3 align-top">
									<code className="rounded-lg bg-muted px-1.5 py-0.5 font-medium text-lib text-xs">
										{row.outcome}
									</code>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	)
}

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Files and URLs
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Two fields whose validation is mostly a security question, and where
					each check alone misses the attack.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">FileSchema</h2>
				<p className="text-muted-foreground">
					Beyond "this is a File": a size ceiling, a MIME allowlist, a safe
					name, and the MIME type agreeing with the extension.
				</p>
				<p className="text-muted-foreground">
					Each limit is published as <code>x-max-size</code>,{' '}
					<code>x-accept</code>, <code>x-extensions</code>,{' '}
					<code>x-max-width</code>, so the form states it first.
				</p>
				<CodeBlock
					code={`import { FileSchema, ImageSchema } from '@turystack/fields'
import { mebibytes } from '@turystack/units'

const Attachment = FileSchema({
  accept: ['application/pdf', 'image/*'],
  maxSize: mebibytes(5),   // 5_242_880 — the system is in the name
})

Attachment.safeParse(new File([], 'payload.png', { type: 'application/pdf' }))
// file_extension_mismatch — the oldest upload trick there is

Attachment.safeParse(new File([], '../escape.png', { type: 'image/png' }))
// invalid_file_name

ImageSchema().safeParse(svgFile)  // file_type_not_allowed — svg executes script inline

// Pixel bounds read the header: validate with safeParseAsync
const Photo = ImageSchema({ maxSize: mebibytes(2), maxWidth: 1920, maxHeight: 1080 })
await Photo.safeParseAsync(hugePhoto)  // image_dimensions_not_allowed`}
					filename="file.ts"
					language="ts"
				/>
				<h3 className="font-display font-semibold text-lg">
					maxSize names its system
				</h3>
				<p className="text-muted-foreground">
					Write the limit with the <code>@turystack/units</code> helper that
					says which system it is — <code>megabytes(10)</code> is 10 000 000,{' '}
					<code>mebibytes(10)</code> is 10 485 760 — never{' '}
					<code>10 * 1024 * 1024</code>. The default is{' '}
					<code>mebibytes(5)</code>. Over the limit fails{' '}
					<code>file_too_large</code> with <code>max_size</code> in bytes;
					format it for the message with <code>formatBytes</code> in the same
					system.
				</p>
				<SizeLimits />
				<PropsTable
					props={[
						{
							description: "Accepted MIME types; 'image/*' allowed.",
							name: 'accept',
							type: 'readonly string[]',
						},
						{
							default: 'mebibytes(5)',
							description: 'Largest size in bytes. Published as x-max-size.',
							name: 'maxSize',
							type: 'number',
						},
						{
							default: '1',
							description: 'Smallest size in bytes, so an empty file fails.',
							name: 'minSize',
							type: 'number',
						},
						{
							default: 'true',
							description:
								'Refuse a name whose extension contradicts its MIME.',
							name: 'strictExtension',
							type: 'boolean',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">UrlSchema</h2>
				<p className="text-muted-foreground">
					<code>z.url()</code> accepts <code>javascript:alert(1)</code> and{' '}
					<code>http://169.254.169.254/</code>: script on render, cloud metadata
					on fetch.
				</p>
				<CodeBlock
					code={`import { UrlSchema } from '@turystack/fields'

const Webhook = UrlSchema({ blockPrivateHosts: true, requireHttps: true })

Webhook.safeParse('javascript:alert(1)')     // url_protocol_not_allowed
Webhook.safeParse('http://127.0.0.1')        // url_host_not_allowed
Webhook.safeParse('http://service.internal') // url_host_not_allowed

UrlSchema().parse(' HTTPS://Example.com/A ') // 'https://example.com/A'`}
					filename="url.ts"
					language="ts"
				/>
				<PropsTable
					props={[
						{
							default: "['https:', 'http:']",
							description: 'Accepted protocols.',
							name: 'protocols',
							type: 'readonly string[]',
						},
						{
							default: 'false',
							description: 'Accepts only https:.',
							name: 'requireHttps',
							type: 'boolean',
						},
						{
							default: 'false',
							description:
								'Blocks loopback, private, link-local and .internal/.local.',
							name: 'blockPrivateHosts',
							type: 'boolean',
						},
						{
							default: '2048',
							description: 'Maximum length.',
							name: 'max',
							type: 'number',
						},
					]}
				/>
			</div>
		</div>
	)
}
