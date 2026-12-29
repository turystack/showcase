import{j as e}from"./index-Bf8pBqTW.js";import{C as s}from"./CodeBlock-YmrWK1Ye.js";import{P as t}from"./PropsTable-FJozHD2d.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const r=[{default:"'aws'",description:"Always the bus (EventBridge). No in-memory transport in a running app; tests use PublisherTestingModule.",name:"adapter",required:!1,type:"'aws'"},{default:"—",description:"The same project the workers app declares.",name:"project",required:!0,type:"string"},{default:"project",description:"Event Source; what trigger.sources filters on.",name:"source",required:!1,type:"string"},{default:"SDK",description:"AWS_REGION or the profile when unset.",name:"aws.region",required:!1,type:"string"},{default:"SDK",description:"The default provider chain when unset.",name:"aws.credentials",required:!1,type:"{ accessKeyId, secretAccessKey }"},{default:"process.env",description:"EVENT_BUS_NAME read through ConfigService, when it comes from a .env file that isn't process.env.",name:"aws.busName",required:!1,type:"string"},{default:"—",description:"A local AWS emulator (nestjs-events local). Signs with the emulator's test keys; a non-local host fails the boot. Unset on AWS.",name:"aws.emulator",required:!1,type:"string"}],i=[{description:"A contract made by defineEvent.",name:"event",required:!0,type:"EventContract"},{description:"A row or entity: only declared fields are sent.",name:"data",required:!0,type:"PublishInput<typeof event>"}],n=[{description:"From the operation's context; system without one.",name:"actor",required:!1,type:"{ kind, user_id, … }"},{description:"Now, by the app's ClockService.",name:"occurred_at",required:!1,type:"Date"},{description:"When the event declares how to derive it.",name:"identifier",required:!1,type:"string"}];function h(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Publisher"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The API's side: fire-and-forget publishing of contracts onto the project bus."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"PublisherModule"}),e.jsx(s,{code:`import { PublisherModule } from '@turystack/nestjs-events/publisher'

@Module({
  imports: [
    PublisherModule.register({ adapter: 'aws', project: 'acme' }),
  ],
})
export class AppModule {}`,filename:"apps/api/src/app.module.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Global: register it once in the app root. Domain packages just inject"," ",e.jsx("code",{children:"PublisherService"}),"."]}),e.jsx(t,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The bus"}),e.jsxs("p",{className:"text-muted-foreground",children:["Not an option. The workers stack owns it, named"," ",e.jsx("code",{children:"<stage>-<project>-bus"}),"."]}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Its name is read from ",e.jsx("code",{children:"EVENT_BUS_NAME"}),". Boot fails when it is unset."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"The stack injects it into the lambdas and writes it to SSM for the API."})]})]}),e.jsx(s,{code:"EVENT_BUS_NAME=dev-acme-bus   # SSM /dev/acme/EVENT_BUS_NAME",filename:"apps/api environment",language:"bash"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"On a developer machine: the local AWS"}),e.jsxs("p",{className:"text-muted-foreground",children:["A running app always publishes to a bus. Locally that is the emulator"," ",e.jsx("code",{children:"nestjs-events local"})," provisioned; there is no in-memory fallback."]}),e.jsx(s,{code:`PublisherModule.registerAsync({
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const localEndpoint = configService.get('AWS_ENDPOINT_URL')

    return {
      aws: {
        busName: configService.get('EVENT_BUS_NAME'),
        ...(localEndpoint && {
          emulator: localEndpoint,
          region: configService.get('AWS_REGION'),
        }),
      },
      project: 'acme',
    }
  },
})`,filename:"apps/api/src/app.module.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The boot fails, naming ",e.jsx("code",{children:"pnpm docker:up"})," and"," ",e.jsx("code",{children:"pnpm infra:local"}),", without ",e.jsx("code",{children:"EVENT_BUS_NAME"})," or when the emulator does not answer for the bus."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"In unit tests: PublisherTestingModule"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"PublisherTestingModule"})," (",e.jsx("code",{children:"/testing"}),") records every publication, in order. It never reaches a bus and never sends one twice. Only a test imports it; nothing in the environment selects it."]}),e.jsx(s,{code:`PublisherTestingModule.register({ project: 'acme' }) // @turystack/nestjs-events/testing

const published = publishedEvents(app)
beforeEach(() => published.clear())

