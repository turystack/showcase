import {
	componentGroups as nativeComponentGroups,
	components as nativeComponents,
} from '@turystack/native-ui/contract'

import type { SidebarSection } from '@/components/docs/DocsSidebar'
import { categories, libraries } from '@/data/libraries'
import { nativeAudiences } from '@/data/native-ui-audiences'
import { reactHookGroups } from '@/data/react-hooks-docs'
import { audiences } from '@/data/react-ui-audiences'
import { componentGroups } from '@/data/react-ui-components'
import { hookGroups } from '@/data/react-ui-hooks'

export type SearchItem = {
	label: string
	to: string
	library: string
	section: string
}

export const uiSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/react-ui',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Overview',
				to: '/libs/react-ui/audiences',
			},
			...audiences.map((audience) => ({
				label: audience.title,
				to: audience.to,
			})),
		],
		title: 'Audiences',
	},
	{
		items: [
			{
				label: 'Overview',
				to: '/libs/react-ui/components',
			},
		],
		subsections: componentGroups.map((group) => ({
			items: group.components.map((component) => ({
				label: component.name,
				to: `/libs/react-ui/components/${component.slug}`,
			})),
			title: group.title,
		})),
		title: 'Components',
	},
	{
		items: [
			{
				label: 'Overview',
				to: '/libs/react-ui/hooks',
			},
		],
		subsections: hookGroups.map((group) => ({
			items: group.hooks.map((hook) => ({
				label: hook.name,
				to: `/libs/react-ui/hooks/${hook.slug}`,
			})),
			title: group.title,
		})),
		title: 'Hooks',
	},
]

export const entitySections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/entity',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Entity',
				to: '/libs/entity/entity',
			},
		],
		title: 'Utilities',
	},
]

export const exceptionsSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/exceptions',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Exceptions',
				to: '/libs/exceptions/exceptions',
			},
		],
		title: 'Utilities',
	},
]

export const sagaSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/saga',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Saga',
				to: '/libs/saga/saga',
			},
		],
		title: 'Utilities',
	},
]

export const nestjsConfigSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-config',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'ConfigModule',
				to: '/libs/nestjs-config/config-module',
			},
			{
				label: 'ConfigService',
				to: '/libs/nestjs-config/config-service',
			},
			{
				label: 'readEnvironment',
				to: '/libs/nestjs-config/read-environment',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'Schema & Typing',
				to: '/libs/nestjs-config/schema-and-typing',
			},
			{
				label: 'Env catalog',
				to: '/libs/nestjs-config/env-catalog',
			},
		],
		title: 'Typing',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/nestjs-config/architecture',
			},
		],
		title: 'Architecture',
	},
]

export const nestjsCacheSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-cache',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'CacheModule',
				to: '/libs/nestjs-cache/cache-module',
			},
			{
				label: 'CacheService',
				to: '/libs/nestjs-cache/cache-service',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'Cache.Get',
				to: '/libs/nestjs-cache/cache-get',
			},
			{
				label: 'Cache.Delete',
				to: '/libs/nestjs-cache/cache-delete',
			},
			{
				label: 'Cache.DeleteGroups',
				to: '/libs/nestjs-cache/cache-delete-groups',
			},
		],
		title: 'Decorators',
	},
	{
		items: [
			{
				label: 'Storage',
				to: '/libs/nestjs-cache/storage',
			},
		],
		title: 'Storage',
	},
]

export const nestjsContextSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-context',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'ContextModule',
				to: '/libs/nestjs-context/context-module',
			},
			{
				label: 'ContextService',
				to: '/libs/nestjs-context/context-service',
			},
			{
				label: 'Reader',
				to: '/libs/nestjs-context/reader',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'WithContext',
				to: '/libs/nestjs-context/with-context',
			},
		],
		title: 'Decorators',
	},
	{
		items: [
			{
				label: 'Testing',
				to: '/libs/nestjs-context/testing',
			},
		],
		title: 'Reference',
	},
]

export const nestjsIdempotencySections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-idempotency',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'IdempotencyModule',
				to: '/libs/nestjs-idempotency/idempotency-module',
			},
			{
				label: 'IdempotencyService',
				to: '/libs/nestjs-idempotency/idempotency-service',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'Idempotent',
				to: '/libs/nestjs-idempotency/idempotent-decorator',
			},
		],
		title: 'Decorators',
	},
	{
		items: [
			{
				label: 'Stores',
				to: '/libs/nestjs-idempotency/stores',
			},
			{
				label: 'Event deduplication',
				to: '/libs/nestjs-idempotency/event-deduplication',
			},
		],
		title: 'Storage',
	},
]

export const nestjsResilienceSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-resilience',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Timeout',
				to: '/libs/nestjs-resilience/timeout',
			},
			{
				label: 'Retry',
				to: '/libs/nestjs-resilience/retry',
			},
			{
				label: 'CircuitBreaker',
				to: '/libs/nestjs-resilience/circuit-breaker',
			},
		],
		title: 'Decorators',
	},
]

export const nestjsHttpSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-http',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'HttpModule',
				to: '/libs/nestjs-http/http-module',
			},
			{
				label: 'HttpClient',
				to: '/libs/nestjs-http/http-client',
			},
			{
				label: 'Retry and idempotency',
				to: '/libs/nestjs-http/retry',
			},
			{
				label: 'Streaming a body',
				to: '/libs/nestjs-http/stream',
			},
			{
				label: 'Absolute URLs',
				to: '/libs/nestjs-http/absolute-urls',
			},
		],
		title: 'API',
	},
	{
		items: [
			{
				label: 'Errors',
				to: '/libs/nestjs-http/errors',
			},
			{
				label: 'Logs and metrics',
				to: '/libs/nestjs-http/logs-and-metrics',
			},
			{
				label: 'Testing',
				to: '/libs/nestjs-http/testing',
			},
		],
		title: 'Reference',
	},
]

export const nestjsI18nSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-i18n',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'I18nModule',
				to: '/libs/nestjs-i18n/i18n-module',
			},
			{
				label: 'I18nService',
				to: '/libs/nestjs-i18n/i18n-service',
			},
		],
		title: 'API',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/nestjs-i18n/architecture',
			},
		],
		title: 'Architecture',
	},
]

