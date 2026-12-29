import{j as e}from"./index-BONnMOjz.js";import{C as s}from"./CodeBlock-Bfbn3ig9.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";function i(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Schema & Typing"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"defineConfigSchema plus the ConfigSchemaRegistry augmentation type get() in every file of the project."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"defineConfigSchema"}),e.jsx(s,{code:`import { defineConfigSchema } from '@turystack/nestjs-config'

defineConfigSchema<T extends ConfigSchemaShape>(schema: T): T`,filename:"config-schema.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"An identity helper: returns the schema unchanged, keeping the exact type the registry augmentation needs."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"ConfigSchemaRegistry"}),e.jsx("p",{className:"text-muted-foreground",children:"ConfigSchemaRegistry is an empty interface augmented via declare module. Augment it once and get() is typed everywhere:"}),e.jsx(s,{code:`import { defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { z } from 'zod'

export const configSchema = defineConfigSchema({
  // catalogued keys: spelling and validator come from the catalog
  ...envSchema('DATABASE_URL', 'PORT'),
  // a key the project owns keeps its own validator
  SENTRY_DSN: z.string().nullable().default(null),
})

declare module '@turystack/nestjs-config' {
  interface ConfigSchemaRegistry {
    schema: typeof configSchema
  }
}`,filename:"config.schema.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"With the augmentation, config.get('PORT') is number, config.get('SENTRY_DSN') is string | null, and a typo fails to compile."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Schema Recipes"}),e.jsx("p",{className:"text-muted-foreground",children:"Environment values arrive as strings — the schema is where they become real types:"}),e.jsx(s,{code:`MAX_UPLOAD_MB: z.coerce.number().default(10) // '25' -> 25

REPORT_FORMAT: z.enum(['csv', 'pdf']).default('csv')

CACHE_ENABLED: z.stringbool().default(false) // 'true'/'1'/'yes'/'on' -> true

SENTRY_DSN: z.string().nullable().default(null) // optional-as-null convention`,filename:"recipes.ts",language:"ts"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Booleans: z.stringbool() parses 'true'/'false', '1'/'0', 'yes'/'no', 'on'/'off'. Not z.coerce.boolean(): 'false' is true"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Optionals: .nullable().default(null) — the value is string | null, never undefined, and each call site handles its own null"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Defaults live in the schema, not at call sites — every consumer of config.get() sees the same value"})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:".env.example Discipline"}),e.jsx("p",{className:"text-muted-foreground",children:"Every schema variable is documented in .env.example — the schema validates, the example guides humans:"}),e.jsx(s,{code:`# required
DATABASE_URL=postgres://localhost:5432/app

# required
PORT=3000

# optional — defaults to development
NODE_ENV=development

# optional — defaults to false
CACHE_ENABLED=false

# optional — defaults to null (error reporting off)
# SENTRY_DSN=https://key@sentry.io/123`,filename:".env.example",language:"bash"})]})]})}export{i as component};
