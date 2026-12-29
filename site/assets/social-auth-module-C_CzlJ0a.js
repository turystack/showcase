import{j as e}from"./index-F7w5fGnK.js";import{C as o}from"./CodeBlock-D9zHDkNF.js";import{P as t}from"./PropsTable-bDDYiRSb.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";const i=[{description:"Google; clientId required for audience validation.",name:"google",required:!1,type:"{ clientId: string }"},{description:"Facebook; appId and appSecret check the token is yours.",name:"facebook",required:!1,type:"{ appId: string; appSecret: string }"},{description:'Microsoft; clientId for audience, tenantId default "common".',name:"microsoft",required:!1,type:"{ clientId: string; tenantId?: string }"},{description:"Apple; clientId (Services ID) for audience validation.",name:"apple",required:!1,type:"{ clientId: string }"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"SocialAuthModule"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"DynamicModule that registers the social auth adapters. Only the providers you configure are instantiated."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(o,{code:`import { SocialAuthModule } from '@turystack/nestjs-social-auth'

SocialAuthModule.register(
  options: SocialAuthModuleOptions | ((config: ConfigService) => SocialAuthModuleOptions),
): DynamicModule`,filename:"social-auth.module.d.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The factory form injects the ConfigService (needs ConfigModule.register). register also takes a plain options object."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(o,{code:`import { Module } from '@nestjs/common'
import { ConfigModule, defineConfigSchema, envSchema } from '@turystack/nestjs-config'
import { SocialAuthModule } from '@turystack/nestjs-social-auth'

// all optional: an unset credential leaves its provider out
const configSchema = defineConfigSchema({
  ...envSchema(
    'GOOGLE_CLIENT_ID',
    'APPLE_CLIENT_ID',
    'MICROSOFT_CLIENT_ID',
    'MICROSOFT_TENANT_ID',
    'FACEBOOK_APP_ID',
    'FACEBOOK_APP_SECRET',
  ),
})

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    SocialAuthModule.register((config) => {
      const google = config.get('GOOGLE_CLIENT_ID')
      const apple = config.get('APPLE_CLIENT_ID')
      const microsoft = config.get('MICROSOFT_CLIENT_ID')
      const appId = config.get('FACEBOOK_APP_ID')
      const appSecret = config.get('FACEBOOK_APP_SECRET')

      return {
        ...(google ? { google: { clientId: google } } : {}),
        ...(apple ? { apple: { clientId: apple } } : {}),
        ...(microsoft
          ? {
              microsoft: {
                clientId: microsoft,
                tenantId: config.get('MICROSOFT_TENANT_ID'),
              },
            }
          : {}),
        ...(appId && appSecret ? { facebook: { appId, appSecret } } : {}),
      }
    }),
  ],
})
export class AppModule {}`,filename:"app.module.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"SocialAuthModuleOptions"}),e.jsx("p",{className:"text-muted-foreground",children:"Each key enables a provider. An empty credential refuses every token."}),e.jsx(t,{props:i})]})]})}export{l as component};