export const nestjsNotificationsSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-notifications',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Topics & sending',
				to: '/libs/nestjs-notifications/topics',
			},
			{
				label: 'Channels',
				to: '/libs/nestjs-notifications/channels',
			},
			{
				label: 'Realtime',
				to: '/libs/nestjs-notifications/realtime',
			},
			{
				label: 'Alerts',
				to: '/libs/nestjs-notifications/alerts',
			},
		],
		title: 'Notifications',
	},
	{
		items: [
			{
				label: 'Persistence & routes',
				to: '/libs/nestjs-notifications/persistence',
			},
			{
				label: 'Environment',
				to: '/libs/nestjs-notifications/environment',
			},
		],
		title: 'Reference',
	},
]

export const nestjsDatabaseSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-database',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Schema Definition',
				to: '/libs/nestjs-database/schema-definition',
			},
			{
				label: 'DatabaseModule',
				to: '/libs/nestjs-database/database-module',
			},
			{
				label: 'Entities & soft delete',
				to: '/libs/nestjs-database/entities',
			},
			{
				label: 'DatabaseService',
				to: '/libs/nestjs-database/database-service',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'Repositories',
				to: '/libs/nestjs-database/repositories',
			},
			{
				label: 'findPage',
				to: '/libs/nestjs-database/find-page',
			},
			{
				label: 'Readers',
				to: '/libs/nestjs-database/readers',
			},
		],
		title: 'Repositories',
	},
	{
		items: [
			{
				label: 'Transactional',
				to: '/libs/nestjs-database/transactional',
			},
			{
				label: 'Audit stamping',
				to: '/libs/nestjs-database/audit',
			},
			{
				label: 'Transaction hooks',
				to: '/libs/nestjs-database/transaction-hooks',
			},
		],
		title: 'Decorators',
	},
	{
		items: [
			{
				label: 'PostgreSQL',
				to: '/libs/nestjs-database/postgresql',
			},
			{
				label: 'DynamoDB',
				to: '/libs/nestjs-database/dynamodb',
			},
		],
		title: 'Adapters',
	},
	{
		items: [
			{
				label: 'Translation',
				to: '/libs/nestjs-database/translation',
			},
		],
		title: 'Content i18n',
	},
	{
		items: [
			{
				label: 'Types & Errors',
				to: '/libs/nestjs-database/types-and-errors',
			},
			{
				label: 'Testing',
				to: '/libs/nestjs-database/testing',
			},
		],
		title: 'Reference',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/nestjs-database/architecture',
			},
		],
		title: 'Architecture',
	},
]

export const nestjsLockSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-lock',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'LockModule',
				to: '/libs/nestjs-lock/lock-module',
			},
			{
				label: 'LockService',
				to: '/libs/nestjs-lock/lock-service',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'Lock',
				to: '/libs/nestjs-lock/lock-decorator',
			},
		],
		title: 'Decorators',
	},
	{
		items: [
			{
				label: 'Storage',
				to: '/libs/nestjs-lock/storage',
			},
		],
		title: 'Storage',
	},
]

export const nestjsLoggerSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-logger',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'LoggerModule',
				to: '/libs/nestjs-logger/logger-module',
			},
			{
				label: 'LoggerService',
				to: '/libs/nestjs-logger/logger-service',
			},
			{
				label: 'Redact',
				to: '/libs/nestjs-logger/redact',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'CloudWatch',
				to: '/libs/nestjs-logger/cloudwatch',
			},
		],
		title: 'Adapters',
	},
]

export const nestjsObservabilitySections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-observability',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'ObservabilityModule',
				to: '/libs/nestjs-observability/observability-module',
			},
			{
				label: 'MetricsService',
				to: '/libs/nestjs-observability/metrics-service',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'Measure',
				to: '/libs/nestjs-observability/measure-decorator',
			},
			{
				label: 'Tracing',
				to: '/libs/nestjs-observability/tracing',
			},
		],
		title: 'Decorators',
	},
]

export const nestjsRateLimitSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-rate-limit',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'RateLimitModule',
				to: '/libs/nestjs-rate-limit/rate-limit-module',
			},
			{
				label: 'RateLimitService',
				to: '/libs/nestjs-rate-limit/rate-limit-service',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'RateLimit',
				to: '/libs/nestjs-rate-limit/rate-limit-decorator',
			},
		],
		title: 'Decorators',
	},
	{
		items: [
			{
				label: 'Storage',
				to: '/libs/nestjs-rate-limit/storage',
			},
		],
		title: 'Storage',
	},
]

export const nestjsServerSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-server',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Factory',
				to: '/libs/nestjs-server/server-create',
			},
			{
				label: 'Shutdown',
				to: '/libs/nestjs-server/shutdown',
			},
		],
		title: 'Factory',
	},
	{
		items: [
			{
				label: 'Controller',
				to: '/libs/nestjs-server/controller-decorator',
			},
			{
				label: 'Request',
				to: '/libs/nestjs-server/request-decorator',
			},
			{
				label: 'Route',
				to: '/libs/nestjs-server/route-decorator',
			},
		],
		title: 'Decorators',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/nestjs-server/architecture',
			},
		],
		title: 'Architecture',
	},
]

export const nestjsServerlessSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-serverless',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'defineServerless',
				to: '/libs/nestjs-serverless/define-serverless',
			},
			{
				label: 'Build',
				to: '/libs/nestjs-serverless/build',
			},
		],
		title: 'Functions',
	},
	{
		items: [
			{
				label: 'Deploy',
				to: '/libs/nestjs-serverless/deploy',
			},
			{
				label: 'Limits',
				to: '/libs/nestjs-serverless/limits',
			},
		],
		title: 'Run',
	},
]

export const nestjsEventsSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-events',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Event contracts',
				to: '/libs/nestjs-events/contracts',
			},
		],
		title: 'Contract',
	},
	{
		items: [
			{
				label: 'Publisher',
				to: '/libs/nestjs-events/publisher',
			},
		],
		title: 'API',
	},
	{
		items: [
			{
				label: 'WorkersModule',
				to: '/libs/nestjs-events/workers-module',
			},
			{
				label: 'Handler',
				to: '/libs/nestjs-events/handler-decorator',
			},
			{
				label: 'Factory',
				to: '/libs/nestjs-events/serverless-create',
			},
			{
				label: 'DynamoDB Streams',
				to: '/libs/nestjs-events/dynamodb-streams',
			},
		],
		title: 'Workers',
	},
	{
		items: [
			{
				label: 'Infra & CLI',
				to: '/libs/nestjs-events/infra',
			},
		],
		title: 'Deploy',
	},
	{
		items: [
			{
				label: 'Invoking handlers',
				to: '/libs/nestjs-events/testing',
			},
		],
		title: 'Testing',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/nestjs-events/architecture',
			},
		],
		title: 'Architecture',
	},
]

