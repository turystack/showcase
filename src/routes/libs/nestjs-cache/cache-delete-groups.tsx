import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import { StorageBullets } from '@/components/docs/StorageSection'

export const Route = createFileRoute('/libs/nestjs-cache/cache-delete-groups')({
	component: Page,
})

const params = [
	{
		description: 'Group, array of groups, or (args) => group(s) to drop.',
		name: 'group',
		required: true,
		type: 'CacheDeleteKeyResolver<T>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@Cache.DeleteGroups
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Runs the method, then drops every entry written with the group,
					whatever their number.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code="Cache.DeleteGroups<T extends unknown[]>(group: CacheDeleteKeyResolver<T>): MethodDecorator"
					filename="cache.decorator.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<p className="text-muted-foreground">
					Name what the entries have in common when you write them. The write
					that changes it drops them all.
				</p>
				<CodeBlock
					code={`import { Cache } from '@turystack/nestjs-cache'

@Injectable()
export class ListUserOrdersUseCase {
  @Cache.Get<[{ user_id: string; page: number }]>(
    ([input]) => \`user:\${input.user_id}:orders:\${input.page}\`,
    { groups: ([input]) => \`user:\${input.user_id}\`, timeToLiveSeconds: 300 },
  )
  async execute(input: { user_id: string; page: number }) {}
}

@Injectable()
export class UpdateUserUseCase {
  // every page of the orders, the profile, whatever joined the group
  @Cache.DeleteGroups<[UpdateUserInput]>(([input]) => \`user:\${input.user_id}\`)
  async execute(input: UpdateUserInput) {}
}`}
					filename="user-use-cases.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					Outside a decorator:{' '}
					<code>
						set(key, value, {'{'} groups: ['user:1'] {'}'})
					</code>{' '}
					and <code>deleteGroups(['user:1'])</code> of <code>CacheService</code>
					.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">How it works</h2>
				<StorageBullets
					items={[
						'It works on both adapters. A pattern, such as user:1:*, works on Redis only',
						'On DynamoDB an entry keeps the generation its groups had, and deleting a group deletes the generation: one write per group',
						'Reading an entry with groups costs one more read per group on DynamoDB',
						'An entry written afterwards with the same group is not affected',
						'An error of the storage goes up, as in @Cache.Delete',
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Parameters</h2>
				<PropsTable props={params} />
			</div>
		</div>
	)
}
