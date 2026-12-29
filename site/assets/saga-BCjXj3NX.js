import{j as e}from"./index-DLPMOQAV.js";import{C as a}from"./CodeBlock-CsJ9h26p.js";import{P as s}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const t=[{description:"Registers a compensation; rollback runs them LIFO.",name:"addCompensation(fn)",type:"(fn: () => Promise<unknown> | unknown) => void"},{description:"Runs compensations LIFO; failures are logged, not fatal.",name:"rollback()",type:"() => Promise<void>"}];function c(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Saga"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Register a compensation for each completed step; on failure, rollback undoes them in reverse order."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Constructor"}),e.jsx(a,{code:"new Saga(name: string, loggerService?: SagaLogger)",filename:"saga.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Methods"}),e.jsx(s,{props:t})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Concurrency"}),e.jsxs("p",{className:"text-muted-foreground",children:["Concurrent ",e.jsx("code",{children:"rollback()"})," calls share one run. Compensations added mid-rollback wait for the next one."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(a,{code:`import { Saga } from '@turystack/saga'

async function createOrderWithPayment(data: CreateOrderDto) {
  const saga = new Saga('CreateOrder')

  try {
    const order = await createOrder(data)
    saga.addCompensation(() => deleteOrder(order.order_id))

    const payment = await chargePayment(order)
    saga.addCompensation(() => refundPayment(payment.payment_id))

    const shipment = await createShipment(order)
    saga.addCompensation(() => cancelShipment(shipment.shipment_id))

    return { order, payment, shipment }
  } catch (error) {
    await saga.rollback()
    throw error
  }
}`,filename:"example.ts",language:"ts"})]})]})}export{c as component};