export const nestjsOauthSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-oauth',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Contract',
				to: '/libs/nestjs-oauth/contract',
			},
			{
				label: 'The store',
				to: '/libs/nestjs-oauth/store',
			},
		],
		title: 'Reference',
	},
]

export const nestjsTestingSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-testing',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Runs and routes',
				to: '/libs/nestjs-testing/test-audience',
			},
			{
				label: 'Safety rules',
				to: '/libs/nestjs-testing/safety',
			},
			{
				label: 'Test inbox',
				to: '/libs/nestjs-testing/test-inbox',
			},
		],
		title: 'Test audience',
	},
	{
		items: [
			{
				label: 'Resource cleaners',
				to: '/libs/nestjs-testing/cleaners',
			},
		],
		title: 'Providers',
	},
	{
		items: [
			{
				label: 'Database cases',
				to: '/libs/nestjs-testing/database-cases',
			},
		],
		title: 'Database',
	},
	{
		items: [
			{
				label: 'Writing a suite',
				to: '/libs/nestjs-testing/e2e',
			},
			{
				label: 'Targets and scripts',
				to: '/libs/nestjs-testing/e2e-config',
			},
		],
		title: 'E2E',
	},
]

export const nestjsSocialAuthSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-social-auth',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'SocialAuthModule',
				to: '/libs/nestjs-social-auth/social-auth-module',
			},
			{
				label: 'SocialAuthService',
				to: '/libs/nestjs-social-auth/social-auth-service',
			},
		],
		title: 'Module',
	},
]

export const nestjsAccessSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-access',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'AccessModule',
				to: '/libs/nestjs-access/access-module',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: '@Auth',
				to: '/libs/nestjs-access/auth-decorator',
			},
			{
				label: '@ACL',
				to: '/libs/nestjs-access/acl-decorator',
			},
			{
				label: '@Profile',
				to: '/libs/nestjs-access/authenticated-profile-decorator',
			},
		],
		title: 'Decorators',
	},
	{
		items: [
			{
				label: 'AccessService',
				to: '/libs/nestjs-access/acl-service',
			},
			{
				label: 'AccessTokenService',
				to: '/libs/nestjs-access/token-service',
			},
			{
				label: 'Required actions',
				to: '/libs/nestjs-access/required-actions',
			},
		],
		title: 'Services',
	},
]

export const queryDslSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/query-dsl',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'RangeSchema',
				to: '/libs/query-dsl/range-schema',
			},
			{
				label: 'MoneyRangeSchema',
				to: '/libs/query-dsl/money-range-schema',
			},
			{
				label: 'DateRangeSchema',
				to: '/libs/query-dsl/date-range-schema',
			},
			{
				label: 'TimezoneSchema',
				to: '/libs/query-dsl/timezone-schema',
			},
			{
				label: 'ListSchema',
				to: '/libs/query-dsl/list-schema',
			},
			{
				label: 'IdsSchema',
				to: '/libs/query-dsl/ids-schema',
			},
			{
				label: 'TagsSchema',
				to: '/libs/query-dsl/tags-schema',
			},
			{
				label: 'BooleanSchema',
				to: '/libs/query-dsl/boolean-schema',
			},
		],
		title: 'Filters',
	},
	{
		items: [
			{
				label: 'SearchSchema',
				to: '/libs/query-dsl/search-schema',
			},
			{
				label: 'SortSchema',
				to: '/libs/query-dsl/sort-schema',
			},
			{
				label: 'Pagination',
				to: '/libs/query-dsl/pagination-schema',
			},
		],
		title: 'Search, Sort & Pagination',
	},
	{
		items: [
			{
				label: 'QuerySchema & codec',
				to: '/libs/query-dsl/query-schema',
			},
		],
		title: 'Endpoint',
	},
]

export const openapiSdkSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/openapi-sdk',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Config & CLI',
				to: '/libs/openapi-sdk/config',
			},
			{
				label: 'Naming',
				to: '/libs/openapi-sdk/naming',
			},
		],
		title: 'Generate',
	},
	{
		items: [
			{
				label: 'Generated SDK',
				to: '/libs/openapi-sdk/generated-sdk',
			},
		],
		title: 'Use',
	},
]

export const reactQuerySdkSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/react-query-sdk',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Configuration',
				to: '/libs/react-query-sdk/configuration',
			},
		],
		title: 'Generate',
	},
	{
		items: [
			{
				label: 'Hooks and operations',
				to: '/libs/react-query-sdk/operations',
			},
			{
				label: 'Client and cache',
				to: '/libs/react-query-sdk/runtime',
			},
			{
				label: 'Invalidation',
				to: '/libs/react-query-sdk/invalidation',
			},
		],
		title: 'Use',
	},
]

export const pipelineSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/pipeline',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Pull Request',
				to: '/libs/pipeline/pull-request',
			},
			{
				label: 'All five',
				to: '/libs/pipeline/workflows',
			},
			{
				label: 'Native apps',
				to: '/libs/pipeline/native-apps',
			},
		],
		title: 'Workflows',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/pipeline/architecture',
			},
		],
		title: 'Architecture',
	},
]

export const awsAppsyncEventsEmulatorSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/aws-appsync-events-emulator',
			},
			{
				label: 'Docker Compose',
				to: '/libs/aws-appsync-events-emulator/docker-compose',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Connecting apps',
				to: '/libs/aws-appsync-events-emulator/connecting-apps',
			},
			{
				label: 'Configuration',
				to: '/libs/aws-appsync-events-emulator/configuration',
			},
			{
				label: 'Lambda authorizer',
				to: '/libs/aws-appsync-events-emulator/authorizer',
			},
		],
		title: 'Setup',
	},
	{
		items: [
			{
				label: 'Protocol',
				to: '/libs/aws-appsync-events-emulator/protocol',
			},
			{
				label: 'Differences from AWS',
				to: '/libs/aws-appsync-events-emulator/differences',
			},
		],
		title: 'Reference',
	},
]

