import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-cache/cache-service')({
	component: Page,
})

const cacheOptions = [
	{
		description:
			"Names the entry can be dropped by, all at once, with deleteGroups: ['user:1'].",
		name: 'groups',
		required: false,
		type: 'string[]',
	},
	{
		description: "'NX': only if absent; 'XX': only if present.",
		name: 'mode',
		required: false,
		type: "'NX' | 'XX'",
	},
	{
		default: '3600',
		description: 'Time to live in seconds. A positive number.',
		name: 'timeToLiveSeconds',
		required: false,
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					CacheService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Injectable service that exposes all cache operations with automatic
					superjson serialization.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Methods</h2>
				<CodeBlock
					code={`// Redis only for a pattern; DynamoDB answers one exact key
keys(pattern: string): Promise<string[]>

get<T>(key: string): Promise<T | null>

set<T>(key: string, value: T, options?: CacheOptions): Promise<boolean>

exists(key: string): Promise<boolean>

increment(key: string, options?: { timeToLiveSeconds?: number; expiry?: 'always' | 'on-create' }): Promise<number>

decrement(key: string): Promise<number>

// How many were deleted. A key with * is Redis only
delete(keys: string[]): Promise<number>

// Drops every entry last written with one of the groups, on both adapters
deleteGroups(groups: string[]): Promise<void>`}
					filename="cache-service.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { CacheService } from '@turystack/nestjs-cache'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'

@Injectable()
export class GetUserUseCase {
  constructor(
    private readonly cacheService: CacheService,
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
  ) {}

  async execute({ user_id }: { user_id: string }) {
    const cached = await this.cacheService.get<User>(\`user:\${user_id}\`)
    if (cached) return cached

    const user = await this.userRepository.findByIdOrThrow(user_id, notFound)
    await this.cacheService.set(\`user:\${user_id}\`, user, { timeToLiveSeconds: 60 })
    return user
  }
}`}
					filename="get-user.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Groups</h2>
				<p className="text-muted-foreground">
					To drop many entries at once, name what they have in common when you
					write them.
				</p>
				<CodeBlock
					code={`await this.cacheService.set(\`user:\${id}:orders\`, orders, { groups: [\`user:\${id}\`] })
await this.cacheService.set(\`user:\${id}:profile\`, profile, { groups: [\`user:\${id}\`] })

await this.cacheService.deleteGroups([\`user:\${id}\`]) // both are gone`}
					filename="groups"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">CacheOptions</h2>
				<PropsTable props={cacheOptions} />
			</div>
		</div>
	)
}
