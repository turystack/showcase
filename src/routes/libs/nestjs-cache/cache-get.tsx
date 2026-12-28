import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-cache/cache-get')({
	component: Page,
})

const params = [
	{
		description: 'Static key or (args) => key.',
		name: 'key',
		required: true,
		type: 'CacheKeyResolver<T>',
	},
	{
		description:
			'timeToLiveSeconds, mode, and groups: a name, a list or (args) => name(s).',
		name: 'options',
		required: false,
		type: 'CacheGetOptions<T>',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@Cache.Get
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Cache-aside (read-through) decorator: serves the cached value or runs
					the method and caches the result.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`Cache.Get<T extends unknown[]>(key: CacheKeyResolver<T>, options?: CacheGetOptions<T>): MethodDecorator

// CacheKeyResolver<T>
// a static string, or (args: T) => string | Promise<string>`}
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
export class GetUserUseCase {
  constructor(
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
  ) {}

  @Cache.Get<[{ user_id: string }]>(([input]) => \`user:\${input.user_id}\`, {
    groups: ([input]) => \`user:\${input.user_id}\`,
    timeToLiveSeconds: 60,
  })
  async execute(input: { user_id: string }) {
    return this.userRepository.findByIdOrThrow(input.user_id, notFound)
  }
}`}
					filename="get-user.ts"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					<code>null</code> and <code>undefined</code> are not cached: the next
					call runs the method again. <code>groups</code> is what{' '}
					<code>@Cache.DeleteGroups</code> drops the entry by.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Parameters</h2>
				<PropsTable props={params} />
			</div>
		</div>
	)
}