await signUp.execute(input)
expect(published.names()).toEqual(['iam.user_signed_up'])
expect(published.of(UserSignedUp)).toEqual([
  expect.objectContaining({ identifier: eventIdentifier(user.user_id) }),
])`,filename:"sign-up.test.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A unit test proves the call: event, payload, order. The emulator and a deployed stage prove the async path, bus to handler."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"PublisherService"}),e.jsx(s,{code:`import { PublisherService } from '@turystack/nestjs-events/publisher'

publish(event: EventContract, data: PublishInput<typeof event>): void
flush(): Promise<void> // awaits everything in flight`,filename:"publisher-service.d.ts",language:"ts"}),e.jsx(t,{props:i})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsxs("p",{className:"text-muted-foreground",children:["Work, commit the write, then publish. ",e.jsx("code",{children:"publish()"})," returns"," ",e.jsx("code",{children:"void"}),"; delivery failures are logged, never thrown."]}),e.jsx(s,{code:`import { InjectRepository, type Repository } from '@turystack/nestjs-database'
import { PublisherService } from '@turystack/nestjs-events/publisher'
import { OrderCreated } from '@repo/events'

@Injectable()
export class CreateOrderUseCase {
  constructor(
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
    private readonly publisherService: PublisherService,
  ) {}

  async execute(input: CreateOrderInput) {
    const order = await this.orderRepository.insert(input) // the write first, then the event

    this.publisherService.publish(OrderCreated, order)

    return order
  }
}`,filename:"create-order.use-case.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What the publisher fills"}),e.jsx("p",{className:"text-muted-foreground",children:"A field the event requires and the caller leaves out. The payload still carries it; a field passed is never replaced."}),e.jsx(t,{props:n})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Validation"}),e.jsxs("p",{className:"text-muted-foreground",children:[e.jsx("code",{children:"publish()"})," parses ",e.jsx("code",{children:"data"})," synchronously and throws on invalid input, before anything is sent."]}),e.jsx("p",{className:"text-muted-foreground",children:"The values sent are the caller's. The consumer parses them once, so transforms never run twice."}),e.jsxs("p",{className:"text-muted-foreground",children:["An event above the bus limit throws ",e.jsx("code",{children:"EventTooLargeError"})," ","here, before the commit."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["An entry EventBridge refuses (",e.jsx("code",{children:"FailedEntryCount"}),") counts as a failed delivery and is logged."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Inside a transaction: the outbox"}),e.jsxs("p",{className:"text-muted-foreground",children:["Call ",e.jsx("code",{children:"publish()"})," right after the write, inside the transaction. On PostgreSQL the publisher writes the event to"," ",e.jsx("code",{children:"outbox_event"})," in that same transaction, then sends it after the outermost commit."]}),e.jsx(s,{code:`@Transactional()
async execute(input: CancelOrderInput) {
  const saved = await this.orderRepository.update(order)

  // Never wrapped in onAfterCommit: that would publish outside the
  // transaction and skip the outbox.
  this.publisherService.publish(OrderCancelled, {
    identifier: eventIdentifier(saved.order_id, 'cancelled'),
    order_id: saved.order_id,
  })
}`,filename:"cancel-order.use-case.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"A rollback drops the event with the write. A crash after the commit leaves the row unsent, and the relay (every minute) resends it."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["The project writes one line: ",e.jsx("code",{children:"...eventOutboxTables(schema)"})," ","in its schema. Outside a transaction the event is sent at once."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Each row keys on ",e.jsx("code",{children:"outbox_event_id"}),", a prefixed id (",e.jsx("code",{children:"obx_…"}),"). The ",e.jsx("code",{children:"obx"})," prefix is reserved for this table; the event's ",e.jsx("code",{children:"identifier"})," stays derived from the fact."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"flush"}),e.jsx("p",{className:"text-muted-foreground",children:"Awaits every delivery still in flight. App code never calls it."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Serverless.create flushes before the lambda freezes; the service flushes itself on shutdown."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Who consumes an event"}),e.jsx("p",{className:"text-muted-foreground",children:"A workers handler, never a listener in the publishing process. It imports the same contract."}),e.jsx(s,{code:`import { Handler } from '@turystack/nestjs-events/workers'
import { OrderCreated } from '@repo/events'

@Handler('eventbridge-sqs', { event: OrderCreated }, { queue: { /* … */ } })
export class ReserveStockHandler {
  async execute(event: OrderCreated) {
    // …
  }
}`,filename:"apps/workers/src/orders/reserve-stock.handler.ts",language:"ts"})]})]})}export{h as component};
