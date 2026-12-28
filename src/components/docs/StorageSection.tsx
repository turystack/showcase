import { Children, type ReactNode } from 'react'

import { CodeBlock } from '@/components/docs/CodeBlock'

type StorageSectionProps = {
	/** Folder of the library: `nestjs-lock`. */
	library: string
	/** Name of the table past `<stage>-<project>-`: `lock`. */
	table: string
	/** What `/table` exports: the definition and the function that names it. */
	definition: {
		constant: string
		resolver: string
		/** Name of the resource in the example: `Lock`. */
		resource: string
	}
	/** The lines of the shape past the TTL: what one item holds. */
	item: string
	/** What the role is allowed on the table. */
	permissions: ReactNode
	/** What every key starts with on Redis. */
	redisPrefix: string
	children?: ReactNode
}

export function StorageBullets({ items }: { items: ReactNode[] }) {
	return (
		<ul className="space-y-2 text-muted-foreground">
			{Children.map(items, (item) => (
				<li className="flex items-start gap-2">
					<span className="mt-1 text-lib">→</span>
					<span>{item}</span>
				</li>
			))}
		</ul>
	)
}

/**
 * The DynamoDB table of a library that keeps one of its own: its shape, who
 * creates it and what happens when it is missing.
 */
export function StorageSection({
	children,
	definition: { constant, resolver, resource },
	item,
	library,
	permissions,
	redisPrefix,
	table,
}: StorageSectionProps) {
	return (
		<>
			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">The table</h2>
				<p className="text-muted-foreground">
					<code>&lt;stage&gt;-&lt;project&gt;-{table}</code>, the library's own.
					No other library reads or writes it, and no table is shared.
				</p>
				<CodeBlock
					code={`Partition key   pk (S), no sort key
Billing         on-demand
TTL attribute   expires_at (N, epoch seconds)
${item}`}
					filename={`dev-acme-${table}`}
					language="text"
				/>
				{children}
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Creating it</h2>
				<p className="text-muted-foreground">
					The infrastructure reads the definition from{' '}
					<code>@turystack/{library}/table</code>, an entry that loads neither
					Nest nor the AWS SDK.
				</p>
				<CodeBlock
					code={`import { ${constant}, ${resolver} } from '@turystack/${library}/table'

new aws.dynamodb.Table('${resource}', {
  attributes: [{ name: ${constant}.partitionKey, type: 'S' }],
  billingMode: ${constant}.billingMode,
  hashKey: ${constant}.partitionKey,
  name: ${resolver}(\`\${stage}-\${project}-\`), // dev-acme-${table}
  ttl: { attributeName: ${constant}.ttlAttribute, enabled: true },
})`}
					filename="infra"
					language="ts"
				/>
				<StorageBullets
					items={[
						'At boot the module reads one key of the table. When it is missing, the application does not start, and the error has the two aws dynamodb commands that create it',
						<>The role needs {permissions}. Nothing here queries or scans</>,
						<>
							On Redis, which has no tables, every key is under{' '}
							<code>{redisPrefix}</code>
						</>,
					]}
				/>
			</div>
		</>
	)
}
