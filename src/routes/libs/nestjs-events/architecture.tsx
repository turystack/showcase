import { createFileRoute } from '@tanstack/react-router'

import { ArchitectureSection } from '@/components/docs/ArchitectureSection'

export const Route = createFileRoute('/libs/nestjs-events/architecture')({
	component: Page,
})

function Page() {
	return (
		<ArchitectureSection
			library="@turystack/nestjs-events"
			notes={[
				'The handlers section is the same Architecture the infra CLI plans — names per stage included — read from the handlers the process imported.',
				'The AsyncAPI keeps payloads and producers: the events section only lists who consumes.',
			]}
			sections={[
				{
					example:
						'{\n  "consumers": [\n    "TranslateContentHandler"\n  ],\n  "id": "i18n.translation_requested"\n}',
					fields: [
						{
							description: 'The event name (the EventBridge detail-type)',
							name: 'id',
							type: 'string',
						},
						{
							description: '@Handler classes listening to it',
							name: 'consumers',
							type: 'string[]',
						},
					],
					meta: 'allEventsHandlers — handlers of every event',
					name: 'events',
					recordedBy: 'defineEvent',
				},
				{
					example:
						'{\n  "delivery": {\n    "batchSize": 10,\n    "maxReceive": 4,\n    "type": "queue",\n    "visibilityTimeoutSeconds": 180\n  },\n  "domain": "eml",\n  "function": {\n    "architecture": "arm64",\n    "memoryMegabytes": 512,\n    "timeoutSeconds": 30\n  },\n  "id": "SendEmailHandler",\n  "kind": "eventbridge-sqs",\n  "name": "eml-send-email",\n  "names": {\n    "local": {\n      "dlq": "local-acme-eml-send-email-dlq",\n      "function": "local-acme-eml-send-email-fn",\n      "logGroup": "/aws/lambda/local-acme-eml-send-email-fn",\n      "queue": "local-acme-eml-send-email-q",\n      "rule": "local-acme-eml-send-email-rule"\n    }\n  },\n  "slug": "send-email",\n  "trigger": {\n    "detailTypes": [\n      "turystack.messaging.requested"\n    ],\n    "type": "event"\n  }\n}',
					fields: [
						{
							description: 'The @Handler class',
							name: 'id',
							type: 'string',
						},
						{
							description:
								'eventbridge, eventbridge-sqs, schedule, s3, dynamodb-stream',
							name: 'kind',
							type: 'string',
						},
						{
							description: 'Events, expression, path or table',
							name: 'trigger',
							type: 'ArchitectureTrigger',
						},
						{
							description: 'Queue, async retries or stream',
							name: 'delivery',
							type: 'ArchitectureDelivery',
						},
						{
							description:
								'Function, queue, DLQ, rule, schedule and log group per stage',
							name: 'names',
							type: 'Record<stage, ArchitectureNames>',
						},
					],
					meta: 'bus, project, stages, tables, bucket — by root',
					name: 'handlers',
					recordedBy: '@Handler + WorkersModule.register',
				},
			]}
		/>
	)
}
