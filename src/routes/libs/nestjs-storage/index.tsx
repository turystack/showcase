import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'

export const Route = createFileRoute('/libs/nestjs-storage/')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/nestjs-storage
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Define each context once. The lib serves the sign-upload and
					sign-download routes; domains only commit. AWS S3 built-in.
				</p>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<CodeBlock
					tabs={[
						{
							code: 'npm install @turystack/nestjs-storage',
							label: 'npm',
						},
						{
							code: 'pnpm add @turystack/nestjs-storage',
							label: 'pnpm',
						},
						{
							code: 'yarn add @turystack/nestjs-storage',
							label: 'yarn',
						},
						{
							code: 'bun add @turystack/nestjs-storage',
							label: 'bun',
						},
					]}
				/>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>Pluggable storage adapters — AWS S3 built-in</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Typed upload contexts — params defined once, typed via
							StorageContextMap
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Presigned POST uploads — content type and max size enforced by
							policy
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Generic sign-upload and sign-download routes on each audience's
							surface; each context's types and ceiling go into that audience's
							OpenAPI
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Access per audience: one context, each audience with its own
							permission — no copy of a context per audience
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							storageRoutes puts the same routes in the project's contract,
							mocks included
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Temp → commit flow; a temp key only commits for the person it was
							signed for
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Private files download by key: permission, context and
							organization checked, no code in the project
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Multipart writes for files of GBs, ceiling checked before the
							object exists
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Quick Usage</h2>
				<CodeBlock
					code={`import { ConfigModule } from '@turystack/nestjs-config'
import { AccessModule } from '@turystack/nestjs-access'
import { StorageModule } from '@turystack/nestjs-storage'
import { defineStorageContexts } from '@turystack/nestjs-storage/contract'
import { configSchema } from './config.schema'

export const storageContexts = defineStorageContexts({
  USER_AVATAR: {
    visibility: 'public',
    slug: 'user-avatar',
    maxSizeBytes: 5 * 1024 * 1024,
    allowedContentTypes: ['image/png', 'image/jpeg', 'image/webp'],
    buildFinalKey: ({ basename, targetId }) =>
      \`public/user-avatar/\${targetId}/\${basename}\`,
    upload: {
      customer: { permission: 'customer:profile.update' },
      console: { permission: 'console:user.update' },
    },
  },
})

export const storageAudiences = { customer: {}, console: {} }

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    AccessModule.register(/* … audiences: { customer, console } */),
    StorageModule.register(
      (config) => ({
        adapter: 'aws-s3',
        aws: { region: config.get('AWS_REGION') },
        bucket: config.get('BUCKET_NAME'),
        publicBaseUrl: config.get('CDN_BASE_URL'),
      }),
      {
        contexts: storageContexts,
        // POST /api/v1/customer/storage:sign-upload · /api/v1/console/storage:sign-upload
        routes: { audiences: storageAudiences },
      },
    ),
  ],
})
export class AppModule {}

// the contract declares the same routes from the same constants:
// routes: [...storageRoutes(storageContexts, { audiences: storageAudiences }), …]

// the user's update commits the temp key and stores the key, never the URL:
const avatar_storage_key = await this.storageService.resolvePublicUpload({
  context: 'USER_AVATAR',
  value: input.avatar,
  current: user.avatar_storage_key, // any other key → 403
  ownerId: profile.user_id,
  targetId: profile.user_id,
})`}
					filename="app.module.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