export const infraSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/infra',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Commands',
				to: '/libs/infra/commands',
			},
			{
				label: 'Artifacts and config',
				to: '/libs/infra/artifacts',
			},
			{
				label: 'Blueprint on Amplify',
				to: '/libs/infra/blueprint',
			},
		],
		title: 'Deploy',
	},
	{
		items: [
			{
				label: 'OIDC roles',
				to: '/libs/infra/roles',
			},
		],
		title: 'Access',
	},
	{
		items: [
			{
				label: 'Test inbox',
				to: '/libs/infra/test-inbox',
			},
			{
				label: 'Alarms and budget',
				to: '/libs/infra/discord',
			},
		],
		title: 'Stage',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/infra/architecture',
			},
		],
		title: 'Architecture',
	},
]

export const fieldsSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/fields',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Text',
				to: '/libs/fields/text',
			},
			{
				label: 'Identity',
				to: '/libs/fields/identity',
			},
			{
				label: 'Numbers and money',
				to: '/libs/fields/numbers',
			},
			{
				label: 'Dates and time',
				to: '/libs/fields/dates',
			},
			{
				label: 'Booleans and consent',
				to: '/libs/fields/booleans',
			},
			{
				label: 'Files and URLs',
				to: '/libs/fields/files',
			},
			{
				label: 'Coordinates',
				to: '/libs/fields/coordinates',
			},
			{
				label: 'Collections and identifiers',
				to: '/libs/fields/collections',
			},
			{
				label: 'Action outcomes',
				to: '/libs/fields/action-outcomes',
			},
		],
		title: 'Fields',
	},
	{
		items: [
			{
				label: 'Cross-field rules',
				to: '/libs/fields/cross-field',
			},
			{
				label: 'Error codes',
				to: '/libs/fields/error-codes',
			},
		],
		title: 'Composition',
	},
	{
		items: [
			{
				label: 'Brazilian documents',
				to: '/libs/fields/brazil',
			},
		],
		title: 'Locale',
	},
]

export const utilsSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/utils',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Functions',
				to: '/libs/utils/functions',
			},
			{
				label: 'Edge cases',
				to: '/libs/utils/edge-cases',
			},
		],
		title: 'Reference',
	},
]

export const unitsSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/units',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Duration',
				to: '/libs/units/duration',
			},
			{
				label: 'Money',
				to: '/libs/units/money',
			},
			{
				label: 'Geo',
				to: '/libs/units/geo',
			},
			{
				label: 'Size',
				to: '/libs/units/size',
			},
		],
		title: 'Units',
	},
]

export const nestjsStorageSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-storage',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'StorageModule',
				to: '/libs/nestjs-storage/storage-module',
			},
			{
				label: 'StorageService',
				to: '/libs/nestjs-storage/storage-service',
			},
			{
				label: 'Multipart uploads',
				to: '/libs/nestjs-storage/multipart',
			},
			{
				label: 'Adapter',
				to: '/libs/nestjs-storage/adapter',
			},
		],
		title: 'Module',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/nestjs-storage/architecture',
			},
		],
		title: 'Architecture',
	},
]

export const nestjsAiSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-ai',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'AiModule',
				to: '/libs/nestjs-ai/ai-module',
			},
			{
				label: 'AiService',
				to: '/libs/nestjs-ai/ai-service',
			},
			{
				label: 'Testing',
				to: '/libs/nestjs-ai/testing',
			},
		],
		title: 'Module',
	},
]

export const nestjsPostalAddressSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-postal-address',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'PostalAddressModule',
				to: '/libs/nestjs-postal-address/postal-address-module',
			},
			{
				label: 'PostalAddressService',
				to: '/libs/nestjs-postal-address/postal-address-service',
			},
			{
				label: 'Adapter',
				to: '/libs/nestjs-postal-address/adapter',
			},
		],
		title: 'Module',
	},
]

export const nestjsFileTransferSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-file-transfer',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'FileTransferModule',
				to: '/libs/nestjs-file-transfer/file-transfer-module',
			},
		],
		title: 'Setup',
	},
	{
		items: [
			{
				label: 'Importing',
				to: '/libs/nestjs-file-transfer/importing',
			},
			{
				label: 'Exporting',
				to: '/libs/nestjs-file-transfer/exporting',
			},
			{
				label: 'Splitting',
				to: '/libs/nestjs-file-transfer/splitting',
			},
		],
		title: 'Jobs',
	},
	{
		items: [
			{
				label: 'Formats and mapping',
				to: '/libs/nestjs-file-transfer/formats',
			},
			{
				label: 'Reader and writer',
				to: '/libs/nestjs-file-transfer/reader-and-writer',
			},
		],
		title: 'Building blocks',
	},
	{
		items: [
			{
				label: 'Resuming across invocations',
				to: '/libs/nestjs-file-transfer/resuming',
			},
			{
				label: 'Reference worker',
				to: '/libs/nestjs-file-transfer/reference-worker',
			},
		],
		title: 'Running on Lambda',
	},
	{
		items: [
			{
				label: 'Data-transfer contract',
				to: '/libs/nestjs-file-transfer/contract',
			},
			{
				label: 'Errors',
				to: '/libs/nestjs-file-transfer/errors',
			},
			{
				label: 'Testing',
				to: '/libs/nestjs-file-transfer/testing',
			},
		],
		title: 'Reference',
	},
]

export const nestjsAuditSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-audit',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Catalogue',
				to: '/libs/nestjs-audit/catalogue',
			},
			{
				label: 'Table',
				to: '/libs/nestjs-audit/table',
			},
		],
		title: 'Declare',
	},
	{
		items: [
			{
				label: 'Who acted',
				to: '/libs/nestjs-audit/actor',
			},
			{
				label: 'Worker',
				to: '/libs/nestjs-audit/worker',
			},
		],
		title: 'Record',
	},
	{
		items: [
			{
				label: 'History',
				to: '/libs/nestjs-audit/history',
			},
		],
		title: 'Read',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/nestjs-audit/architecture',
			},
		],
		title: 'Architecture',
	},
]

export const nestjsSearchSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/nestjs-search',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Indexes',
				to: '/libs/nestjs-search/indexes',
			},
			{
				label: 'Querying',
				to: '/libs/nestjs-search/querying',
			},
		],
		title: 'Guides',
	},
	{
		items: [
			{
				label: 'Adapters',
				to: '/libs/nestjs-search/adapters',
			},
			{
				label: 'Reindex',
				to: '/libs/nestjs-search/reindex',
			},
		],
		title: 'Engines',
	},
	{
		items: [
			{
				label: 'Architecture',
				to: '/libs/nestjs-search/architecture',
			},
		],
		title: 'Architecture',
	},
]

