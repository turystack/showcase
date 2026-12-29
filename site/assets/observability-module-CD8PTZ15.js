import{j as e}from"./index-F7w5fGnK.js";import{C as s}from"./CodeBlock-D9zHDkNF.js";import{P as t}from"./PropsTable-bDDYiRSb.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";const i=[{description:"The metric backend to use.",name:"adapter",required:!0,type:"'cloudwatch' | 'local'"},{description:"CloudWatch namespace (e.g. 'MyApp'); cloudwatch only.",name:"cloudwatch.namespace",required:!0,type:"string"},{description:"Dimensions on every metric (e.g. env, service).",name:"defaultDimensions",type:"Record<string, string>"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"ObservabilityModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A global NestJS DynamicModule that registers the metric adapter, the MetricsService and the singleton behind @Measure."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`import { ObservabilityModule } from '@turystack/nestjs-observability'

ObservabilityModule.register(
  options: ObservabilityModuleOptions | ((config: ConfigService) => ObservabilityModuleOptions),
): DynamicModule`,filename:"observability-module.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The factory form injects the ConfigService (needs ConfigModule.register). The module is global: register once, inject anywhere."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{tabs:[{code:`import { Module } from '@nestjs/common'
import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { ObservabilityModule } from '@turystack/nestjs-observability'

const configSchema = defineConfigSchema({
  ...envSchema('METRICS_NAMESPACE', 'NODE_ENV'),
})

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    ObservabilityModule.register((config) => ({
      adapter: 'cloudwatch',
      cloudwatch: { namespace: config.get('METRICS_NAMESPACE') },
      defaultDimensions: {
        env: config.get('NODE_ENV'),
        service: 'orders-api',
      },
    })),
  ],
})
export class AppModule {}`,label:"cloudwatch"},{code:`import { Module } from '@nestjs/common'
import { ObservabilityModule } from '@turystack/nestjs-observability'

@Module({
  imports: [
    ObservabilityModule.register({
      adapter: 'local',
      defaultDimensions: { service: 'orders-api' },
    }),
  ],
})
export class AppModule {}`,label:"local"}]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"ObservabilityModuleOptions"}),e.jsx(t,{props:i})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Notes"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"'cloudwatch' writes one bare EMF JSON line to stdout, never via a logger — zero API calls, SDK or latency"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"defaultDimensions form one set; a metric's own dimensions add a combined set — query at either granularity"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"'local' is for dev: metrics go through the nestjs-logger LoggerService under the 'Metrics' context"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Custom backends implement ObservabilityAdapter (sync, never throws) bound to OBSERVABILITY_ADAPTER"})]})]}),e.jsx(s,{code:`{
  "_aws": {
    "CloudWatchMetrics": [
      {
        "Dimensions": [["env", "service"], ["env", "service", "status"]],
        "Metrics": [{ "Name": "Checkout", "Unit": "Milliseconds" }],
        "Namespace": "MyApp"
      }
    ],
    "Timestamp": 1721400000000
  },
  "env": "production",
  "service": "orders-api",
  "status": "success",
  "Checkout": 412
}`,filename:"stdout — one EMF line, shown expanded",language:"json"})]})]})}export{c as component};
