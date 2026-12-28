import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-http/absolute-urls')({
	component: Page,
})

const absoluteUrlOptions = [
	{
		default: "['https']",
		description: 'Schemes accepted.',
		name: 'protocols',
		required: false,
		type: "readonly ('http' | 'https')[]",
	},
	{
		default: 'true',
		description: 'Refuses hosts that are or resolve to private IPs.',
		name: 'blockPrivateHosts',
		required: false,
		type: 'boolean',
	},
	{
		description: "Exact hosts or '*.example.com'; absent, any host.",
		name: 'allowHosts',
		required: false,
		type: 'readonly string[]',
	},
	{
		default: 'dns.lookup',
		description: 'Resolver for the private-host check; tests stub it.',
		name: 'lookup',
		required: false,
		type: 'HttpHostLookup',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Absolute URLs
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					A presigned URL or a carrier's link, opt-in per client and checked
					before anything is sent.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Opt in</h2>
				<p className="text-muted-foreground">
					With absoluteUrls every verb and stream take one. On any other client
					it fails as http.invalid_request, cause absolute_url.
				</p>
				<CodeBlock
					code={`HttpModule.forFeature('signed_urls', {
  absoluteUrls: { protocols: ['https'] }, // private hosts blocked by default
  retry: { methods: ['GET', 'PUT'] },
})

// a provider whose host is known
HttpModule.forFeature('s3', { absoluteUrls: { allowHosts: ['*.s3.amazonaws.com'] } })

// a local MinIO in development
HttpModule.forFeature('minio', { absoluteUrls: { protocols: ['http'], blockPrivateHosts: false } })`}
					filename="src/adapters/file-transfer/file-transfer.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A client needs a baseUrl, absoluteUrls, or both.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					HttpAbsoluteUrlOptions
				</h2>
				<PropsTable props={absoluteUrlOptions} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Refused with http.url_not_allowed
				</h2>
				<p className="text-muted-foreground">
					A 422 before anything is sent, never retried. The error never keeps
					the URL: its query can carry a signature.
				</p>
				<CodeBlock
					code={`cause          the URL
protocol       uses a scheme off protocols
credentials    carries user:password@
host           names a host off allowHosts (a wildcard skips the apex)
private_host   names or resolves to a loopback, private, link-local
               (169.254.169.254), CGNAT, multicast or reserved address`}
					filename="causes"
					language="bash"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The SSRF guard</h2>
				<p className="text-muted-foreground">
					A name is resolved before each attempt and each redirect hop. One
					private address among the answers refuses it.
				</p>
				<p className="text-muted-foreground text-sm">
					A name that does not resolve fails as http.unreachable, cause
					ENOTFOUND, retried like any network error.
				</p>
				<p className="text-muted-foreground text-sm">
					DNS rebinding gets past it. To close that gap, use a dispatcher whose
					connect.lookup refuses private answers, or an egress rule.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Redirects</h2>
				<p className="text-muted-foreground">
					The client follows up to five hops itself, each checked like the
					first. Only GET and HEAD follow.
				</p>
				<p className="text-muted-foreground text-sm">
					A hop to another origin keeps only accept, accept-encoding, range,
					user-agent and the if-* headers.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The URL is not rebuilt
				</h2>
				<p className="text-muted-foreground">
					fetch gets the URL as passed, minus its #fragment. A query added by
					the call must be signed too, or S3 answers 403.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					One circuit per origin
				</h2>
				<p className="text-muted-foreground">
					Dead links on one host never cut the client off from a healthy bucket.
					A baseUrl path keeps the client's circuit.
				</p>
				<CodeBlock
					code={`signedUrls.circuitState('https://bucket.s3.amazonaws.com') // 'closed' | 'open' | 'half-open'
signedUrls.circuitState() // the client's own circuit, for baseUrl paths`}
					filename="circuit"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A client keeps up to 256 origin circuits; past that the oldest closed
					one is dropped.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					PUT of a binary part
				</h2>
				<p className="text-muted-foreground">
					A Uint8Array goes as is. PUT retries by default: an S3 part is
					idempotent by number. Raise a missing ETag yourself.
				</p>
				<CodeBlock
					code={`const response = await this.httpClient.put(partUrl, { body: chunk }) // chunk: Uint8Array of ~8 MB
const etag = response.headers.get('etag')`}
					filename="upload.adapter.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In the log</h2>
				<p className="text-muted-foreground">
					The line carries host and no path: a link's path can hold a token. A
					call's route or a logPath function puts one back.
				</p>
			</div>
		</div>
	)
}
