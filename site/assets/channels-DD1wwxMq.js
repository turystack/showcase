import{F as o,j as e}from"./index-BONnMOjz.js";import{C as t}from"./CodeBlock-Bfbn3ig9.js";import{P as l}from"./PropsTable-D_JPZaUX.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";const d=[{default:"unset",description:"Unset or blank: rendered and kept in EmailOutbox (the most recent 1000). Set: SES, or the transport named.",name:"EMAIL_FROM",required:!1,type:"e-mail"},{default:"local",description:"local: kept in WhatsAppOutbox, Meta never called. meta: the Cloud API. kapso: Kapso.",name:"WHATSAPP_DELIVERY",required:!1,type:"WhatsApp"},{default:"local",description:"local: the local push outbox, nothing sent. live: APNs and FCM by the device’s platform.",name:"PUSH_DELIVERY",required:!1,type:"push"},{default:"unset",description:"Unset: the local realtime outbox keeps every event.",name:"REALTIME_EVENTS_ENDPOINT",required:!1,type:"realtime"}],n=[{label:"en",src:"/examples/nestjs-notifications/invite.en.html",subject:"Invitation to Acme Labs"},{label:"pt-BR",src:"/examples/nestjs-notifications/invite.pt-BR.html",subject:"Convite para Acme Labs"}];function u(){const[a,r]=o.useState("en"),i=n.find(s=>s.label===a);return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Channels"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"In-app, e-mail, WhatsApp and push, delivered by the worker once each. Without configuration every channel stays local."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"In-app"}),e.jsxs("p",{className:"text-muted-foreground",children:["With inApp, the worker records one inbox row per fact and person, keyed ","<topic>:<user_id>:<identifier>",": a redelivered fact gets the row already there. The person’s preferences (category × channel) decide each channel; a mandatory topic ignores them. A contact, who has no account, gets no inbox row and no push."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"E-mail: defineEmail"}),e.jsx(t,{code:`import { defineEmail, EmailButton, EmailHeading, EmailStrong, EmailText } from '@turystack/nestjs-notifications/email'

type InviteProperties = { org_name: string; url: string }

export const inviteEmail = defineEmail<InviteProperties>({
  id: 'iam.invite',
  subject: (t, properties) => t('iam.emails.invite.subject', { orgName: properties.org_name }),
  preview: (t, properties) => t('iam.emails.invite.preview', { orgName: properties.org_name }),
  render: (t, properties) => (
    <>
      <EmailHeading>{t('iam.emails.invite.title')}</EmailHeading>
      <EmailText>
        {t.rich('iam.emails.invite.body', {
          orgName: properties.org_name,
          strong: (chunks) => <EmailStrong>{chunks}</EmailStrong>,
        })}
      </EmailText>
      <EmailButton href={properties.url}>{t('iam.emails.invite.cta')}</EmailButton>
    </>
  ),
})`,filename:"domains/iam/src/notifications/emails/invite.email.tsx",language:"tsx"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["render is the body only: email.layout (","{ brand, stage }",") wraps it in the card, the logo, the signature and, off prd, the test banner."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Rendered with the strict t of nestjs-i18n: a missing key fails the render (notifications.render_failed), so a raw key never reaches an inbox."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["Transport: ","{ ses }"," (default), ","{ smtp }"," or ","{ custom }",". SendEmail is not idempotent: a retry may send twice."]})]})]}),e.jsxs("div",{className:"overflow-hidden rounded-lg border border-border",children:[e.jsxs("div",{className:"flex flex-wrap items-center gap-2 border-border border-b bg-muted/40 px-3 py-2",children:[n.map(s=>e.jsx("button",{className:`rounded-md px-2.5 py-1 font-medium text-xs ${s.label===a?"bg-background text-foreground shadow-sm":"text-muted-foreground hover:text-foreground"}`,onClick:()=>r(s.label),type:"button",children:s.label},s.label)),e.jsxs("span",{className:"ml-auto truncate text-muted-foreground text-xs",children:["Subject: ",i?.subject]})]}),e.jsx("iframe",{className:"h-[26rem] w-full bg-white",src:i?.src,title:`Invite email rendered in ${a}`})]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A static snapshot of the lib’s own render, one locale per tab."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"WhatsApp"}),e.jsx("p",{className:"text-muted-foreground",children:"A template message approved in WhatsApp Manager first. The project declares its name, languages and variable values; name and languages usually come per environment."}),e.jsx(t,{code:`import { defineWhatsAppAuthentication } from '@turystack/nestjs-notifications/whatsapp'
import { z } from 'zod'

export const codeWhatsApp = defineWhatsAppAuthentication({
  id: 'iam.code',
  env: {
    name: 'WHATSAPP_OTP_TEMPLATE_NAME',
    languages: 'WHATSAPP_OTP_TEMPLATE_LANGUAGES',
  },
  properties: z.object({ code: z.string() }),
  code: (properties) => properties.code,
})`,filename:"domains/iam/src/notifications/whatsapp/code.whatsapp.ts",language:"ts"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["defineWhatsAppAuthentication is Meta’s authentication category with the copy-code button; defineWhatsApp(","{ id, name, components }",") is any other template."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"The first language is the fallback; the person’s locale picks one by language and region."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"With meta, a template without a name fails the boot naming the variable. Meta deduplicates nothing, so the transport retries only what Meta never took (delivery.retry 'safe')."})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Push"}),e.jsx("p",{className:"text-muted-foreground",children:"The topic’s push function receives the person’s strict t and the payload, renders once per person, then sends to each active device of the apps that show the topic."}),e.jsx(t,{code:`push: {
  ...pushOptionsOf({
    PUSH_DELIVERY: config.get('PUSH_DELIVERY'),
    APNS_KEY_ID: config.get('APNS_KEY_ID'),
    APNS_TEAM_ID: config.get('APNS_TEAM_ID'),
    APNS_PRIVATE_KEY: config.get('APNS_PRIVATE_KEY'),
    APNS_BUNDLE_IDS: config.get('APNS_BUNDLE_IDS'),
    APNS_ENVIRONMENT: config.get('APNS_ENVIRONMENT'),
    FCM_SERVICE_ACCOUNT: config.get('FCM_SERVICE_ACCOUNT'),
  }),
  // An app that shows another audience's topics.
  topicAudiences: { management: 'console' },
},`,filename:"forRoot",language:"ts"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"APNs: HTTP/2 to api.push.apple.com (api.sandbox.push.apple.com with sandbox), an ES256 token from the .p8 key renewed every 50 minutes."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"FCM: HTTP v1 messages:send, with a bearer token from the service account."})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"A token refused for good marks the device (invalidated_at) and does not fail the run; anything else throws PushProviderError and is retried."})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Local mode and outboxes"}),e.jsx("p",{className:"text-muted-foreground",children:"One forRoot serves the stage and the developer machine. Each message is still validated, translated and rendered, then kept."}),e.jsx(l,{props:d}),e.jsx(t,{code:`class EmailOutbox {
  readonly isInMemory: boolean
  messages(): CapturedEmail[]
  messagesTo(address: string): CapturedEmail[]
  subscribe(listener: (message: CapturedEmail) => void | Promise<void>): () => void
  clear(): void
}

class WhatsAppOutbox {
  readonly isInMemory: boolean
  messages(): CapturedWhatsApp[]
  messagesTo(number: string): CapturedWhatsApp[] // compared by digits
  subscribe(listener: (message: CapturedWhatsApp) => void | Promise<void>): () => void
  clear(): void
}`,filename:"@turystack/nestjs-notifications/email · /whatsapp",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"On the local AWS emulator the WhatsApp local inbox also files each message on the emulator’s SES, where the test inbox of nestjs-testing reads it like an e-mail. printInMemoryMessages prints what was kept to stdout."})]})]})}export{u as component};
