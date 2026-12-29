import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-social-auth/social-auth-service',
)({
	component: Page,
})

const inputProps = [
	{
		description: 'The social provider to verify against.',
		name: 'provider',
		required: true,
		type: "'google' | 'facebook' | 'microsoft' | 'apple'",
	},
	{
		description: 'Token from the frontend (ID or access, by provider).',
		name: 'token',
		required: true,
		type: 'string',
	},
	{
		description: 'The nonce the sign-in started with; Google and Apple.',
		name: 'options.nonce',
		type: 'string',
	},
	{
		description: 'The error thrown when the token is refused.',
		name: 'options.refusal',
		type: '(error: SocialAuthUnauthorizedException) => Error',
	},
]

const profileProps = [
	{
		description: 'Discriminant — which provider produced this profile.',
		name: 'provider',
		required: true,
		type: "'google' | 'facebook' | 'microsoft' | 'apple'",
	},
	{
		description: 'Unique user identifier from the provider.',
		name: 'id',
		required: true,
		type: 'string',
	},
	{
		description: 'Display name; `null` for Apple (not in the ID token).',
		name: 'name',
		required: true,
		type: 'string | null (apple: null)',
	},
	{
		description: 'Email; may be missing or an Apple private relay.',
		name: 'email',
		required: true,
		type: 'string | null',
	},
	{
		description: 'Picture URL; `null` for Microsoft and Apple.',
		name: 'avatar',
		required: true,
		type: 'string | null (microsoft, apple: null)',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					SocialAuthService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Injectable service that verifies an OAuth token via the matching
					provider adapter and returns a normalized user profile.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Methods</h2>
				<CodeBlock
					code={`import { SocialAuthService, type SocialAuthProvider } from '@turystack/nestjs-social-auth'

resolveIdentity<P extends SocialAuthProvider>(
  provider: P,
  token: string,
  options?: SocialAuthResolveOptionsOf<P>,
): Promise<SocialAuthProfileOf<P>>

// The return type narrows per provider:
// resolveIdentity('apple', token)  → { provider: 'apple'; name: null; avatar: null; ... }
// resolveIdentity('google', token) → { provider: 'google'; name: string | null; avatar: string | null; ... }`}
					filename="social-auth-service.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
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
}`}
					filename="login-with-social.use-case.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					resolveIdentity parameters
				</h2>
				<p className="text-muted-foreground">
					Two positional arguments, and the options as a third.
				</p>
				<PropsTable props={inputProps} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					SocialAuthProfile
				</h2>
				<p className="text-muted-foreground">
					One member per <code className="font-mono text-sm">provider</code>.
					Fields it never returns are typed{' '}
					<code className="font-mono text-sm">null</code>. For one provider:{' '}
					<code className="font-mono text-sm">
						SocialAuthProfileOf&lt;P&gt;
					</code>
					.
				</p>
				<PropsTable props={profileProps} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Provider Details</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<strong>Google</strong> — verifies ID token JWT via Google JWKS.
							Returns id, name, email, avatar.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<strong>Facebook</strong> — checks the token is your app's with{' '}
							<code className="font-mono text-sm">debug_token</code>, then reads{' '}
							<code className="font-mono text-sm">/me</code>. Returns id, name,
							email, avatar.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<strong>Microsoft</strong> — verifies the ID token via Entra JWKS
							(audience, tenant issuer). Returns id, name, email. No avatar.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<strong>Apple</strong> — verifies the ID token via Apple JWKS
							(issuer, audience). Returns id and email; name comes only at first
							sign-in.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Error Handling</h2>
				<p className="text-muted-foreground">
					Throws{' '}
					<code className="font-mono text-sm">
						SocialAuthUnauthorizedException
					</code>{' '}
					(401,{' '}
					<code className="font-mono text-sm">social_auth.unauthorized</code>)
					on a bad token or provider.
				</p>
				<CodeBlock
					code={`import { SocialAuthUnauthorizedException } from '@turystack/nestjs-social-auth'

try {
  const profile = await this.socialAuthService.resolveIdentity(provider, token)
} catch (error) {
  if (error instanceof SocialAuthUnauthorizedException) {
    // Token invalid or provider not configured
  }
}`}
					filename="auth.controller.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Linking an identity
				</h2>
				<p className="text-muted-foreground">
					Where the person is already signed in, a 401 reads as a session that
					ended. The caller picks the error instead.
				</p>
				<CodeBlock
					code={`await this.socialAuthService.resolveIdentity(provider, token, {
  refusal: () => new accountExceptions.verificationFailed(),
})`}
					filename="link-identity.use-case.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
