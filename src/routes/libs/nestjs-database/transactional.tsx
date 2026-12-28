import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-database/transactional')({
	component: Page,
})

const isolationLevels = [
	{
		description: 'Allows dirty reads. Fastest but least safe.',
		name: 'read uncommitted',
		type: 'IsolationLevel',
	},
	{
		description: 'Default PostgreSQL level. Prevents dirty reads.',
		name: 'read committed',
		type: 'IsolationLevel',
	},
	{
		description: 'Prevents non-repeatable reads.',
		name: 'repeatable read',
		type: 'IsolationLevel',
	},
	{
		description: 'Strictest. Runs as if transactions were serial.',
		name: 'serializable',
		type: 'IsolationLevel',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Transactional
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Method decorator that runs the whole call tree in one transaction.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`Transactional(isolationLevel?: IsolationLevel): MethodDecorator`}
					filename="transactional.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					filename="transfer.ts"
					language="ts"
					tabs={[
						{
							code: `import { Injectable } from '@nestjs/common'
import {
  InjectRepository,
  type Repository,
  Transactional,
} from '@turystack/nestjs-database'

export type TransferInput = {
  amount_cents: number
  from_id: Account['account_id']
  organization_id: Account['organization_id']
  to_id: Account['account_id']
}

@Injectable()
export class TransferUseCase {
  constructor(
    @InjectRepository('account')
    private readonly accountRepository: Repository<'account'>,
  ) {}

  @Transactional()
  async execute(input: TransferInput) {
    const from = await this.accountRepository.findByIdOrThrow(input.from_id, notFound)
    const to = await this.accountRepository.findByIdOrThrow(input.to_id, notFound)

    from.checkIfBelongsToOrganization(input.organization_id)
    to.checkIfBelongsToOrganization(input.organization_id)

    await this.accountRepository.updateById(from.account_id, {
      balance_cents: from.balance_cents - input.amount_cents,
    })

    await this.accountRepository.updateById(to.account_id, {
      balance_cents: to.balance_cents + input.amount_cents,
    })
  }
}`,
							label: 'PostgreSQL',
						},
						{
							code: `import { Injectable } from '@nestjs/common'
import {
  InjectRepository,
  type Repository,
  Transactional,
} from '@turystack/nestjs-database'

@Injectable()
export class RecordLedgerUseCase {
  constructor(
    @InjectRepository('ledger') private readonly ledgerRepository: Repository<'ledger'>,
  ) {}

  // Buffered and sent as one TransactWriteItems before this returns.
  // A throw before the flush sends nothing at all.
  @Transactional()
  async execute(user_id: string, entries: LedgerEntry[]) {
    for (const entry of entries) {
      await this.ledgerRepository.insert({ user_id, ...entry })
    }
  }
}`,
							label: 'DynamoDB',
						},
					]}
				/>
				<p className="text-muted-foreground text-sm">
					<code>organization_id</code> comes from the profile. A read by id
					fetches the row; the entity refuses another tenant's.
				</p>
				<p className="text-muted-foreground text-sm">
					PostgreSQL holds a handle open; every repository call writes through
					it.
				</p>
				<p className="text-muted-foreground text-sm">
					DynamoDB sends one atomic batch. Reads miss buffered writes, so{' '}
					<code>updateById</code> and <code>deleteById</code> throw there.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					With Isolation Level
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL only
					</span>
				</h2>
				<CodeBlock
					code={`@Transactional('serializable')
async execute({ user_id, ...data }: UpdateUserInput) {
  await this.userRepository.updateById(user_id, data)
}`}
					filename="update-user.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Nested Transactions
				</h2>
				<p className="text-muted-foreground">
					A nested <code className="text-lib">@Transactional</code> call joins
					the transaction already open.
				</p>
				<p className="text-muted-foreground text-sm">
					An orchestrator owns the transaction; the use-cases it composes join
					it.
				</p>
				<p className="text-muted-foreground text-sm">
					Transactions run on the engine of the provider's own app, bound at
					init: a test suite or a worker beside an API never mixes them.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Isolation Levels
					<span className="ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs">
						PostgreSQL only
					</span>
				</h2>
				<p className="text-muted-foreground text-sm">
					DynamoDB has none: passing one throws instead of being ignored.
				</p>
				<PropsTable props={isolationLevels} />
			</div>
		</div>
	)
}
