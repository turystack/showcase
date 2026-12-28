import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/fields/identity')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Identity
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Name, email and password — the three fields every sign-up form has and
					the three that a shape check is least able to validate.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">PersonNameSchema</h2>
				<p className="text-muted-foreground">
					Accepts accents, apostrophes and hyphens; rejects what{' '}
					<code>z.string().min(2)</code> lets through. Can require a full name
					and title-case.
				</p>
				<CodeBlock
					code={`import { PersonNameSchema } from '@turystack/fields'

PersonNameSchema().parse('  Ana   Maria ')                    // 'Ana Maria'
PersonNameSchema().safeParse('Ana 123')                       // invalid_person_name
PersonNameSchema({ requireFullName: true }).safeParse('Ana')  // full_name_required
PersonNameSchema({ capitalize: true }).parse('ANA DE SOUZA')  // 'Ana de Souza'`}
					filename="name.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">EmailSchema</h2>
				<p className="text-muted-foreground">
					<code>z.email()</code> checks the shape. This adds RFC length caps,
					dot rules, case folding, and optional sub-address and throwaway
					blocks.
				</p>
				<CodeBlock
					code={`import { EmailSchema } from '@turystack/fields'

EmailSchema().parse('  Ana@Example.COM ')                    // 'ana@example.com'
EmailSchema().safeParse('ana..maria@example.com')            // invalid_email
EmailSchema({ blockAlias: true }).safeParse('a+x@e.com')     // email_alias_not_allowed
EmailSchema({ blockDisposable: true }).safeParse('a@mailinator.com')
// disposable_email`}
					filename="email.ts"
					language="ts"
				/>
				<PropsTable
					props={[
						{
							default: 'true',
							description: 'Lowercases the whole address.',
							name: 'lowercase',
							type: 'boolean',
						},
						{
							default: 'false',
							description: 'Rejects sub-addressing such as ana+promo@x.com.',
							name: 'blockAlias',
							type: 'boolean',
						},
						{
							default: 'false',
							description: 'Rejects known throwaway providers.',
							name: 'blockDisposable',
							type: 'boolean',
						},
						{
							description: 'Extra domains rejected as disposable_email.',
							name: 'blockedDomains',
							type: 'readonly string[]',
						},
						{
							description: 'Domain allowlist, e.g. a corporate sign-up.',
							name: 'allowedDomains',
							type: 'readonly string[]',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">PasswordSchema</h2>
				<p className="text-muted-foreground">
					Length alone accepts <code>Senha@123</code>. This measures entropy,
					rejects walks, runs and the user's own data, and caps at bcrypt's 72
					bytes.
				</p>
				<p className="text-muted-foreground">
					Whitespace at the edges is rejected rather than trimmed: trimming
					changes the secret, and the user cannot see what was removed.
				</p>
				<CodeBlock
					code={`import { PasswordSchema } from '@turystack/fields'

const Password = PasswordSchema({
  context: [input.email, input.name],  // rejects a password built from these
  strength: (value) => zxcvbn(value).score,
})

Password.safeParse(' abc ')          // password_has_whitespace
Password.safeParse('abcdefghijkl')   // password_sequential
Password.safeParse('a1B!'.repeat(20))  // password_too_long (72-byte bcrypt limit)`}
					filename="password.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Normalization must match between sign-up and sign-in, so keep this
					schema as the single definition of both.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">OtpCodeSchema</h2>
				<p className="text-muted-foreground">
					A code sent by email or SMS. Trims what a paste brings along and
					accepts digits only, so a typo fails here, not as a wrong code.
				</p>
				<PropsTable
					props={[
						{
							default: '6',
							description: 'Number of digits.',
							name: 'length',
							type: 'number',
						},
					]}
				/>
				<CodeBlock
					code={`import { OtpCodeSchema } from '@turystack/fields'

const OtpCode = OtpCodeSchema()

OtpCode.parse(' 123456 ')    // '123456'
OtpCode.safeParse('12a456')  // invalid_value
OtpCode.safeParse('12345')   // too_short`}
					filename="otp-code.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					It publishes pattern <code>^\d{'{6}'}$</code> with minLength and
					maxLength in the JSON Schema.
				</p>
			</div>
		</div>
	)
}
