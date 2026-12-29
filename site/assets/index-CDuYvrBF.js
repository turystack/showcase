import{j as s}from"./index-DDdT-VUl.js";import{C as e}from"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";function l(){return s.jsxs("div",{className:"space-y-10",children:[s.jsxs("div",{children:[s.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/nestjs-social-auth"}),s.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Social OAuth for NestJS: verifies Google, Facebook, Microsoft, and Apple tokens and returns a normalized user profile — or throws 401."})]}),s.jsxs("div",{className:"space-y-3",children:[s.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),s.jsx(e,{tabs:[{code:"npm install @turystack/nestjs-social-auth",label:"npm"},{code:"pnpm add @turystack/nestjs-social-auth",label:"pnpm"},{code:"yarn add @turystack/nestjs-social-auth",label:"yarn"},{code:"bun add @turystack/nestjs-social-auth",label:"bun"}]})]}),s.jsxs("div",{className:"space-y-3",children:[s.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),s.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[s.jsxs("li",{className:"flex items-start gap-2",children:[s.jsx("span",{className:"mt-1 text-lib",children:"→"}),s.jsx("span",{children:"Verify OAuth tokens from Google, Facebook, Microsoft, and Apple"})]}),s.jsxs("li",{className:"flex items-start gap-2",children:[s.jsx("span",{className:"mt-1 text-lib",children:"→"}),s.jsxs("span",{children:["Normalized profile output:"," ",s.jsx("code",{className:"font-mono text-sm",children:"{ provider, id, name, email, avatar }"})," ","— a union discriminated by ",s.jsx("code",{children:"provider"})]})]}),s.jsxs("li",{className:"flex items-start gap-2",children:[s.jsx("span",{className:"mt-1 text-lib",children:"→"}),s.jsxs("span",{children:["JWT-based verification for Google, Microsoft, and Apple via"," ",s.jsx("code",{className:"font-mono text-sm",children:"jose"})," — no provider-specific SDKs"]})]}),s.jsxs("li",{className:"flex items-start gap-2",children:[s.jsx("span",{className:"mt-1 text-lib",children:"→"}),s.jsxs("span",{children:["Every token checked against your app: audience for JWTs,"," ",s.jsx("code",{className:"font-mono text-sm",children:"debug_token"})," for Facebook"]})]}),s.jsxs("li",{className:"flex items-start gap-2",children:[s.jsx("span",{className:"mt-1 text-lib",children:"→"}),s.jsx("span",{children:"Only instantiates adapters for configured providers — no unused connections"})]}),s.jsxs("li",{className:"flex items-start gap-2",children:[s.jsx("span",{className:"mt-1 text-lib",children:"→"}),s.jsxs("span",{children:["Registration by plain options object or by a"," ",s.jsx("code",{className:"font-mono text-sm",children:"(config) => options"})," ","factory"]})]})]})]}),s.jsxs("div",{className:"space-y-3",children:[s.jsx("h2",{className:"font-display font-semibold text-xl",children:"Quick Usage"}),s.jsx(e,{code:`import { ConfigModule } from '@turystack/nestjs-config'
import { SocialAuthModule } from '@turystack/nestjs-social-auth'
import { configSchema } from './config.schema'

@Module({
  imports: [
    ConfigModule.register({ schema: configSchema }),
    SocialAuthModule.register((config) => ({
      google: { clientId: config.get('GOOGLE_CLIENT_ID') },
      facebook: {
        appId: config.get('FACEBOOK_APP_ID'),
        appSecret: config.get('FACEBOOK_APP_SECRET'),
      },
      apple: { clientId: config.get('APPLE_CLIENT_ID') },
    })),
  ],
})
export class AppModule {}`,filename:"app.module.ts",language:"ts"})]})]})}export{l as component};
