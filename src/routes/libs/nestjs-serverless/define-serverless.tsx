import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute(
	'/libs/nestjs-serverless/define-serverless',
)({
	component: Page,
})
const properties = [
	{
		description: 'What every function needs, without the controllers.',
		name: 'module',
		required: true,
		type: 'ServerModule',
	},
	{
		description: 'CORS, locales and the rest of how a request is answered.',
		name: 'server',
		type: 'ServerApplicationOptionsInput',
	},
	{
		default: "'api'",
		description: 'Before every route. Not accepted in server.',
		name: 'globalPrefix',
		type: 'string',
	},
	{
		default: '<audience>-<domain>',
		description: 'Names the function a controller goes to.',
		name: 'group',
		type: '(place: ControllerPlace) => string',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					defineServerless
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Declares how the API is cut: the default export of src/serverless.ts.
				</p>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Options</h2>
				<PropsTable props={properties} />
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					The shared module
				</h2>
				<p className="text-muted-foreground">
					The app’s module without its controllers. The app imports it too, so
					the list exists once.
				</p>
				<CodeBlock
					code={`@Module({
  imports: [
    ConfigModule.register({ schema }),
    DatabaseModule.register(database),
    AccessModule.register(access),
    EventModule,
  ],
})
export class SharedModule {}

@Module({
  controllers: [EventConsoleController],
  imports: [SharedModule],
})
export class AppModule {}`}
					filename="src/shared.module.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					Keep the domains its libraries call: OAuthModule and AccessModule
					build classes of the app when they start.
				</p>
			</div>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Group another way
				</h2>
				<CodeBlock
					code={`export default defineServerless({
  group: ({ folders: [audience] }) => audience ?? 'shared',
  module: SharedModule,
})`}
					filename="src/serverless.ts"
					language="ts"
				/>
				<p className="text-muted-foreground">
					One function per audience: fewer cold starts, more code in each.
				</p>
			</div>
		</div>
	)
}
