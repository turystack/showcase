import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-access/acl-service')({
	component: Page,
})

const params = [
	{
		description: 'Authenticated profile (organization and workspace roles).',
		name: 'user',
		required: true,
		type: 'AccessProfile',
	},
	{
		description: 'The required permission in "subject:action" format.',
		name: 'permission',
		required: true,
		type: 'string',
	},
	{
		description: 'Resource context: optional organization_id, workspace_id.',
		name: 'context',
		required: false,
		type: 'AccessAclContext',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					AccessService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					The CASL permission engine behind the AclGuard; inject it directly for
					programmatic checks.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { AccessService } from '@turystack/nestjs-access'

accessService.canPerformAction(
  user: AccessProfile,
  permission: string,
  context?: AccessAclContext,
): void // throws AccessForbiddenException if not authorized`}
					filename="acl.service.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Injectable, Inject } from '@nestjs/common'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'
import { AccessService } from '@turystack/nestjs-access'
import type { AccessProfile } from '@turystack/nestjs-access'

@Injectable()
export class CancelOrderUseCase {
  constructor(
    @Inject(AccessService) private readonly accessService: AccessService,
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
  ) {}

  async execute(input: { order_id: string; profile: AccessProfile }) {
    const order = await this.orderRepository.findByIdOrThrow(input.order_id, notFound)

    // Programmatic check — throws AccessForbiddenException if denied
    this.accessService.canPerformAction(input.profile, 'order:cancel', {
      organization_id: order.organization_id,
    })

    order.cancel()

    return this.orderRepository.updateById(order.order_id, { status: order.status })
  }
}`}
					filename="cancel-order.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Parameters</h2>
				<PropsTable props={params} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					How permissions are resolved
				</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Builds a CASL Ability from the union of the user's roles, scoped
							to their organization_id
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">organization:manage</code>{' '}
							grants <code className="font-mono text-sm">manage</code> on all
							subjects (admin override)
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">subject:manage</code> expands
							to all non-manage actions defined in the permissions map
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">workspace:manage</code> grants
							all inside its own workspace — never another, never
							organization-level
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							The resource is the profile's{' '}
							<code className="font-mono text-sm">organization_id</code> merged
							with the caller's; a mismatch fails
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">permission_ids</code> are the
							person's own grants, in no organization; a{' '}
							<code className="font-mono text-sm">manage</code> or{' '}
							<code className="font-mono text-sm">all</code> is dropped
						</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
