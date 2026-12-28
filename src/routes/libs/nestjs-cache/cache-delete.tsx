import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-cache/cache-delete')({
	component: Page,
})

const params = [
	{
		description: 'Key, key array, or (args) => key(s) to delete.',
		name: 'key',
		required: true,
		type: 'CacheDeleteKeyResolver<T>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@Cache.Delete
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Runs the method, then deletes the resolved cache key(s). When the
					method throws, nothing is deleted.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`Cache.Delete<T extends unknown[]>(key: CacheDeleteKeyResolver<T>): MethodDecorator

// CacheDeleteKeyResolver<T>
// a key, an array of keys, or (args: T) => key(s) | Promise<key(s)>`}
					filename="cache.decorator.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Cache } from '@turystack/nestjs-cache'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'

@Injectable()
export class DeleteUserUseCase {
  constructor(
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
  ) {}

  @Cache.Delete<[{ user_id: string }]>(([input]) => \`user:\${input.user_id}\`)
  async execute(input: { user_id: string }) {
    return this.userRepository.deleteById(input.user_id)
  }
}

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
  ) {}

  // several keys: the user and the profile page that embeds it
  @Cache.Delete<[UpdateUserInput]>(([input]) => [
    \`user:\${input.user_id}\`,
    \`profile:\${input.user_id}\`,
  ])
  async execute({ user_id, ...data }: UpdateUserInput) {
    return this.userRepository.updateById(user_id, data)
  }
}`}
					filename="user-use-cases.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					When the deletion fails
				</h2>
				<p className="text-muted-foreground">
					The error goes up to the caller. The method already ran, so its write
					stays; the entry stays too, until its time to live ends.
				</p>
				<p className="text-muted-foreground text-sm">
					A key with <code>*</code> is Redis only. On DynamoDB, write the
					entries with <code>groups</code> and use{' '}
					<code>@Cache.DeleteGroups</code>.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Parameters</h2>
				<PropsTable props={params} />
			</div>
		</div>
	)
}
