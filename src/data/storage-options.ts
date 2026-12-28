/**
 * The storage options `nestjs-cache`, `nestjs-lock`, `nestjs-rate-limit` and
 * `nestjs-idempotency` share, as the props table of each module page. The four
 * are declared apart, in each library's own `*.types.ts`, with these names.
 */
export function storageOptions(tableName: string) {
	return [
		{
			default: "'dynamodb'",
			description: 'Where it is stored. Redis is chosen by name.',
			name: 'adapter',
			type: "'dynamodb' | 'redis'",
		},
		{
			description: `What the names of the environment start with, <stage>-<project>-: the table is <prefix>${tableName}.`,
			name: 'dynamodb.tablePrefix',
			required: true,
			type: 'string',
		},
		{
			description:
				'The whole name, for a table named another way. In place of tablePrefix, never with it.',
			name: 'dynamodb.tableName',
			type: 'string',
		},
		{
			default: 'SDK',
			description: 'Region of the client the module creates.',
			name: 'dynamodb.region',
			type: 'string',
		},
		{
			description:
				'Endpoint of the client the module creates — a local emulator only.',
			name: 'dynamodb.endpoint',
			type: 'string',
		},
		{
			default: 'created',
			description:
				'A DynamoDBClient of @aws-sdk/client-dynamodb. The module closes the one it creates; yours is yours to close.',
			name: 'dynamodb.client',
			type: 'DynamoDBClient',
		},
		{
			description:
				"The connection URL. Required with adapter: 'redis', and read only then.",
			name: 'redis.url',
			type: 'string',
		},
	]
}

/** The clock option, which `nestjs-idempotency` does not take. */
export const storageClockOption = {
	default: 'Date.now',
	description:
		'The clock, in epoch milliseconds. Every expiry is written and checked with it.',
	name: 'dynamodb.now',
	type: '() => number',
}
