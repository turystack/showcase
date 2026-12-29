import{j as e}from"./index-DDdT-VUl.js";import{C as t}from"./CodeBlock-Dj0zvIU3.js";import{P as o}from"./PropsTable-BdQzxnXR.js";import{s as i,a as s}from"./storage-options-BpXlrKeY.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const a=[...s("rate-limit"),i];function p(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"RateLimitModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Registers the limit once, for the whole application, on a storage of its own: DynamoDB or Redis."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{tabs:[{code:`import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { RateLimitModule } from '@turystack/nestjs-rate-limit'

const configSchema = defineConfigSchema({ ...envSchema('DYNAMODB_TABLE_PREFIX') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    RateLimitModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-rate-limit
    })),
  ],
})
export class AppModule {}`,label:"DynamoDB"},{code:`import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { RateLimitModule } from '@turystack/nestjs-rate-limit'

const configSchema = defineConfigSchema({ ...envSchema('REDIS_URL') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    RateLimitModule.register((config) => ({
      adapter: 'redis',
      redis: { url: config.get('REDIS_URL') },
    })),
  ],
})
export class AppModule {}`,label:"Redis"}]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Once, in the app root: the registration is global. The application does not start when the table is missing. register also accepts a plain options object."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RateLimitModuleOptions"}),e.jsx(o,{props:a})]})]})}export{p as component};
