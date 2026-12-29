import{j as e}from"./index-CTlDq7Xf.js";import{C as s}from"./CodeBlock-Bf8lfgvL.js";import{P as a}from"./PropsTable-BguU5GCV.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const t=[{description:"Logs a debug-level message.",name:"debug",required:!1,type:"(message: LogMessage, metadata?: unknown): void"},{description:"Logs an info-level message.",name:"info",required:!1,type:"(message: LogMessage, metadata?: unknown): void"},{description:"Logs a message (default level).",name:"log",required:!1,type:"(message: LogMessage, metadata?: unknown): void"},{description:"Logs a warn-level message.",name:"warn",required:!1,type:"(message: LogMessage, metadata?: unknown): void"},{description:"Logs an error-level message.",name:"error",required:!1,type:"(message: LogMessage, metadata?: unknown): void"},{description:"Adapter's fatal when it has one, else error.",name:"fatal",required:!1,type:"(message: LogMessage, metadata?: unknown): void"},{description:"Sent to the adapter as debug.",name:"verbose",required:!1,type:"(message: LogMessage, metadata?: unknown): void"}];function g(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"LoggerService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Injectable service that extends NestJS ConsoleLogger. Each line is masked, enriched with context, then sent to the adapter."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Methods"}),e.jsx(s,{code:`debug(message: LogMessage, metadata?: unknown): void

info(message: LogMessage, metadata?: unknown): void

log(message: LogMessage, metadata?: unknown): void

warn(message: LogMessage, metadata?: unknown): void

error(message: LogMessage, metadata?: unknown): void

fatal(message: LogMessage, metadata?: unknown): void

verbose(message: LogMessage, metadata?: unknown): void`,filename:"logger-service.d.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"LogMessage"})," is ",e.jsx("code",{children:"string | Error"}),". An Error logs its message as the text and itself under ",e.jsx("code",{children:"error"}),"."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["An object from Nest's ",e.jsx("code",{children:"Logger"})," is the payload. Its string"," ",e.jsx("code",{children:"message"})," is the text, else its class name."]}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A log call never throws. A payload that cannot be masked is dropped: the line keeps its context and a ",e.jsx("code",{children:"log_error"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`@Injectable()
class OrdersService {
  constructor(private readonly loggerService: LoggerService) {}

  async create(data: CreateOrderDto) {
    this.loggerService.info('Creating order', { data })
  }
}`,filename:"orders.service.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Inject it: a ",e.jsx("code",{children:"new LoggerService()"})," masks the defaults but has no adapter."]})]}),e.jsx("div",{className:"space-y-4",children:e.jsx(a,{props:t})}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"LogMetadata"}),e.jsx("p",{className:"text-muted-foreground",children:"A key-value record type for structured log metadata. Pass as the second argument to any log method."}),e.jsx(s,{code:`interface LogMetadata {
  [key: string]: unknown
}`,filename:"logger.types.d.ts",language:"ts"}),e.jsx(s,{code:"this.logger.info('Order created', { order_id: '123', total: 99.9 })",filename:"orders.service.ts",language:"ts"})]})]})}export{g as component};
