import{j as e}from"./index-DDdT-VUl.js";import{A as n}from"./ArchitectureSection-Ck5887UK.js";import"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";import"./PropsTable-BdQzxnXR.js";function o(){return e.jsx(n,{library:"@turystack/nestjs-events",notes:["The handlers section is the same Architecture the infra CLI plans — names per stage included — read from the handlers the process imported.","The AsyncAPI keeps payloads and producers: the events section only lists who consumes."],sections:[{example:`{
  "consumers": [
    "TranslateContentHandler"
  ],
  "id": "i18n.translation_requested"
}`,fields:[{description:"The event name (the EventBridge detail-type)",name:"id",type:"string"},{description:"@Handler classes listening to it",name:"consumers",type:"string[]"}],meta:"allEventsHandlers — handlers of every event",name:"events",recordedBy:"defineEvent"},{example:`{
  "delivery": {
    "batchSize": 10,
    "maxReceive": 4,
    "type": "queue",
    "visibilityTimeoutSeconds": 180
  },
  "domain": "eml",
  "function": {
    "architecture": "arm64",
    "memoryMegabytes": 512,
    "timeoutSeconds": 30
  },
  "id": "SendEmailHandler",
  "kind": "eventbridge-sqs",
  "name": "eml-send-email",
  "names": {
    "local": {
      "dlq": "local-acme-eml-send-email-dlq",
      "function": "local-acme-eml-send-email-fn",
      "logGroup": "/aws/lambda/local-acme-eml-send-email-fn",
      "queue": "local-acme-eml-send-email-q",
      "rule": "local-acme-eml-send-email-rule"
    }
  },
  "slug": "send-email",
  "trigger": {
    "detailTypes": [
      "turystack.messaging.requested"
    ],
    "type": "event"
  }
}`,fields:[{description:"The @Handler class",name:"id",type:"string"},{description:"eventbridge, eventbridge-sqs, schedule, s3, dynamodb-stream",name:"kind",type:"string"},{description:"Events, expression, path or table",name:"trigger",type:"ArchitectureTrigger"},{description:"Queue, async retries or stream",name:"delivery",type:"ArchitectureDelivery"},{description:"Function, queue, DLQ, rule, schedule and log group per stage",name:"names",type:"Record<stage, ArchitectureNames>"}],meta:"bus, project, stages, tables, bucket — by root",name:"handlers",recordedBy:"@Handler + WorkersModule.register"}]})}export{o as component};