function flattenSections(
	sections: SidebarSection[],
	library: string,
): SearchItem[] {
	const items: SearchItem[] = []

	for (const section of sections) {
		if (section.items) {
			for (const item of section.items) {
				items.push({
					label: item.label,
					library,
					section: section.title,
					to: item.to,
				})
			}
		}
		if (section.subsections) {
			for (const subsection of section.subsections) {
				for (const item of subsection.items) {
					items.push({
						label: item.label,
						library,
						section: `${section.title} > ${subsection.title}`,
						to: item.to,
					})
				}
			}
		}
	}

	return items
}

export const reactHooksSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/react-hooks',
			},
		],
		title: 'Getting Started',
	},
	{
		subsections: reactHookGroups.map((group) => ({
			items: group.hooks.map((hook) => ({
				label: hook.name,
				to: `/libs/react-hooks/${hook.slug}`,
			})),
			title: group.title,
		})),
		title: 'Hooks',
	},
]

export const i18nSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/i18n',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Locale resolution',
				to: '/libs/i18n/resolution',
			},
			{
				label: 'Locale messages',
				to: '/libs/i18n/messages',
			},
		],
		title: 'Guides',
	},
	{
		items: [
			{
				label: 'API',
				to: '/libs/i18n/api',
			},
		],
		title: 'Reference',
	},
]

export const reactI18nSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/react-i18n',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Provider and locale sync',
				to: '/libs/react-i18n/provider',
			},
			{
				label: 'App translations',
				to: '/libs/react-i18n/app-translations',
			},
		],
		title: 'Locale',
	},
	{
		items: [
			{
				label: 'The words the components own',
				to: '/libs/react-i18n/component-messages',
			},
		],
		title: 'Component messages',
	},
	{
		items: [
			{
				label: 'Error text',
				to: '/libs/react-i18n/error-text',
			},
			{
				label: 'Action outcome',
				to: '/libs/react-i18n/action-outcome',
			},
		],
		title: 'Errors',
	},
	{
		items: [
			{
				label: 'API',
				to: '/libs/react-i18n/api',
			},
		],
		title: 'Reference',
	},
]

export const nativeUiSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/native-ui',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Overview',
				to: '/libs/native-ui/audiences',
			},
			...nativeAudiences.map((audience) => ({
				label: audience.title,
				to: `/libs/native-ui/audiences/${audience.slug}`,
			})),
		],
		title: 'Audiences',
	},
	{
		items: [
			{
				label: 'Overview',
				to: '/libs/native-ui/components',
			},
		],
		subsections: nativeComponentGroups.map((group) => ({
			items: nativeComponents
				.filter((component) => component.group === group.id)
				.map((component) => ({
					label: component.name,
					to: `/libs/native-ui/components/${component.name.toLowerCase()}`,
				})),
			title: group.title,
		})),
		title: 'Components',
	},
	{
		items: [
			{
				label: 'Tokens',
				to: '/libs/native-ui/tokens',
			},
			{
				label: 'Icons',
				to: '/libs/native-ui/icons',
			},
		],
		title: 'Foundations',
	},
]

export const nativeI18nSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/native-i18n',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'TuryMessages',
				to: '/libs/native-i18n/labels',
			},
			{
				label: 'TuryErrorText',
				to: '/libs/native-i18n/error-text',
			},
		],
		title: 'Usage',
	},
	{
		items: [
			{
				label: 'Keys',
				to: '/libs/native-i18n/keys',
			},
			{
				label: 'Generator and divergence',
				to: '/libs/native-i18n/generator',
			},
			{
				label: "The app's own texts",
				to: '/libs/native-i18n/texts',
			},
		],
		title: 'Reference',
	},
]

export const nativeMoldaSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/native-molda',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Configuration',
				to: '/libs/native-molda/configuration',
			},
		],
		title: 'Generate',
	},
	{
		items: [
			{
				label: 'Client and server state',
				to: '/libs/native-molda/client',
			},
			{
				label: 'Validation and labels',
				to: '/libs/native-molda/validation',
			},
			{
				label: 'Logging and offline cache',
				to: '/libs/native-molda/logging',
			},
		],
		title: 'Use',
	},
	{
		items: [
			{
				label: 'Conformance and status',
				to: '/libs/native-molda/status',
			},
		],
		title: 'Reference',
	},
]

export const reactIconsSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/react-icons',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Playground',
				to: '/libs/react-icons/playground',
			},
		],
		title: 'Icons',
	},
]

export const reactChartsSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/react-charts',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Chart',
				to: '/libs/react-charts/chart',
			},
			{
				label: 'Sparkline',
				to: '/libs/react-charts/sparkline',
			},
		],
		title: 'Components',
	},
]

export const cliSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/cli',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Root & Workspace',
				to: '/libs/cli/monorepo',
			},
			{
				label: 'API',
				to: '/libs/cli/api',
			},
			{
				label: 'Web apps',
				to: '/libs/cli/web',
			},
		],
		title: 'What create writes',
	},
]

export const frontendPatternSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/frontend-pattern',
			},
			{
				label: 'Overview',
				to: '/libs/frontend-pattern/00-overview',
			},
			{
				label: 'Project Structure & Ownership',
				to: '/libs/frontend-pattern/01-project-structure',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'API Contract & Server State',
				to: '/libs/frontend-pattern/02-sdk',
			},
			{
				label: 'Features, Components & Client State',
				to: '/libs/frontend-pattern/03-components-client-state',
			},
			{
				label: 'Routes & App Shell',
				to: '/libs/frontend-pattern/04-routes-app-shell',
			},
			{
				label: 'Forms',
				to: '/libs/frontend-pattern/05-forms',
			},
		],
		title: 'Application',
	},
	{
		items: [
			{
				label: 'Tables & Detail Surfaces',
				to: '/libs/frontend-pattern/06-data-surfaces',
			},
			{
				label: 'List Filters',
				to: '/libs/frontend-pattern/17-list-filters',
			},
			{
				label: 'UI States & Feedback',
				to: '/libs/frontend-pattern/07-ui-states-and-feedback',
			},
			{
				label: 'Accessibility',
				to: '/libs/frontend-pattern/08-accessibility',
			},
			{
				label: 'Content & i18n',
				to: '/libs/frontend-pattern/09-content-i18n',
			},
			{
				label: 'Responsive & Density',
				to: '/libs/frontend-pattern/10-responsive-density',
			},
		],
		title: 'Data & UX',
	},
	{
		items: [
			{
				label: 'Error Handling',
				to: '/libs/frontend-pattern/11-error-handling',
			},
			{
				label: 'Security & Permissions',
				to: '/libs/frontend-pattern/12-security-permissions',
			},
			{
				label: 'Testing',
				to: '/libs/frontend-pattern/13-testing',
			},
			{
				label: 'Telemetry',
				to: '/libs/frontend-pattern/14-telemetry',
			},
			{
				label: 'Performance',
				to: '/libs/frontend-pattern/15-performance',
			},
			{
				label: 'File Uploads',
				to: '/libs/frontend-pattern/16-file-uploads',
			},
		],
		title: 'Quality',
	},
]

