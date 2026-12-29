import{j as e}from"./index-B-IOMC_S.js";import{C as t}from"./CodeBlock-BrRouT4T.js";import{P as i}from"./PropsTable-C3kAvQ6I.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const s=[{description:"The social provider to verify against.",name:"provider",required:!0,type:"'google' | 'facebook' | 'microsoft' | 'apple'"},{description:"Token from the frontend (ID or access, by provider).",name:"token",required:!0,type:"string"},{description:"The nonce the sign-in started with; Google and Apple.",name:"options.nonce",type:"string"},{description:"The error thrown when the token is refused.",name:"options.refusal",type:"(error: SocialAuthUnauthorizedException) => Error"}],r=[{description:"Discriminant — which provider produced this profile.",name:"provider",required:!0,type:"'google' | 'facebook' | 'microsoft' | 'apple'"},{description:"Unique user identifier from the provider.",name:"id",required:!0,type:"string"},{description:"Display name; `null` for Apple (not in the ID token).",name:"name",required:!0,type:"string | null (apple: null)"},{description:"Email; may be missing or an Apple private relay.",name:"email",required:!0,type:"string | null"},{description:"Picture URL; `null` for Microsoft and Apple.",name:"avatar",required:!0,type:"string | null (microsoft, apple: null)"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"SocialAuthService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Injectable service that verifies an OAuth token via the matching provider adapter and returns a normalized user profile."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Methods"}),e.jsx(t,{code:`import { SocialAuthService, type SocialAuthProvider } from '@turystack/nestjs-social-auth'

resolveIdentity<P extends SocialAuthProvider>(
  provider: P,
  token: string,
  options?: SocialAuthResolveOptionsOf<P>,
): Promise<SocialAuthProfileOf<P>>

// The return type narrows per provider:
// resolveIdentity('apple', token)  → { provider: 'apple'; name: null; avatar: null; ... }
// resolveIdentity('google', token) → { provider: 'google'; name: string | null; avatar: string | null; ... }`,filename:"social-auth-service.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(t,{code:`import { Injectable } from '@nestjs/common'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'
import {
  SocialAuthService,
  type SocialAuthProfile,
  type SocialAuthProvider,
} from '@turystack/nestjs-social-auth'

export type LoginWithSocialInput = {
  provider: SocialAuthProvider
  token: string
}

@Injectable()
export class LoginWithSocialUseCase {
  constructor(
    private readonly socialAuthService: SocialAuthService,
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
    private readonly tokenService: TokenService,
  ) {}

  async execute(input: LoginWithSocialInput) {
    // Invalid, expired, or unconfigured provider → SocialAuthUnauthorizedException
    const profile = await this.socialAuthService.resolveIdentity(
      input.provider,
      input.token,
    )

    const user = await this.userRepository.upsert({
      data: {
        social_id: profile.id,
        name: profile.name,
        email: profile.email,
        avatar_url: profile.avatar,
      },
      target: ['social_id'],
    })

    return this.tokenService.issue(user)
  }
}

// Narrowing via the provider discriminant:
function describe(profile: SocialAuthProfile) {
  if (profile.provider === 'apple') {
    // profile.name and profile.avatar are typed null here
  }
}`,filename:"login-with-social.use-case.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"resolveIdentity parameters"}),e.jsx("p",{className:"text-muted-foreground",children:"Two positional arguments, and the options as a third."}),e.jsx(i,{props:s})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"SocialAuthProfile"}),e.jsxs("p",{className:"text-muted-foreground",children:["One member per ",e.jsx("code",{className:"font-mono text-sm",children:"provider"}),". Fields it never returns are typed"," ",e.jsx("code",{className:"font-mono text-sm",children:"null"}),". For one provider:"," ",e.jsx("code",{className:"font-mono text-sm",children:"SocialAuthProfileOf<P>"}),"."]}),e.jsx(i,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Provider Details"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Google"})," — verifies ID token JWT via Google JWKS. Returns id, name, email, avatar."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Facebook"})," — checks the token is your app's with"," ",e.jsx("code",{className:"font-mono text-sm",children:"debug_token"}),", then reads"," ",e.jsx("code",{className:"font-mono text-sm",children:"/me"}),". Returns id, name, email, avatar."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Microsoft"})," — verifies the ID token via Entra JWKS (audience, tenant issuer). Returns id, name, email. No avatar."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Apple"})," — verifies the ID token via Apple JWKS (issuer, audience). Returns id and email; name comes only at first sign-in."]})]})]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Error Handling"}),e.jsxs("p",{className:"text-muted-foreground",children:["Throws"," ",e.jsx("code",{className:"font-mono text-sm",children:"SocialAuthUnauthorizedException"})," ","(401,"," ",e.jsx("code",{className:"font-mono text-sm",children:"social_auth.unauthorized"}),") on a bad token or provider."]}),e.jsx(t,{code:`import { SocialAuthUnauthorizedException } from '@turystack/nestjs-social-auth'

try {
  const profile = await this.socialAuthService.resolveIdentity(provider, token)
} catch (error) {
  if (error instanceof SocialAuthUnauthorizedException) {
    // Token invalid or provider not configured
  }
}`,filename:"auth.controller.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Linking an identity"}),e.jsx("p",{className:"text-muted-foreground",children:"Where the person is already signed in, a 401 reads as a session that ended. The caller picks the error instead."}),e.jsx(t,{code:`await this.socialAuthService.resolveIdentity(provider, token, {
  refusal: () => new accountExceptions.verificationFailed(),
})`,filename:"link-identity.use-case.ts",language:"ts"})]})]})}export{d as component};
