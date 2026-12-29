import{j as e}from"./index-Bf8pBqTW.js";import{C as s}from"./CodeBlock-YmrWK1Ye.js";import{P as t}from"./PropsTable-FJozHD2d.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const n=[{description:"One zod validator per env var — the source of truth.",name:"schema",required:!0,type:"ConfigSchemaShape"},{default:"'.env'",description:"Env file merged under process.env; false skips it.",name:"envFilePath",required:!1,type:"string | false"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"ConfigModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A global NestJS DynamicModule that parses the environment against a zod schema at boot and fails fast when anything is missing or invalid."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`import { ConfigModule } from '@turystack/nestjs-config'

ConfigModule.register(options: ConfigModuleOptions): DynamicModule`,filename:"config-module.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The module is global — register it once at the app root and every provider injects ConfigService without importing anything."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { Module } from '@nestjs/common'
import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { z } from 'zod'

const configSchema = defineConfigSchema({
  ...envSchema('DATABASE_URL', 'PORT'),
  SENTRY_DSN: z.string().nullable().default(null), // the project's own key
})

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
  ],
})
export class AppModule {}`,filename:"app.module.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"At boot the schema parses process.env over the .env file — the real environment wins. envFilePath: false skips the file."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"ConfigModuleOptions"}),e.jsx(t,{props:n})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Boot Validation"}),e.jsx("p",{className:"text-muted-foreground",children:"Validation runs once, at registration. On failure the app throws before serving, listing every bad variable:"}),e.jsx(s,{code:"[ConfigModule] Invalid environment configuration — API_KEY: Invalid input: expected string, received undefined · PORT: Invalid input: expected number, received NaN",filename:"boot.log",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Environment variables outside the schema are stripped — the parsed config contains only the keys the schema declares."})]})]})}export{d as component};
