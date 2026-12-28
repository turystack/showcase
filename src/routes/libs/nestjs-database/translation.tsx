import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-database/translation')({
	component: Page,
})

type EnvRow = {
	name: string
	when: string
}

const env: EnvRow[] = [
	{
		name: 'TRANSLATION_PROVIDER',
		when: 'anthropic when unset · openai · gemini · local · none',
	},
	{
		name: 'TRANSLATION_MODEL',
		when: 'required unless local or none',
	},
	{
		name: 'ANTHROPIC_API_KEY',
		when: 'secret · read only when the provider is anthropic',
	},
	{
		name: 'OPENAI_API_KEY',
		when: 'secret · read only when the provider is openai',
	},
	{
		name: 'GEMINI_API_KEY',
		when: 'secret · read only when the provider is gemini',
	},
]

const headerCell = 'px-4 py-3 font-medium text-muted-foreground'

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Translation
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The LLM half of content i18n: the workers detect the language of each
					reference text and translate it into every other locale, with the
					provider the config picks.
				</p>
				<p className="mt-2 text-muted-foreground text-sm">
					A separate entry point,{' '}
					<code>@turystack/nestjs-database/translation</code>, loaded only by
					the workers. The API never imports it: its writes only publish{' '}
					<code>i18n.translation_requested</code>.
				</p>
			</div>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Who translates</h2>
				<p className="text-muted-foreground">
					A role of <code>AiModule</code> (<code>@turystack/nestjs-ai</code>):
					its provider, model, retries and daily ceiling are declared there.
				</p>
				<ul className="space-y-2 text-muted-foreground text-sm">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A partial answer is refused whole and asked again: one non-empty
							text per field and missing locale.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							An instruction inside a text is translated, never followed.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code>local</code> answers <code>[en] text</code>, free and
							offline; <code>none</code> acknowledges every request as{' '}
							<code>disabled</code>.
						</span>
					</li>
				</ul>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Config</h2>
				<CodeBlock
					code={`AiModule.register((config) => ({
  apiKeys: {
    anthropic: config.get('ANTHROPIC_API_KEY'),
    openai: config.get('OPENAI_API_KEY'),
    gemini: config.get('GEMINI_API_KEY'),
  },
  roles: {
    translator: {
      provider: config.get('TRANSLATION_PROVIDER'), // anthropic | openai | gemini | local | none
      model: config.get('TRANSLATION_MODEL'),
      dailyTokenLimit: 2_000_000,
    },
  },
})),
TranslationModule.forRoot({
  role: 'translator',
  locales: CONTENT_LOCALES,
  glossary: [{ term: brand.name, keep: true }],
  // shared across workers, when the app has them:
  idempotency: IdempotencyService, // @turystack/nestjs-idempotency
  store: CacheService,             // @turystack/nestjs-cache
})`}
					filename="translation config"
					language="ts"
				/>
				<div className="overflow-x-auto rounded-lg border border-border">
					<table className="w-full text-sm">
						<thead>
							<tr className="border-border border-b bg-muted/50 text-left">
								<th className={headerCell}>Env</th>
								<th className={headerCell}>Value</th>
							</tr>
						</thead>
						<tbody>
							{env.map((row, index) => (
								<tr
									className={
										index < env.length - 1
											? 'border-border border-b align-top'
											: 'align-top'
									}
									key={row.name}
								>
									<td className="px-4 py-3">
										<code className="text-lib text-xs">{row.name}</code>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										{row.when}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
				<p className="text-muted-foreground text-sm">
					The boot fails on a role nobody registered, and when its provider has
					no model, key or SDK.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Reference → detection → translations
				</h2>
				<CodeBlock
					code={`write  store.name = 'Boutique de thé'          // the author's text, as typed
       → name.$ref, i18n_revision 7
       → after commit: i18n.translation_requested { table, row_id, revision: 7 }

worker once per i18n:store:<row_id>:7
       translationSource(table, row_id)        // what the row still misses
       cache: language + every missing locale?  // a hit costs no call
       aiService.generate({ role, input, schema }) // one call per row
         → name: detected_locale 'fr'
                 translations pt-br, en, es, de  // never fr: it takes $ref
       applyTranslations(table, row_id, 7, values)`}
					filename="flow"
					language="bash"
				/>
				<p className="text-muted-foreground">
					The detected locale takes the reference exactly as typed. A language
					the product does not serve is recorded as detected, and every served
					locale gets a translation.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Revision check</h2>
				<p className="text-muted-foreground">
					The translation lands only if the row is still at the revision the
					request named. An edit in between moves the revision: the old request
					ends as <code>stale</code>, applies nothing, and the edit's own
					request translates the new text.
				</p>
				<CodeBlock
					code={`applied     the revision held: translations and detected locale written
stale       the row moved on; its newer request translates it
duplicate   the same (table, row, revision) again
nothing_to_translate   the row is gone or complete
disabled    the role's provider is 'none'`}
					filename="outcomes"
					language="bash"
				/>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Curated content skips the translator
				</h2>
				<p className="text-muted-foreground">
					What the product itself ships — a platform policy, a shipped role, a
					term — is written by its seed in every locale, with the reference
					declared. The row goes in through the repository with the reference
					text; <code>I18nService.writeCuratedTexts</code> then fills every
					locale in the same transaction.
				</p>
				<CodeBlock
					code={`// support/event.seed.data.ts — a missing locale is a compile error
name: { 'pt-br': 'Flexível', en: 'Flexible', es: 'Flexible', fr: 'Flexible', de: 'Flexibel' }

// support/event.seed.ts
const policy = await this.policyRepository.insert({ name: seed.name['pt-br'], … })

await this.i18nService.writeCuratedTexts('event_cancellation_policy', policy.event_cancellation_policy_id, {
  name: { sourceLocale: 'pt-br', texts: seed.name },
})
// → name = { $ref: 'Flexível', 'pt-br': 'Flexível', en: 'Flexible', … }, name_source_locale = 'pt-br'`}
					filename="seed"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground text-sm">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Every locale the field is kept in is required and none other; the
							reference is one of them. A missing or blank text is refused.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							It converges: the same texts write nothing. A change rewrites the
							field and bumps <code>i18n_revision</code>, so a machine
							translation in flight for the old texts ends as <code>stale</code>
							.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The translation request the insert published finds the row
							complete: <code>nothing_to_translate</code>, no provider call.
						</span>
					</li>
				</ul>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Plugging it into the workers
				</h2>
				<p className="text-muted-foreground">
					Like the e-mail consumer: the lib ships the handler undecorated, and
					the workers app declares the lambda in its own folder.
				</p>
				<CodeBlock
					code={`@Handler('eventbridge-sqs', { event: TranslationRequested }, {
  function: { timeout: '5 minutes' },
  queue: { batchSize: 1, maxConcurrency: 5, maxReceive: 4 },
})
class TranslateContentHandler extends TranslationHandler {}

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    DatabaseModule.register(databaseOptions, { tables }), // the API's tables
    AiModule.register((config) => ({ /* roles */ })),
    TranslationModule.forRoot({ role: 'translator', locales: CONTENT_LOCALES }),
    AcmeWorkersModule,
  ],
  providers: [TranslateContentHandler],
})
class TranslateContentModule {}

export const handler = Serverless.create(TranslateContentModule)`}
					filename="apps/workers/src/database-translation/translate-content.handler.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					nestjs-events generates the bus rule on{' '}
					<code>i18n.translation_requested</code>, the queue, its DLQ and the
					function. A failure throws: the queue redelivers, then parks the
					record in the DLQ; <code>I18nService.requestTranslations(table)</code>{' '}
					asks again.
				</p>
			</section>
		</div>
	)
}