export const uxPatternSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/ux-pattern',
			},
			{
				label: 'Foundations',
				to: '/libs/ux-pattern/00-foundations',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Authentication',
				to: '/libs/ux-pattern/01-auth',
			},
			{
				label: 'Dashboard',
				to: '/libs/ux-pattern/02-dashboard',
			},
			{
				label: 'Lists & tables',
				to: '/libs/ux-pattern/03-list',
			},
			{
				label: 'Grids & feed',
				to: '/libs/ux-pattern/04-grid-feed',
			},
			{
				label: 'Detail & profile',
				to: '/libs/ux-pattern/05-detail',
			},
			{
				label: 'Forms',
				to: '/libs/ux-pattern/06-form',
			},
			{
				label: 'Wizards',
				to: '/libs/ux-pattern/07-wizard',
			},
			{
				label: 'Overlays',
				to: '/libs/ux-pattern/08-overlays',
			},
			{
				label: 'Settings',
				to: '/libs/ux-pattern/09-settings',
			},
			{
				label: 'Conversations',
				to: '/libs/ux-pattern/10-chat',
			},
			{
				label: 'Editor & canvas',
				to: '/libs/ux-pattern/12-editor',
			},
			{
				label: 'Checkout',
				to: '/libs/ux-pattern/15-checkout',
			},
			{
				label: 'Landing page',
				to: '/libs/ux-pattern/16-landing',
			},
		],
		title: 'Screen types',
	},
	{
		items: [
			{
				label: 'Empty, error & loading states',
				to: '/libs/ux-pattern/11-states',
			},
			{
				label: 'Native mobile',
				to: '/libs/ux-pattern/13-mobile',
			},
			{
				label: 'Critique',
				to: '/libs/ux-pattern/14-critique',
			},
		],
		title: 'Across screens',
	},
]

export const modelingPatternSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/modeling-pattern',
			},
			{
				label: 'The pattern',
				to: '/libs/modeling-pattern/01-pattern',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'IAM',
				to: '/libs/modeling-pattern/10-model-iam',
			},
			{
				label: 'Billing',
				to: '/libs/modeling-pattern/11-model-billing',
			},
			{
				label: 'Notification',
				to: '/libs/modeling-pattern/12-model-notification',
			},
			{
				label: 'Data Transfer',
				to: '/libs/modeling-pattern/14-model-data-transfer',
			},
			{
				label: 'Audit Trail',
				to: '/libs/modeling-pattern/15-model-audit-trail',
			},
		],
		title: 'Domain models',
	},
]

export const architecturePatternSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/architecture-pattern',
			},
			{
				label: 'Overview',
				to: '/libs/architecture-pattern/00-overview',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Topology',
				to: '/libs/architecture-pattern/01-topology',
			},
			{
				label: 'Layers & Boundaries',
				to: '/libs/architecture-pattern/02-layers',
			},
			{
				label: 'Contracts',
				to: '/libs/architecture-pattern/03-contracts',
			},
			{
				label: 'Consistency',
				to: '/libs/architecture-pattern/04-consistency',
			},
			{
				label: 'Delivery Boundaries',
				to: '/libs/architecture-pattern/05-delivery',
			},
		],
		title: 'Structure',
	},
	{
		items: [
			{
				label: 'Errors',
				to: '/libs/architecture-pattern/06-errors',
			},
			{
				label: 'Structural Security',
				to: '/libs/architecture-pattern/07-security',
			},
			{
				label: 'Observability',
				to: '/libs/architecture-pattern/08-observability',
			},
			{
				label: 'Idempotency',
				to: '/libs/architecture-pattern/09-idempotency',
			},
			{
				label: 'Resilience',
				to: '/libs/architecture-pattern/10-resilience',
			},
			{
				label: 'Testing',
				to: '/libs/architecture-pattern/11-testing',
			},
			{
				label: 'Data Lifecycle',
				to: '/libs/architecture-pattern/12-data-lifecycle',
			},
		],
		title: 'Cross-cutting',
	},
]

export const backendPatternSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/backend-pattern',
			},
			{
				label: 'Overview',
				to: '/libs/backend-pattern/00-overview',
			},
			{
				label: 'Project Structure & Domain Boundaries',
				to: '/libs/backend-pattern/01-project-structure',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Schemas',
				to: '/libs/backend-pattern/02-schemas',
			},
			{
				label: 'Controllers & Transport Contracts',
				to: '/libs/backend-pattern/03-controllers',
			},
			{
				label: 'Use Cases',
				to: '/libs/backend-pattern/04-use-cases',
			},
			{
				label: 'Repositories & Persistence Policy',
				to: '/libs/backend-pattern/05-repositories',
			},
			{
				label: 'Entities',
				to: '/libs/backend-pattern/06-entities',
			},
		],
		title: 'Domain',
	},
	{
		items: [
			{
				label: 'Adapters',
				to: '/libs/backend-pattern/07-adapters',
			},
			{
				label: 'Background Handlers',
				to: '/libs/backend-pattern/08-background-handlers',
			},
			{
				label: 'Events',
				to: '/libs/backend-pattern/09-events',
			},
			{
				label: 'Search',
				to: '/libs/backend-pattern/16-search',
			},
			{
				label: 'Storage',
				to: '/libs/backend-pattern/17-storage',
			},
		],
		title: 'Integration & Delivery',
	},
	{
		items: [
			{
				label: 'Error Handling',
				to: '/libs/backend-pattern/10-error-handling',
			},
			{
				label: 'Security',
				to: '/libs/backend-pattern/11-security',
			},
			{
				label: 'Testing',
				to: '/libs/backend-pattern/12-testing',
			},
			{
				label: 'Telemetry Policy',
				to: '/libs/backend-pattern/13-telemetry',
			},
			{
				label: 'Resilience',
				to: '/libs/backend-pattern/14-resilience',
			},
			{
				label: 'Idempotency',
				to: '/libs/backend-pattern/15-idempotency',
			},
		],
		title: 'Quality',
	},
]

