import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-access/token-service')({
	component: Page,
})

const issueTokensParams = [
	{
		description: 'The authenticated user ID to encode in both tokens.',
		name: 'userId',
		required: true,
		type: 'string',
	},
	{
		description: 'Target workspace; omit for organization-only sessions.',
		name: 'options.workspaceId',
		required: false,
		type: 'string',
	},
	{
		description:
			'The sign-in a session ledger keeps for these tokens; becomes the session_id claim.',
		name: 'options.sessionId',
		required: false,
		type: 'string',
	},
]

const verifyAccessTokenParams = [
	{
		description: 'The access token, without the Bearer prefix.',
		name: 'token',
		required: true,
		type: 'string',
	},
	{
		description:
			'The secret given to AccessModule. The service’s method takes none: it uses the module’s.',
		name: 'secret',
		required: true,
		type: 'string',
	},
]

const verifyRefreshTokenParams = [
	{
		description: 'The refresh token string to verify.',
		name: 'token',
		required: true,
		type: 'string',
	},
]

const tokenPairProps = [
	{
		description: 'The signed JWT access token.',
		name: 'access_token',
		required: true,
		type: 'string',
	},
	{
		description: 'The signed JWT refresh token (contains rt: true flag).',
		name: 'refresh_token',
		required: true,
		type: 'string',
	},
	{
		description: 'Access token TTL in seconds, derived from accessExpiresIn.',
		name: 'expires_in',
		required: true,
		type: 'number',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					AccessTokenService
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					JWT generation and verification, using the secret and expiration
					options from the module configuration.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Signature</h2>
				<CodeBlock
					code={`import { AccessTokenService, verifyAccessToken } from '@turystack/nestjs-access'

// AccessTokenService
issueTokens(userId: string, options?: { workspaceId?: string; sessionId?: string }): Promise<TokenPair>
verifyAccessToken(token: string): Promise<AccessTokenClaims>
verifyRefreshToken(token: string): Promise<{ user_id: string; workspace_id?: string }>

// the same check without the service, outside Nest
verifyAccessToken(token: string, secret: string): Promise<AccessTokenClaims>

type AccessTokenClaims = { user_id: string; session_id?: string; workspace_id?: string }

// tokens are minted for at most one workspace — omit workspaceId for
// organization-only sessions; switching workspaces issues new tokens`}
					filename="access-token.service.d.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Issuing tokens</h2>
				<CodeBlock
					code={`import { Injectable } from '@nestjs/common'
import { AccessTokenService } from '@turystack/nestjs-access'
import type { TokenPair } from '@turystack/nestjs-access'

@Injectable()
export class AuthService {
  constructor(private readonly accessTokenService: AccessTokenService) {}

  // the frontend picks a workspace (or an organization-only session)
  async login(userId: string, workspaceId?: string): Promise<TokenPair> {
    return this.accessTokenService.issueTokens(userId, { workspaceId })
  }
}`}
					filename="auth.service.ts"
					language="ts"
				/>
				<h3 className="font-display font-medium text-lg">Parameters</h3>
				<PropsTable props={issueTokensParams} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Refreshing tokens
				</h2>
				<CodeBlock
					code={`async refresh(refreshToken: string): Promise<TokenPair> {
  const { user_id: userId, workspace_id: workspaceId } = await this.accessTokenService.verifyRefreshToken(refreshToken)
  return this.accessTokenService.issueTokens(userId, { workspaceId })
}`}
					filename="auth.service.ts"
					language="ts"
				/>
				<h3 className="font-display font-medium text-lg">Parameters</h3>
				<PropsTable props={verifyRefreshTokenParams} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Verifying an access token
				</h2>
				<p className="text-muted-foreground">
					verifyAccessToken is the check AuthGuard runs, for code outside a
					request, such as the Lambda authorizer of a WebSocket. It accepts an
					HS256 token signed with the secret, not expired, with a user_id claim.
				</p>
				<CodeBlock
					code={`import { verifyAccessToken } from '@turystack/nestjs-access'

const claims = await verifyAccessToken(token, secret)

// the token is valid; whether its session still stands is the resolver's to answer
const profile = await resolver.resolveProfile(
  claims.user_id,
  claims.workspace_id,
  claims.session_id,
)`}
					filename="outside a request"
					language="ts"
				/>
				<h3 className="font-display font-medium text-lg">Parameters</h3>
				<PropsTable props={verifyAccessTokenParams} />
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A refresh token is refused where an access token is expected. Both
							are signed with the same secret, so the check reads the rt claim:
							a token that carries it never authenticates a route, through
							AuthGuard or here.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Every refusal (malformed, expired, another secret, no user_id, a
							refresh token) is the same AccessUnauthorizedException, which does
							not say why.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							It reads the token alone, so a revoked sign-in still passes until
							the token expires. resolveProfile returns null for one.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">TokenPair</h2>
				<PropsTable props={tokenPairProps} />
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">How it works</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Secret and expiration options come from{' '}
							<code className="font-mono text-sm">AccessModule.register()</code>{' '}
							— no need to pass them on every call
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Both tokens are signed with HS256 using the configured secret
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Both tokens carry{' '}
							<code className="font-mono text-sm">user_id</code>, plus
							workspace_id when the pair was minted for one — the refresh token
							adds an <code className="font-mono text-sm">rt: true</code> flag
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">verifyRefreshToken</code>{' '}
							rejects access tokens (missing rt flag) and tokens signed with a
							different secret
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							<code className="font-mono text-sm">expires_in</code> is parsed
							from the duration string — supports{' '}
							<code className="font-mono text-sm">s</code>,{' '}
							<code className="font-mono text-sm">m</code>,{' '}
							<code className="font-mono text-sm">h</code>,{' '}
							<code className="font-mono text-sm">d</code> units
						</span>
					</li>
				</ul>
			</div>
		</div>
	)
}
