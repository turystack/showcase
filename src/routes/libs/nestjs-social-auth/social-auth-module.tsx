import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-social-auth/social-auth-module',
)({
	component: Page,
})

const providerConfigProps = [
	{
		description: 'Google; clientId required for audience validation.',
		name: 'google',
		required: false,
		type: '{ clientId: string }',
	},
	{
		description: 'Facebook; appId and appSecret check the token is yours.',
		name: 'facebook',
		required: false,
		type: '{ appId: string; appSecret: string }',
	},
	{
		description: 'Microsoft; clientId for audience, tenantId default "common".',
		name: 'microsoft',
		required: false,
		type: '{ clientId: string; tenantId?: string }',
	},
	{
		description: 'Apple; clientId (Services ID) for audience validation.',
		name: 'apple',
		required: false,
		type: '{ clientId: string }',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					SocialAuthModule
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					DynamicModule that registers the social auth adapters. Only the
					providers you configure are instantiated.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { SocialAuthModule } from '@turystack/nestjs-social-auth'

SocialAuthModule.register(
  options: SocialAuthModuleOptions | ((config: ConfigService) => SocialAuthModuleOptions),
): DynamicModule`}
					filename="social-auth.module.d.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					The factory form injects the ConfigService (needs
					ConfigModule.register). register also takes a plain options object.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Module } from '@nestjs/common'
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
export class AppModule {}`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					SocialAuthModuleOptions
				</h2>
				<p className="text-muted-foreground">
					Each key enables a provider. An empty credential refuses every token.
				</p>
				<PropsTable props={providerConfigProps} />
			</div>
		</div>
	)
}
