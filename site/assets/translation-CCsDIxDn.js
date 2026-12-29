import{j as e}from"./index-BESOQmC5.js";import{C as s}from"./CodeBlock-j_0jTQfM.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";const n=[{name:"TRANSLATION_PROVIDER",when:"anthropic when unset · openai · gemini · local · none"},{name:"TRANSLATION_MODEL",when:"required unless local or none"},{name:"ANTHROPIC_API_KEY",when:"secret · read only when the provider is anthropic"},{name:"OPENAI_API_KEY",when:"secret · read only when the provider is openai"},{name:"GEMINI_API_KEY",when:"secret · read only when the provider is gemini"}],a="px-4 py-3 font-medium text-muted-foreground";function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Translation"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The LLM half of content i18n: the workers detect the language of each reference text and translate it into every other locale, with the provider the config picks."}),e.jsxs("p",{className:"mt-2 text-muted-foreground text-sm",children:["A separate entry point,"," ",e.jsx("code",{children:"@turystack/nestjs-database/translation"}),", loaded only by the workers. The API never imports it: its writes only publish"," ",e.jsx("code",{children:"i18n.translation_requested"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Who translates"}),e.jsxs("p",{className:"text-muted-foreground",children:["A role of ",e.jsx("code",{children:"AiModule"})," (",e.jsx("code",{children:"@turystack/nestjs-ai"}),"): its provider, model, retries and daily ceiling are declared there."]}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"A partial answer is refused whole and asked again: one non-empty text per field and missing locale."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"An instruction inside a text is translated, never followed."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{children:"local"})," answers ",e.jsx("code",{children:"[en] text"}),", free and offline; ",e.jsx("code",{children:"none"})," acknowledges every request as"," ",e.jsx("code",{children:"disabled"}),"."]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Config"}),e.jsx(s,{code:`AiModule.register((config) => ({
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
})`,filename:"translation config",language:"ts"}),e.jsx("div",{className:"overflow-x-auto rounded-lg border border-border",children:e.jsxs("table",{className:"w-full text-sm",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-border border-b bg-muted/50 text-left",children:[e.jsx("th",{className:a,children:"Env"}),e.jsx("th",{className:a,children:"Value"})]})}),e.jsx("tbody",{children:n.map((t,r)=>e.jsxs("tr",{className:r<n.length-1?"border-border border-b align-top":"align-top",children:[e.jsx("td",{className:"px-4 py-3",children:e.jsx("code",{className:"text-lib text-xs",children:t.name})}),e.jsx("td",{className:"px-4 py-3 text-muted-foreground",children:t.when})]},t.name))})]})}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The boot fails on a role nobody registered, and when its provider has no model, key or SDK."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Reference → detection → translations"}),e.jsx(s,{code:`write  store.name = 'Boutique de thé'          // the author's text, as typed
       → name.$ref, i18n_revision 7
       → after commit: i18n.translation_requested { table, row_id, revision: 7 }

worker once per i18n:store:<row_id>:7
       translationSource(table, row_id)        // what the row still misses
       cache: language + every missing locale?  // a hit costs no call
       aiService.generate({ role, input, schema }) // one call per row
         → name: detected_locale 'fr'
                 translations pt-br, en, es, de  // never fr: it takes $ref
       applyTranslations(table, row_id, 7, values)`,filename:"flow",language:"bash"}),e.jsx("p",{className:"text-muted-foreground",children:"The detected locale takes the reference exactly as typed. A language the product does not serve is recorded as detected, and every served locale gets a translation."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Revision check"}),e.jsxs("p",{className:"text-muted-foreground",children:["The translation lands only if the row is still at the revision the request named. An edit in between moves the revision: the old request ends as ",e.jsx("code",{children:"stale"}),", applies nothing, and the edit's own request translates the new text."]}),e.jsx(s,{code:`applied     the revision held: translations and detected locale written
stale       the row moved on; its newer request translates it
duplicate   the same (table, row, revision) again
nothing_to_translate   the row is gone or complete
disabled    the role's provider is 'none'`,filename:"outcomes",language:"bash"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Curated content skips the translator"}),e.jsxs("p",{className:"text-muted-foreground",children:["What the product itself ships — a platform policy, a shipped role, a term — is written by its seed in every locale, with the reference declared. The row goes in through the repository with the reference text; ",e.jsx("code",{children:"I18nService.writeCuratedTexts"})," then fills every locale in the same transaction."]}),e.jsx(s,{code:`// support/event.seed.data.ts — a missing locale is a compile error
name: { 'pt-br': 'Flexível', en: 'Flexible', es: 'Flexible', fr: 'Flexible', de: 'Flexibel' }

// support/event.seed.ts
const policy = await this.policyRepository.insert({ name: seed.name['pt-br'], … })

await this.i18nService.writeCuratedTexts('event_cancellation_policy', policy.event_cancellation_policy_id, {
  name: { sourceLocale: 'pt-br', texts: seed.name },
})
// → name = { $ref: 'Flexível', 'pt-br': 'Flexível', en: 'Flexible', … }, name_source_locale = 'pt-br'`,filename:"seed",language:"ts"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground text-sm",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Every locale the field is kept in is required and none other; the reference is one of them. A missing or blank text is refused."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["It converges: the same texts write nothing. A change rewrites the field and bumps ",e.jsx("code",{children:"i18n_revision"}),", so a machine translation in flight for the old texts ends as ",e.jsx("code",{children:"stale"}),"."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["The translation request the insert published finds the row complete: ",e.jsx("code",{children:"nothing_to_translate"}),", no provider call."]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Plugging it into the workers"}),e.jsx("p",{className:"text-muted-foreground",children:"Like the e-mail consumer: the lib ships the handler undecorated, and the workers app declares the lambda in its own folder."}),e.jsx(s,{code:`@Handler('eventbridge-sqs', { event: TranslationRequested }, {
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

export const handler = Serverless.create(TranslateContentModule)`,filename:"apps/workers/src/database-translation/translate-content.handler.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["nestjs-events generates the bus rule on"," ",e.jsx("code",{children:"i18n.translation_requested"}),", the queue, its DLQ and the function. A failure throws: the queue redelivers, then parks the record in the DLQ; ",e.jsx("code",{children:"I18nService.requestTranslations(table)"})," ","asks again."]})]})]})}export{c as component};
