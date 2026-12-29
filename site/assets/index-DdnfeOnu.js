import{j as e}from"./index-Bf8pBqTW.js";import{C as s}from"./CodeBlock-YmrWK1Ye.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const t=["A use-case names a role; the config says which provider and model play it","Anthropic, OpenAI and Gemini, each SDK an optional peer","The answer typed by a zod schema, sent as the format and checked on arrival","An optional review: rules in code, a second role, and a rewrite","The input travels as data, apart from the rules","Retries, timeout, a circuit and a daily token ceiling per role","local answers with your own function; none turns a role off"];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/nestjs-ai"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"One call to a language model: the provider in the config, the answer typed by a schema. No chat, streaming, tools, images or embeddings."})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(s,{tabs:[{code:"npm install @turystack/nestjs-ai",label:"npm"},{code:"pnpm add @turystack/nestjs-ai",label:"pnpm"},{code:"yarn add @turystack/nestjs-ai",label:"yarn"},{code:"bun add @turystack/nestjs-ai",label:"bun"}]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:t.map(a=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:a})]},a))})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Quick Usage"}),e.jsx(s,{code:`import { AiModule } from '@turystack/nestjs-ai'

@Module({
  imports: [
    AiModule.register((config) => ({
      apiKeys: { anthropic: config.get('ANTHROPIC_API_KEY') },
      roles: {
        writer: { provider: 'anthropic', model: config.get('WRITER_MODEL') },
      },
    })),
  ],
})
export class AppWorkersModule {}`,filename:"workers.module.ts",language:"ts"}),e.jsx(s,{code:`const { data } = await this.aiService.generate({
  role: 'writer',
  system: 'Write a short product description. Use only the facts given.',
  input: { name, facts },
  schema: z.object({ title: z.string().max(60), body: z.string() }),
})

data.title // string`,filename:"describe-product.use-case.ts",language:"ts"})]})]})}export{l as component};
