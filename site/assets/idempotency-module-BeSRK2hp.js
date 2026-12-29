import{j as e}from"./index-CTlDq7Xf.js";import{C as o}from"./CodeBlock-Bf8lfgvL.js";import{P as t}from"./PropsTable-BguU5GCV.js";import{S as i}from"./StorageSection-D0Xxw6lT.js";import{a as r}from"./storage-options-BpXlrKeY.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const n=[...r("idempotent-requests").map(s=>s.name==="adapter"?{...s,description:"Where the keys live. 'memory' is this process only, for tests.",type:"'dynamodb' | 'redis' | 'memory'"}:s),{default:"86400",description:"Key memory in seconds; overridable per operation.",name:"timeToLiveSeconds",required:!1,type:"number"},{description:"What every key starts with, for two applications on one storage.",name:"prefix",required:!1,type:"string"}];function h(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"IdempotencyModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Registers idempotency once, for the whole application, on a storage of its own: DynamoDB or Redis."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(o,{code:`import { IdempotencyModule } from '@turystack/nestjs-idempotency'

IdempotencyModule.register(
  options:
    | IdempotencyModuleOptions
    | ((config: ConfigService) => IdempotencyModuleOptions),
): DynamicModule`,filename:"idempotency.module.d.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The factory form injects the ConfigService from @turystack/nestjs-config — requires ConfigModule.register(","{"," schema"," ","}",") in the app."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"IdempotencyModuleOptions"}),e.jsx(t,{props:n})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(o,{tabs:[{code:`import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { IdempotencyModule } from '@turystack/nestjs-idempotency'

const configSchema = defineConfigSchema({ ...envSchema('DYNAMODB_TABLE_PREFIX') })

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    IdempotencyModule.register((config) => ({
      dynamodb: { tablePrefix: config.get('DYNAMODB_TABLE_PREFIX') }, // dev-acme- → dev-acme-idempotent-requests
      timeToLiveSeconds: 604_800,
    })),
  ],
})
export class AppModule {}`,label:"DynamoDB"},{code:`IdempotencyModule.register((config) => ({
  adapter: 'redis',
  redis: { url: config.get('REDIS_URL') },
  timeToLiveSeconds: 604_800,
}))`,label:"Redis"},{code:`// this process only, for tests
IdempotencyModule.register({ adapter: 'memory' })`,label:"Memory"}]}),e.jsx(i,{items:["The application does not start when the table is missing",e.jsxs(e.Fragment,{children:["The adapter loads its own package:"," ",e.jsx("code",{children:"@aws-sdk/client-dynamodb"})," or ",e.jsx("code",{children:"ioredis"})]}),e.jsxs(e.Fragment,{children:[e.jsx("code",{children:"nestjs-events"})," has another table, for the messages its consumers already ran. Never hand its name to this module"]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Picking a TTL"}),e.jsx("p",{className:"text-muted-foreground",children:"The window must outlive every retry: days for a webhook retried for days, a minute for a request that gives up in one."})]})]})}export{h as component};