export const harnessSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/harness',
			},
			{
				label: 'Entry',
				to: '/libs/harness/01-entry',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Docs',
				to: '/libs/harness/02-docs',
			},
			{
				label: 'Design',
				to: '/libs/harness/03-design',
			},
			{
				label: 'Board',
				to: '/libs/harness/04-board',
			},
		],
		title: 'Before the code',
	},
	{
		items: [
			{
				label: 'Implementation',
				to: '/libs/harness/05-implementation',
			},
			{
				label: 'Catalog',
				to: '/libs/harness/catalog',
			},
			{
				label: 'Catalog rules',
				to: '/libs/harness/06-catalog',
			},
		],
		title: 'The code',
	},
	{
		items: [
			{
				label: 'The flow',
				to: '/libs/harness/flow',
			},
		],
		title: 'Live',
	},
]

export const proofModeSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/proof-mode',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Context',
				to: '/libs/proof-mode/01-context',
			},
			{
				label: 'Build',
				to: '/libs/proof-mode/02-build',
			},
			{
				label: 'Delivery',
				to: '/libs/proof-mode/03-delivery',
			},
		],
		title: 'Sections',
	},
]

export const productDiscoverySections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/product-discovery',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Problem',
				to: '/libs/product-discovery/01-problem',
			},
			{
				label: 'Edge cases',
				to: '/libs/product-discovery/02-edge-cases',
			},
			{
				label: 'Experience',
				to: '/libs/product-discovery/03-experience',
			},
			{
				label: 'Conversation',
				to: '/libs/product-discovery/04-conversation',
			},
		],
		title: 'Sections',
	},
]

export const codeReviewSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/code-review',
			},
			{
				label: 'Overview',
				to: '/libs/code-review/00-overview',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Scope',
				to: '/libs/code-review/01-scope',
			},
			{
				label: 'Lenses',
				to: '/libs/code-review/02-lenses',
			},
			{
				label: 'Verification',
				to: '/libs/code-review/03-verification',
			},
			{
				label: 'Report',
				to: '/libs/code-review/04-report',
			},
		],
		title: 'Sections',
	},
]

export const blueprintSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/blueprint',
			},
			{
				label: 'Overview',
				to: '/libs/blueprint/01-overview',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Domains',
				to: '/libs/blueprint/02-domains',
			},
			{
				label: 'Data Modelling',
				to: '/libs/blueprint/03-data-modelling',
			},
			{
				label: 'Generated tabs & Board',
				to: '/libs/blueprint/04-generated',
			},
			{
				label: 'Where each section comes from',
				to: '/libs/blueprint/05-sources',
			},
		],
		title: 'Tabs',
	},
]

export const proofModeGatesSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/proof-mode-gates',
			},
		],
		title: 'Getting Started',
	},
]

export const frontendPrimitivesPatternSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/frontend-primitives-pattern',
			},
			{
				label: 'Overview',
				to: '/libs/frontend-primitives-pattern/00-overview',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Component Structure',
				to: '/libs/frontend-primitives-pattern/01-component-structure',
			},
			{
				label: 'Props',
				to: '/libs/frontend-primitives-pattern/02-props',
			},
			{
				label: 'Styles',
				to: '/libs/frontend-primitives-pattern/03-styles',
			},
			{
				label: 'Composition',
				to: '/libs/frontend-primitives-pattern/04-composition',
			},
		],
		title: 'Writing a primitive',
	},
	{
		items: [
			{
				label: 'Stories',
				to: '/libs/frontend-primitives-pattern/05-stories',
			},
			{
				label: 'Tests',
				to: '/libs/frontend-primitives-pattern/06-tests',
			},
			{
				label: 'Consumption',
				to: '/libs/frontend-primitives-pattern/07-consumption',
			},
			{
				label: 'Accessibility',
				to: '/libs/frontend-primitives-pattern/08-accessibility',
			},
		],
		title: 'Proving & consuming',
	},
]

export const frontendConfigSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/frontend-config',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Biome',
				to: '/libs/frontend-config/biome',
			},
			{
				label: 'TypeScript',
				to: '/libs/frontend-config/typescript',
			},
		],
		title: 'Presets',
	},
]

export const reactTestingSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/react-testing',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'E2E suite',
				to: '/libs/react-testing/e2e',
			},
		],
		title: 'Testing',
	},
]

export const reactReviewerSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/react-reviewer',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Records',
				to: '/libs/react-reviewer/records',
			},
		],
		title: 'Working with marks',
	},
	{
		items: [
			{
				label: 'Test cases',
				to: '/libs/react-reviewer/cases',
			},
		],
		title: 'Working with cases',
	},
]

export const nativeConfigSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/native-config',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Environment and gateway',
				to: '/libs/native-config/environment',
			},
			{
				label: 'Generated files',
				to: '/libs/native-config/generated-files',
			},
		],
		title: 'Reference',
	},
]

export const nativeReviewerSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/native-reviewer',
			},
			{
				label: 'iOS',
				to: '/libs/native-reviewer/ios',
			},
			{
				label: 'Android',
				to: '/libs/native-reviewer/android',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Marking a screen',
				to: '/libs/native-reviewer/marking',
			},
			{
				label: 'Records',
				to: '/libs/native-reviewer/records',
			},
		],
		title: 'Working with marks',
	},
	{
		items: [
			{
				label: 'Limits',
				to: '/libs/native-reviewer/limits',
			},
		],
		title: 'Reference',
	},
]

export const nativeTestingSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/native-testing',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'E2E over Maestro',
				to: '/libs/native-testing/e2e',
			},
		],
		title: 'Testing',
	},
]

