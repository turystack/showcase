import{j as e}from"./index-BGY4iCel.js";import{C as t}from"./CodeBlock-CHiW7IQ8.js";import{P as s}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const a=[{description:"Allows dirty reads. Fastest but least safe.",name:"read uncommitted",type:"IsolationLevel"},{description:"Default PostgreSQL level. Prevents dirty reads.",name:"read committed",type:"IsolationLevel"},{description:"Prevents non-repeatable reads.",name:"repeatable read",type:"IsolationLevel"},{description:"Strictest. Runs as if transactions were serial.",name:"serializable",type:"IsolationLevel"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Transactional"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Method decorator that runs the whole call tree in one transaction."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(t,{code:"Transactional(isolationLevel?: IsolationLevel): MethodDecorator",filename:"transactional.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{filename:"transfer.ts",language:"ts",tabs:[{code:`import { Injectable } from '@nestjs/common'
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
}`,label:"PostgreSQL"},{code:`import { Injectable } from '@nestjs/common'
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
}`,label:"DynamoDB"}]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"organization_id"})," comes from the profile. A read by id fetches the row; the entity refuses another tenant's."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"PostgreSQL holds a handle open; every repository call writes through it."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["DynamoDB sends one atomic batch. Reads miss buffered writes, so"," ",e.jsx("code",{children:"updateById"})," and ",e.jsx("code",{children:"deleteById"})," throw there."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["With Isolation Level",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL only"})]}),e.jsx(t,{code:`@Transactional('serializable')
async execute({ user_id, ...data }: UpdateUserInput) {
  await this.userRepository.updateById(user_id, data)
}`,filename:"update-user.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Nested Transactions"}),e.jsxs("p",{className:"text-muted-foreground",children:["A nested ",e.jsx("code",{className:"text-lib",children:"@Transactional"})," call joins the transaction already open."]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"An orchestrator owns the transaction; the use-cases it composes join it."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Transactions run on the engine of the provider's own app, bound at init: a test suite or a worker beside an API never mixes them."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsxs("h2",{className:"font-display font-semibold text-xl",children:["Isolation Levels",e.jsx("span",{className:"ml-2 bg-muted px-2 py-0.5 align-middle font-medium font-normal text-muted-foreground text-xs",children:"PostgreSQL only"})]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"DynamoDB has none: passing one throws instead of being ignored."}),e.jsx(s,{props:a})]})]})}export{d as component};
