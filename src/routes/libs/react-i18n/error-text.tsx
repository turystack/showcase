import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/react-i18n/error-text')({
	component: Page,
})

/** Read from `react-i18n/src/library-error-messages/library-error-messages.types.ts`. */
const namespaces = [
	{
		description: 'nestjs-access: forbidden, unauthorized',
		name: 'access',
		type: 'access.errors',
	},
	{
		description: 'nestjs-database: cursors, races, duplicate key',
		name: 'database',
		type: 'database.errors',
	},
	{
		description: 'nestjs-i18n: a broken or slow API locale',
		name: 'i18n',
		type: 'i18n.errors',
	},
	{
		description: 'nestjs-oauth: invalid_grant, invalid_request',
		name: 'oauth',
		type: 'oauth.errors',
	},
	{
		description: 'nestjs-postal-address: not_found, unavailable, country',
		name: 'postal_address',
		type: 'postal_address.errors',
	},
	{
		description: 'nestjs-rate-limit: exceeded',
		name: 'rate_limit',
		type: 'rate_limit.errors',
	},
	{
		description: 'nestjs-social-auth: unauthorized',
		name: 'social_auth',
		type: 'social_auth.errors',
	},
	{
		description: 'nestjs-server: invalid_payload',
		name: 'validation',
		type: 'validation.errors',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<p className="font-medium text-lib text-sm">Errors</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					Error text
				</h1>
				<p className="mt-3 max-w-3xl text-lg text-muted-foreground">
					The one place an API error becomes words, in the active locale.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">useErrorText</h2>
				<p className="max-w-3xl text-muted-foreground">
					The code's prefix is the namespace: iam.not_found reads
					iam.errors.not_found. A code with no prefix is the app's.
				</p>
				<CodeBlock
					code={`import { useErrorText } from '@turystack/react-i18n'

const errorText = useErrorText()

errorText(error)            // the entry for error.code, metadata as ICU values
errorText(new TypeError())  // app.errors.unexpected: no code, nothing to translate`}
					filename="example.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A missing entry shows the API's message, never the key.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">reasonOf</h2>
				<p className="max-w-3xl text-muted-foreground">
					Turns an action verdict into a disabledReason: undefined while
					allowed, the code's words when refused.
				</p>
				<CodeBlock
					code={`<Button disabledReason={errorText.reasonOf(member.can.remove)}>
  Remove
</Button>`}
					filename="example.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					A code without an entry reads app.errors.unprocessable_entity.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					libraryErrorMessages
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The words for every code the backend libraries answer with, in the
					same six languages. Spread one into each locale.
				</p>
				<CodeBlock
					code={`import { libraryErrorMessages } from '@turystack/react-i18n'

export default {
  ...libraryErrorMessages['pt-br'],
  app,
  iam,
} as const`}
					filename="src/i18n/pt-br/index.ts"
					language="ts"
				/>
				<PropsTable props={namespaces} />
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					useDataOutcomeConfig
				</h2>
				<p className="max-w-3xl text-muted-foreground">
					The value for react-hooks' DataOutcomeContext: a denial code reads
					denied; a *.not_found code, NOT_FOUND or a 404 reads not_found.
				</p>
				<CodeBlock
					code={`import { useDataOutcomeConfig } from '@turystack/react-i18n'

const config = useDataOutcomeConfig({ denialCodes: ['iam.out_of_scope'] })

<DataOutcomeContext value={config}>{children}</DataOutcomeContext>`}
					filename="src/app.tsx"
					language="tsx"
				/>
				<p className="max-w-3xl text-muted-foreground text-sm">
					access.forbidden and FORBIDDEN are denials already
					(LIBRARY_DENIAL_CODES).
				</p>
			</section>
		</div>
	)
}
