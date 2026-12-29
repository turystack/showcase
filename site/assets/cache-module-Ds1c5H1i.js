import{j as e}from"./index-CTlDq7Xf.js";import{C as o}from"./CodeBlock-Bf8lfgvL.js";import{P as s}from"./PropsTable-BguU5GCV.js";import{s as t,a}from"./storage-options-BpXlrKeY.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const c=[...a("cache"),t];function h(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"CacheModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Registers the cache once, for the whole application, on DynamoDB or on Redis."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(o,{code:`import { CacheModule } from '@turystack/nestjs-cache'

CacheModule.register(
  options: CacheModuleOptions | ((config: ConfigService) => CacheModuleOptions),
): DynamicModule`,filename:"cache-module.d.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The factory form injects the ConfigService from @turystack/nestjs-config — requires ConfigModule.register(","{"," schema"," ","}",") in the app."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(o,{tabs:[{code:`import { CacheModule } from '@turystack/nestjs-cache'
import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'

const configSchema = defineConfigSchema({ ...envSchema('DYNAMODB_TABLE_PREFIX') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    CacheModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-cache
    })),
  ],
})
export class AppModule {}`,label:"DynamoDB"},{code:`import { CacheModule } from '@turystack/nestjs-cache'
import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'

const configSchema = defineConfigSchema({ ...envSchema('REDIS_URL') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    CacheModule.register((config) => ({
      adapter: 'redis',
      redis: { url: config.get('REDIS_URL') },
    })),
  ],
})
export class AppModule {}`,label:"Redis"}]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The adapter loads its own package:"," ",e.jsx("code",{children:"@aws-sdk/client-dynamodb"})," or ",e.jsx("code",{children:"ioredis"}),". The application does not start when the table is missing."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"CacheModuleOptions"}),e.jsx(s,{props:c})]})]})}export{h as component};
