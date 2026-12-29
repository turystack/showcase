const e={commands:`pnpm native-molda generate                     # reads ./native-molda.config.ts
pnpm native-molda generate --config other.ts   # or the file given
pnpm native-molda check                        # exits 1 when a generated file is out of date; writes nothing`,configuration:`// native-molda.config.ts
import { defineConfig } from '@turystack/native-molda'
import { pluginKotlin } from '@turystack/native-molda/kotlin'
import { pluginSwift } from '@turystack/native-molda/swift'

export default defineConfig({
  input: { path: '../../apps/api/openapi/customer.json' },
  output: { path: './generated', clean: true },
  plugins: [
    pluginSwift({ module: 'CustomerApi', facade: 'CustomerClient', output: 'ios/Sources' }),
    pluginKotlin({ packageName: 'com.acme.customer.api', facade: 'CustomerClient', output: 'android/src/main/kotlin' }),
  ],
})`,gates:`pnpm typecheck                                   # tsc --noEmit
pnpm check                                       # Biome
./node_modules/.bin/vitest run <file>.test.ts    # the TypeScript tests, by path (root: src)
pnpm build
(cd runtime/swift && swift test)                 # the Swift runtime, with conformance/*.json
(cd runtime/kotlin && ./gradlew test)            # the Kotlin runtime, with the same cases
node e2e/swift/run.mjs                           # every fixture generated, built and tested in Swift
node e2e/swift/run.mjs --format                  # the same, every module through swift-format first
node e2e/kotlin/run.mjs                          # the same in Kotlin
node e2e/kotlin/run.mjs --format                 # the same, every package through ktlint first
node e2e/parity/run.mjs                          # the two surfaces equal: names, wire names, types
node e2e/cli/run.mjs                             # the built CLI, from dist, on a real config (after pnpm build)
node e2e/native-i18n/run.mjs                     # nativeI18n: EdgeCases against native-i18n, on an iOS simulator and the JVM`,gradle:`// settings.gradle.kts
includeBuild("node_modules/@turystack/native-molda/runtime/kotlin")

// build.gradle.kts of the module
plugins {
    id("org.jetbrains.kotlin.plugin.serialization") version "2.1.21"
}

kotlin.sourceSets.named("main") { kotlin.srcDir("generated/android/src/main/kotlin") }

dependencies {
    implementation("com.turystack.molda:molda-runtime:0.1.0")
    implementation("com.turystack.molda:molda-query:0.1.0")
    implementation("io.ktor:ktor-client-okhttp:3.1.3")
}`,installation:"pnpm add -D @turystack/native-molda",kotlinCall:`val page = api.order.listOrders(status = ListOrdersStatus.Open)
val orders: List<Order> = page.data`,kotlinClient:`val api = EdgeCasesApi(
    ClientConfiguration(
        baseUrl = EdgeCasesApi.servers.first(),
        middlewares = listOf(
            BearerAuthMiddleware(token = { session.accessToken() }, refresh = { session.refresh() }),
            LocaleMiddleware { "pt-BR" },
        ),
    ),
)`,kotlinErrors:`val input = OrderInput(total = Money(BigDecimal("19.90"), "BRL"), lines = listOf(OrderInputLines(sku = "A-1")))
return try {
    val order = api.order.createOrder(input)
    "placed \${order.orderId}"
} catch (exception: ApiException) {
    when (CreateOrderErrorCode.of(exception)) {
        CreateOrderErrorCode.OrderLimitReached -> "limit reached: \${exception.message}"
        CreateOrderErrorCode.OrderInvalidTotal -> "check the total"
        is CreateOrderErrorCode.Unknown -> "a code this build does not know: \${exception.code}"
        else -> throw exception
    }
}`,kotlinFormFields:`val input = OrderInput(total = Money(BigDecimal("10"), "R$"), lines = emptyList())
val step = Validation.safeParse(input, only = listOf("lines"))                // this step's fields only: passes
val currency = Validation.safeParse(input).issuesFor("total.currency")        // what the field shows
val messages = currency.map { words(it.messageKey) }                          // "too_small" → react-i18n's words`,kotlinLabels:`val words: (String) -> String? = { catalogue[it] }       // the app's own words, by key
val badge = order.status.label(words)                     // "order.enums.OrderStatus.shipped" → "Enviado"
val options = OrderStatus.options(including = order.status).map { SelectOption(id = it.id, label = it.label(words)) }
val picked = OrderStatus.fromOptionId(selectedId)         // the Select's value back as the enum`,kotlinLogging:`val logged = EdgeCasesApi(
    ClientConfiguration(
        baseUrl = EdgeCasesApi.servers.first(),
        middlewares = listOf(RequestIdMiddleware(), LoggingMiddleware { record -> report(record.line) }),   // GET /uploads/{attachment_id}/content 200 12 ms request-id=…
    ),
)`,kotlinOfflineCache:`val queryClient = QueryClient(
    applicationScope,
    persistence = QueryPersistence(FileQueryCacheStore(cacheFile), buster = "build-42") { key ->
        key.path.firstOrNull() == "order"   // the reads that may go to disk, named by the app
    },
)
queryClient.restorePersisted()                           // at start: the last answers, stale until fetched again
for (line in queryClient.inspect().lines) report(line)   // order/listOrders?status=open success observers=1 fresh persisted`,kotlinOpenEnum:`return when (val status = order.status) {
    OrderStatus.Draft, OrderStatus.Placed -> "in progress"
    OrderStatus.Shipped -> "on its way"
    is OrderStatus.Unknown -> "\${status.raw}, shown as \${status.resolved().raw}"
}`,kotlinPatch:"// `note` becomes null, `priority` 3, `total` is left as it is (absent is never written).\nval body = UpdateOrderBody(note = Field.Null, priority = Field.Value(Priority.Value3))\nval order = api.order.updateOrder(orderId, body)",kotlinProfileScreen:"val profile = remember { model.queryClient.query(model.api.profile.getCustomerProfileQuery()) }\n// The generated default refetches the `profile` reads once the change lands.\nval save = remember { model.queryClient.mutation(model.api.profile.patchCustomerProfileMutation()) }",kotlinServerState:`val orders = queryClient.infiniteQuery(api.order.listOrdersInfiniteQuery(status = ListOrdersStatus.Open))   // pages through next_cursor
val createOrder = queryClient.mutation(api.order.createOrderMutation())                                    // refetches the order reads`,kotlinValidation:`val input = OrderInput(total = Money(BigDecimal("10"), "R$"), lines = emptyList())
return when (val result = Validation.safeParse(input)) {
    is ValidationResult.Success -> emptyList()
    // [ValidationIssue(path=[total, currency], code=too_small, params={minimum=3, …})]
    is ValidationResult.Failure -> result.issues
}`,kotlinWords:`TuryWords.register("pt-BR", mapOf("order.enums.OrderStatus.shipped" to "Enviado"))         // the app's words, once
val badge = order.status.label                                                             // "Enviado"; an unknown value: "Outro"
val messages = Validation.safeParse(input).issuesFor("total.currency").map { it.message }  // ["Curto ou pequeno demais"]`,swiftCall:`let page = try await api.order.listOrders(status: .open)
let orders: [Order] = page.data`,swiftClient:`let api = EdgeCasesApi(configuration: ClientConfiguration(
    baseURL: URL(string: EdgeCasesApi.servers[0])!,
    middlewares: [BearerAuthMiddleware(provider: session), LocaleMiddleware { "pt-BR" }]
))`,swiftErrors:`let input = OrderInput(total: Money(amount: Decimal(string: "19.90")!, currency: "BRL"), lines: [OrderInputLines(sku: "A-1")])
do {
    let order = try await api.order.createOrder(body: input)
    return "placed \\(order.orderId)"
} catch let MoldaError.api(error) where error.code == "order.limit_reached" {
    return "limit reached: \\(error.message)"
} catch {
    switch CreateOrderErrorCode(error) {
    case .orderInvalidTotal: return "check the total"
    case .unknown(let code): return "a code this build does not know: \\(code)"
    default: throw error
    }
}`,swiftFormFields:`let input = OrderInput(total: Money(amount: 10, currency: "R$"), lines: [])
let step = Validation.safeParse(input, only: ["lines"])                       // this step's fields only: passes
let currency = Validation.safeParse(input).issues(for: "total.currency")      // what the field shows
let messages = currency.map { words($0.messageKey) }                          // "too_small" → react-i18n's words`,swiftLabels:`let words: (String) -> String? = { catalogue[$0] }        // the app's own words, by key
let badge = order.status.label(words)                      // "order.enums.OrderStatus.shipped" → "Enviado"
let options = OrderStatus.options(including: order.status).map { TurySelectOption(id: $0.id, label: $0.label(words)) }
let picked = OrderStatus(optionId: selectedId)             // the Select's value back as the enum`,swiftLogging:`let logged = EdgeCasesApi(configuration: ClientConfiguration(
    baseURL: URL(string: EdgeCasesApi.servers[0])!,
    middlewares: [RequestIdMiddleware(), LoggingMiddleware { record in report(record.line) }]   // GET /uploads/{attachment_id}/content 200 12 ms request-id=…
))`,swiftOfflineCache:`let queryClient = QueryClient(persistence: QueryPersistence(
    store: FileQueryCacheStore(url: cacheFile),
    buster: "build-42",
    shouldPersist: { key in key.path.first == "order" }   // the reads that may go to disk, named by the app
))
await queryClient.restorePersisted()                       // at start: the last answers, stale until fetched again
for line in queryClient.inspect().lines { report(line) }   // order/listOrders?status=open success observers=1 fresh persisted`,swiftOpenEnum:`switch order.status {
case .draft, .placed: return "in progress"
case .shipped: return "on its way"
case .unknown(let raw): return "\\(raw), shown as \\(order.status.resolved)"
}`,swiftPackage:`dependencies: [
    .package(path: "node_modules/@turystack/native-molda/runtime/swift"),
],
targets: [
    .target(
        name: "CustomerApi",
        dependencies: [
            .product(name: "MoldaRuntime", package: "swift"),
            .product(name: "MoldaQuery", package: "swift"),
        ],
        path: "generated/ios/Sources/CustomerApi"
    ),
]`,swiftPatch:"// `note` becomes null, `priority` 3, `total` is left as it is (absent is never written).\nlet body = UpdateOrderBody(note: .null, priority: .value(.value3))\nlet order = try await api.order.updateOrder(orderId: orderId, body: body)",swiftProfileScreen:"_profile = State(initialValue: model.queryClient.query(model.api.profile.getCustomerProfileQuery()))\n// The generated default refetches the `profile` reads once the change lands.\n_save = State(initialValue: model.queryClient.mutation(model.api.profile.patchCustomerProfileMutation()))",swiftServerState:`let orders = queryClient.infiniteQuery(api.order.listOrdersInfiniteQuery(status: .open))   // pages through next_cursor
let createOrder = queryClient.mutation(api.order.createOrderMutation())                   // refetches the order reads`,swiftValidation:`let input = OrderInput(total: Money(amount: 10, currency: "R$"), lines: [])
switch Validation.safeParse(input) {
case .success:
    return []
case .failure(let issues):
    // [ValidationIssue(path: ["total", "currency"], code: "too_small", params: ["minimum": "3", …])]
    return issues
}`,swiftWords:`TuryWords.register(["order.enums.OrderStatus.shipped": "Enviado"], localization: "pt-BR")   // the app's words, once
let badge = order.status.label                                                              // "Enviado"; an unknown value: "Outro"
let messages = Validation.safeParse(input).issues(for: "total.currency").map(\\.message)    // ["Curto ou pequeno demais"]`};export{e as m};