export const backendConfigSections: SidebarSection[] = [
	{
		items: [
			{
				label: 'Introduction',
				to: '/libs/backend-config',
			},
		],
		title: 'Getting Started',
	},
	{
		items: [
			{
				label: 'Biome',
				to: '/libs/backend-config/biome',
			},
			{
				label: 'TypeScript',
				to: '/libs/backend-config/typescript',
			},
		],
		title: 'Presets',
	},
]

/** The home page's order: the category, then the card's place in it. */
const LIBRARY_ORDER = new Map(
	categories
		.flatMap((category) => libraries.filter((lib) => lib.category === category))
		.map((lib, index) => [
			lib.name,
			index,
		]),
)

const searchItems: SearchItem[] = [
	...flattenSections(harnessSections, '@turystack/harness'),
	...flattenSections(proofModeSections, '@turystack/proof-mode'),
	...flattenSections(productDiscoverySections, '@turystack/product-discovery'),
	...flattenSections(codeReviewSections, '@turystack/code-review'),
	...flattenSections(blueprintSections, '@turystack/blueprint'),
	...flattenSections(proofModeGatesSections, '@turystack/proof-mode-gates'),
	...flattenSections(uiSections, '@turystack/react-ui'),
	...flattenSections(entitySections, '@turystack/entity'),
	...flattenSections(exceptionsSections, '@turystack/exceptions'),
	...flattenSections(sagaSections, '@turystack/saga'),
	...flattenSections(nestjsConfigSections, '@turystack/nestjs-config'),
	...flattenSections(nestjsCacheSections, '@turystack/nestjs-cache'),
	...flattenSections(nestjsDatabaseSections, '@turystack/nestjs-database'),
	...flattenSections(nestjsLockSections, '@turystack/nestjs-lock'),
	...flattenSections(nestjsLoggerSections, '@turystack/nestjs-logger'),
	...flattenSections(nestjsEventsSections, '@turystack/nestjs-events'),
	...flattenSections(
		nestjsObservabilitySections,
		'@turystack/nestjs-observability',
	),
	...flattenSections(nestjsRateLimitSections, '@turystack/nestjs-rate-limit'),
	...flattenSections(nestjsContextSections, '@turystack/nestjs-context'),
	...flattenSections(nestjsResilienceSections, '@turystack/nestjs-resilience'),
	...flattenSections(nestjsHttpSections, '@turystack/nestjs-http'),
	...flattenSections(
		nestjsNotificationsSections,
		'@turystack/nestjs-notifications',
	),
	...flattenSections(nestjsI18nSections, '@turystack/nestjs-i18n'),
	...flattenSections(
		nestjsIdempotencySections,
		'@turystack/nestjs-idempotency',
	),
	...flattenSections(nestjsServerSections, '@turystack/nestjs-server'),
	...flattenSections(nestjsServerlessSections, '@turystack/nestjs-serverless'),
	...flattenSections(nestjsAccessSections, '@turystack/nestjs-access'),
	...flattenSections(nestjsOauthSections, '@turystack/nestjs-oauth'),
	...flattenSections(nestjsTestingSections, '@turystack/nestjs-testing'),
	...flattenSections(nestjsSocialAuthSections, '@turystack/nestjs-social-auth'),
	...flattenSections(nestjsStorageSections, '@turystack/nestjs-storage'),
	...flattenSections(nestjsAiSections, '@turystack/nestjs-ai'),
	...flattenSections(
		nestjsPostalAddressSections,
		'@turystack/nestjs-postal-address',
	),
	...flattenSections(
		nestjsFileTransferSections,
		'@turystack/nestjs-file-transfer',
	),
	...flattenSections(nestjsSearchSections, '@turystack/nestjs-search'),
	...flattenSections(nestjsAuditSections, '@turystack/nestjs-audit'),
	...flattenSections(fieldsSections, '@turystack/fields'),
	...flattenSections(unitsSections, '@turystack/units'),
	...flattenSections(utilsSections, '@turystack/utils'),
	...flattenSections(queryDslSections, '@turystack/query-dsl'),
	...flattenSections(openapiSdkSections, '@turystack/openapi-sdk'),
	...flattenSections(reactQuerySdkSections, '@turystack/react-query-sdk'),
	...flattenSections(reactHooksSections, '@turystack/react-hooks'),
	...flattenSections(i18nSections, '@turystack/i18n'),
	...flattenSections(reactI18nSections, '@turystack/react-i18n'),
	...flattenSections(nativeUiSections, '@turystack/native-ui'),
	...flattenSections(nativeI18nSections, '@turystack/native-i18n'),
	...flattenSections(nativeMoldaSections, '@turystack/native-molda'),
	...flattenSections(reactIconsSections, '@turystack/react-icons'),
	...flattenSections(reactChartsSections, '@turystack/react-charts'),
	...flattenSections(cliSections, '@turystack/cli'),
	...flattenSections(pipelineSections, '@turystack/pipeline'),
	...flattenSections(infraSections, '@turystack/infra'),
	...flattenSections(
		awsAppsyncEventsEmulatorSections,
		'@turystack/aws-appsync-events-emulator',
	),
	...flattenSections(frontendPatternSections, '@turystack/frontend-pattern'),
	...flattenSections(
		architecturePatternSections,
		'@turystack/architecture-pattern',
	),
	...flattenSections(backendPatternSections, '@turystack/backend-pattern'),
	...flattenSections(
		frontendPrimitivesPatternSections,
		'@turystack/frontend-primitives-pattern',
	),
	...flattenSections(frontendConfigSections, '@turystack/frontend-config'),
	...flattenSections(reactTestingSections, '@turystack/react-testing'),
	...flattenSections(reactReviewerSections, '@turystack/react-reviewer'),
	...flattenSections(nativeConfigSections, '@turystack/native-config'),
	...flattenSections(nativeReviewerSections, '@turystack/native-reviewer'),
	...flattenSections(nativeTestingSections, '@turystack/native-testing'),
	...flattenSections(backendConfigSections, '@turystack/backend-config'),
	...flattenSections(modelingPatternSections, '@turystack/modeling-pattern'),
	...flattenSections(uxPatternSections, '@turystack/ux-pattern'),
]

export const allSearchItems: SearchItem[] = searchItems.sort(
	(left, right) =>
		(LIBRARY_ORDER.get(left.library) ?? 0) -
		(LIBRARY_ORDER.get(right.library) ?? 0),
)
