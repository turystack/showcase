import{j as e}from"./index-Bf8pBqTW.js";import{C as s}from"./CodeBlock-YmrWK1Ye.js";import"./highlight-NryM24wW.js";import"./copy-DjfnNrqL.js";const a=["One global I18nService, typed app-wide by augmentation","resolve takes a stored locale or an Accept-Language value","t translates one key in one call; get returns the t for many","Both share use-intl's t, built once per locale and cached","Wrong key or param fails tsc; a strict t throws at runtime","Each locale checked against the fallback: keys, ICU, args","Bad options or drifted messages fail the boot","Translates emails only: errors stay codes"];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/nestjs-i18n"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Server-side translations over use-intl, for what the backend sends to a person."})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx(s,{tabs:[{code:"pnpm add @turystack/nestjs-i18n @turystack/i18n @turystack/exceptions use-intl react",label:"pnpm"},{code:"npm install @turystack/nestjs-i18n @turystack/i18n @turystack/exceptions use-intl react",label:"npm"},{code:"yarn add @turystack/nestjs-i18n @turystack/i18n @turystack/exceptions use-intl react",label:"yarn"},{code:"bun add @turystack/nestjs-i18n @turystack/i18n @turystack/exceptions use-intl react",label:"bun"}]}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"react is a peer because use-intl/core imports it at runtime, even on a server that renders nothing."})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:a.map(t=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:t})]},t))})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Quick usage"}),e.jsx("p",{className:"text-muted-foreground",children:"Register once in the app root, with every locale's messages: a server bundles them all."}),e.jsx(s,{code:`import { Module } from '@nestjs/common'
import { I18nModule } from '@turystack/nestjs-i18n'

import en from '@/i18n/en/index.js'
import { baseLocale, locales } from '@/i18n/index.js'
import ptBr from '@/i18n/pt-br/index.js'

@Module({
  imports: [
    I18nModule.forRoot({
      locales,
      fallback: baseLocale,
      messages: { en, 'pt-br': ptBr },
    }),
  ],
})
export class AppModule {}`,filename:"src/app.module.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Register the base locale's type once; I18nService is typed everywhere."}),e.jsx(s,{code:`import type { Messages } from '@/i18n/index.js'

declare module '@turystack/nestjs-i18n' {
  interface I18nRegistry {
    messages: Messages
  }
}`,filename:"src/i18n/nestjs-i18n.d.ts",language:"ts"}),e.jsx(s,{code:`import { Injectable } from '@nestjs/common'
import { I18nService } from '@turystack/nestjs-i18n'

@Injectable()
export class SendWelcomeEmail {
  constructor(private readonly i18nService: I18nService) {}

  async execute(user: User) {
    // 'pt-BR' → 'pt-br'; strict: a missing key throws, never sent raw
    return this.i18nService.strict(user.locale, 'iam.welcome.subject', {
      name: user.name,
    })
  }
}`,filename:"src/domains/iam/use-cases/send-welcome-email.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"For several keys, get the t once and call it per key: the same cached t."}),e.jsx(s,{code:`const t = await this.i18n.get(user.locale, { strict: true })

const subject = t('iam.invite.subject', { inviter, organization })
const cta = t('iam.invite.cta')`,filename:"src/domains/iam/use-cases/send-invite-email.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Scope"}),e.jsx("p",{className:"text-muted-foreground",children:"An error leaves the API as its code; the client translates it. The backend translates only what it sends: emails."})]})]})}export{l as component};
