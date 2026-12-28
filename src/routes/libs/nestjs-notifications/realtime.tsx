import { createFileRoute, Link } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/nestjs-notifications/realtime')({
	component: Page,
})

const channels = [
	{
		description:
			'Only that person subscribes. The inbox signal of a queued topic lands here.',
		name: '/user/{user_id}',
		required: false,
		type: 'userRealtimeChannel(user_id)',
	},
	{
		description: 'Whoever the authorizer’s authorizeSubscribe allows.',
		name: '/chat/conversation/{id}',
		required: false,
		type: "realtimeChannel('chat', 'conversation', id)",
	},
]

const publisherOptions = [
	{
		default: 'local outbox',
		description:
			'REALTIME_EVENTS_ENDPOINT: any http:// or https:// URL ending in /event, like an AWS SDK endpoint override. On AWS, https://<id>.appsync-api.<region>.amazonaws.com/event; locally, the emulator’s http://<emulator>:4580/event.',
		name: 'endpoint',
		required: false,
		type: 'string',
	},
	{
		description:
			'REALTIME_EVENTS_NAMESPACES. Set, a channel of any other namespace is refused before the call.',
		name: 'namespaces',
		required: false,
		type: 'string[]',
	},
	{
		default: 'read from the endpoint',
		description:
			'REALTIME_EVENTS_REGION: the signing region. Any other host than AWS’s (an emulator, a custom domain) needs it; the boot fails when neither gives one.',
		name: 'region',
		required: false,
		type: 'string',
	},
	{
		default: 'the AWS SDK chain',
		description: 'The task role on ECS, the function’s role on Lambda.',
		name: 'credentials',
		required: false,
		type: 'AppSyncCredentialsProvider',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Realtime
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					AppSync Events: one Event API with two namespaces, user and chat. The
					API and the workers publish over HTTP signed with IAM; the apps
					subscribe over the WebSocket, checked by a Lambda authorizer.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Channels</h2>
				<p className="text-muted-foreground">
					A channel is the full AppSync path; its first segment is the
					namespace.
				</p>
				<PropsTable props={channels} />
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							At most 5 segments of 50 letters, digits and dashes: the _ of a
							prefixed id is written as - (usr_1 → usr-1), and
							decodeRealtimeSegment turns it back.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							A queued topic with realtime publishes{' '}
							{
								'{ type: "notification.created", topic, category, audience, notification_id, organization_id, workspace_id }'
							}{' '}
							to the person’s channel, never the payload.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Rooms: RealtimeService.publish
				</h2>
				<p className="text-muted-foreground">
					An event that is no notification, such as a new message in a room,
					fire-and-forget like a realtime-only topic.
				</p>
				<CodeBlock
					code={`this.realtimeService.publish(
  realtimeChannel('chat', 'conversation', message.conversation_id),
  { type: 'message.created', conversation_id: message.conversation_id, message_id: message.message_id },
)`}
					filename="a use-case"
					language="ts"
				/>
				<p className="text-muted-foreground text-sm">
					A room’s events carry ids only, never a message’s text: AppSync keeps
					an accepted subscription until the socket closes, so the app reads the
					rest through the API, which checks membership on every read.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The publisher</h2>
				<CodeBlock
					code={`realtime: realtimeOptionsOf({
  REALTIME_EVENTS_ENDPOINT: config.get('REALTIME_EVENTS_ENDPOINT'),
  REALTIME_EVENTS_NAMESPACES: config.get('REALTIME_EVENTS_NAMESPACES'),
  REALTIME_EVENTS_REGION: config.get('REALTIME_EVENTS_REGION'),
}),`}
					filename="forRoot"
					language="ts"
				/>
				<PropsTable props={publisherOptions} />
				<p className="text-muted-foreground text-sm">
					POST {'<endpoint>'} with {'{ channel, events }'}, signed SigV4 for
					appsync in the region. Plain http:// is signed the same way. A failed
					event or another status is a RealtimePublishError. A provider under
					NOTIFICATION_REALTIME_PUBLISHER wins over the option.
				</p>
				<p className="text-muted-foreground text-sm">
					Locally,{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/aws-appsync-events-emulator/connecting-apps"
					>
						@turystack/aws-appsync-events-emulator
					</Link>{' '}
					takes the publish on http://&lt;emulator&gt;:4580/event, with
					REALTIME_EVENTS_REGION=us-east-1.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The authorizer: createRealtimeAuthorizer
				</h2>
				<CodeBlock
					code={`export const handler = createRealtimeAuthorizer({
  verifyToken: async (token) => sessions.verify(token), // { user_id } | null
  authorizeSubscribe: async ({ user_id, namespace, channel }) =>
    namespace === 'chat' && chatRooms.isMember(user_id, decodeRealtimeSegment(channel.split('/')[3])),
  ttlSeconds: 60,
})`}
					filename="apps/workers/src/realtime-authorizer.ts"
					language="ts"
				/>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Connect: authorized when verifyToken names a person (a Bearer
							prefix is dropped).
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Subscribe: in user, only the person’s own /user/{'{user_id}'}; in
							any other namespace, authorizeSubscribe decides (without it,
							refused). A wildcard is always refused.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Publish: always refused. Only the API and the workers publish,
							with IAM.
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							ttlSeconds is how long AppSync reuses an answer: keep it short, a
							member who left a room keeps theirs until it expires.
						</span>
					</li>
				</ul>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					With nestjs-access: createRealtimeAuthorizerHandler
				</h2>
				<p className="text-muted-foreground">
					The app writes only who may enter each room; the token and the
					permissions come from AccessModule.
				</p>
				<CodeBlock
					code={`export const handler = createRealtimeAuthorizerHandler({
  module: RealtimeAuthorizerModule,
  rooms: { 'chat/conversation': ChatRoomAuthorizer }, // /chat/conversation/<id>
})

class ChatRoomAuthorizer implements RealtimeRoomAuthorizer {
  canSubscribe({ id, profile }) {
    return this.chatRooms.isMember(id, profile)
  }
}`}
					filename="apps/workers/src/realtime-authorizer.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
