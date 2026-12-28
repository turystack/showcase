import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-logger/redact')({
	component: Page,
})

const rules = [
	{
		description: 'Masks that key at any depth, inside arrays too',
		name: "'licenseKey'",
		type: 'bare key',
	},
	{
		description: 'From the root; * is one key, array indexes skipped',
		name: "'*.webhookKey'",
		type: 'path',
	},
	{
		description: 'Each segment must match, in order',
		name: "'billing.stripe.webhookKey'",
		type: 'path',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Redact
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					LoggerService masks every line once, before the console and every
					adapter. All transports get the same copy.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Always on</h2>
				<CodeBlock
					code={`password · passwd · passphrase · secret · token · apikey
cookie · authorization · credential · privatekey · sessionid
codeverifier · signingkey · encryptionkey · hmackey · clientassertion
signature · connectionstring · databaseurl · cardnumber`}
					filename="DEFAULT_REDACT_FRAGMENTS"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					Matched by word: camelCase humps, <code>_</code>, <code>-</code>,{' '}
					<code>.</code> and spaces split a key. <code>sessionId</code> is
					masked, <code>sessionIdleTimeout</code> is not.
				</p>
				<p className="text-muted-foreground text-sm">
					A key without boundaries is one word, matched by substring:{' '}
					<code>accesstoken</code> is masked, <code>tokenizer</code> too.
				</p>
				<p className="text-muted-foreground text-sm">
					Kept when only a describing word follows: <code>tokenCount</code>,{' '}
					<code>apiKeyId</code>, <code>authorizationStatus</code>,{' '}
					<code>tokenEndpoint</code>, <code>signatureAlgorithm</code>.
				</p>
				<CodeBlock
					code={`count · id · ids · type · name · arn · expiresAt · expiresIn
status · url · uri · endpoint · policy · consent · algorithm`}
					filename="REDACT_KEPT_SUFFIXES"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					Any other tail is masked: <code>tokenHash</code>,{' '}
					<code>authorizationCode</code> (an OAuth code buys tokens).
				</p>
				<p className="text-muted-foreground text-sm">
					LLM counters stay readable: <code>promptTokens</code>,{' '}
					<code>max_tokens</code>. <code>refreshTokens</code> and a bare{' '}
					<code>tokens</code> are masked.
				</p>
				<CodeBlock
					code={`jwt · cvv · cvc · pass · pin · bearer · pwd · otp
otpCode · mfaCode · pinCode · pinNumber · passcode · dsn · salt · pan`}
					filename="DEFAULT_REDACT_KEYS"
					language="text"
				/>
				<p className="text-muted-foreground text-sm">
					Too short for a fragment, these match whole: <code>passengerId</code>,{' '}
					<code>pinned</code> and <code>company</code> stay readable.
				</p>
				<p className="text-muted-foreground text-sm">
					The defaults cover secrets only: <code>email</code>,{' '}
					<code>phone</code> and other plain fields are logged as given. Any
					other key your app wants masked goes in <code>redact</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Adding keys</h2>
				<CodeBlock
					code={`LoggerModule.register({
  adapter: 'cloudwatch',
  cloudwatch: { mode: 'stdout' },
  redact: ['licenseKey', '*.webhookKey'], // added to the defaults
})`}
					filename="app.module.ts"
					language="ts"
				/>
				<PropsTable props={rules} />
				<p className="text-muted-foreground text-sm">
					Your keys match whole, not as fragments. Case, <code>-</code>,{' '}
					<code>_</code>, <code>.</code> and spaces are ignored:{' '}
					<code>sentry_dsn</code> also masks <code>sentryDsn</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">What comes out</h2>
				<CodeBlock
					code={`this.logger.info('charge', {
  payment: { card_number: '4111…', brand: 'visa' },
  headers: { Authorization: 'Bearer …' },
})

// { payment: { card_number: '[REDACTED]', brand: 'visa' },
//   headers: { Authorization: '[REDACTED]' } }`}
					filename="payments.service.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The value is replaced whole. A cycle becomes <code>'[Circular]'</code>
					. Your object is never mutated.
				</p>
				<p className="text-muted-foreground text-sm">
					Maps are masked by key and Sets walked. <code>toJSON</code> runs
					first; its result is masked. Past 50 levels: <code>'[Depth]'</code>.
				</p>
			</div>
		</div>
	)
}
