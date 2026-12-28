import { Entity } from '@turystack/entity'
import { createExceptions } from '@turystack/exceptions'
import {
	BooleanSchema,
	CursorPaginationSchema,
	DateRangeSchema,
	dateRangeToQuery,
	fromSearchParameters,
	IdsSchema,
	ListSchema,
	listToQuery,
	MoneyRangeSchema,
	PagePaginationSchema,
	PaginatedResponseSchema,
	PaginationSchema,
	QuerySchema,
	queryToDateRange,
	queryToList,
	queryToRange,
	RangeSchema,
	rangeToQuery,
	resolveDateRange,
	SearchSchema,
	SortSchema,
	searchToQuery,
	sortToQuery,
	TagsSchema,
	TimezoneSchema,
	tagsToQuery,
	toSearchParameters,
} from '@turystack/query-dsl'
import { Saga, type SagaLogger } from '@turystack/saga'
import z from 'zod'

/**
 * Compile-time contracts that keep the showcase documentation aligned with the
 * public APIs of the local Turystack packages. This module is intentionally not
 * imported by the application bundle; `tsc -b` still validates it.
 */
export function verifyEntityContract() {
	class ShowcaseEntity {}

	Entity('showcase.entity')(ShowcaseEntity)

	const exceptions = createExceptions((builder) => ({
		showcase: builder.module('showcase', {
			conflict: [
				'invalid_state',
			],
		}),
	}))

	return {
		invalidStateCode: exceptions.showcase.invalidState.code,
		invalidStateError: new exceptions.showcase.invalidState({
			showcaseId: 'showcase-1',
		}),
		notFoundError: new exceptions.showcase.notFound({
			showcaseId: 'showcase-1',
		}),
	}
}

export function verifyQueryDslContract() {
	const shape = {
		amount: MoneyRangeSchema,
		assignee_id: IdsSchema({
			max: 50,
		}),
		created_at: DateRangeSchema,
		labels: TagsSchema(),
		pagination: PaginationSchema({
			maxLimit: 50,
		}),
		price: RangeSchema,
		search: SearchSchema({
			fields: [
				'number',
				'customer_email',
			],
		}),
		sort: SortSchema(
			[
				'created_at',
				'amount',
			],
			{
				default: [
					{
						direction: 'desc',
						field: 'created_at',
					},
				],
			},
		),
		status: ListSchema([
			'pending',
			'paid',
			'cancelled',
		]),
		tz: TimezoneSchema,
		urgent: BooleanSchema,
	}

	const query = fromSearchParameters(
		shape,
		'status=!cancelled&amount=>=1000&created_at=>=now-30d&search=ana*&page=2',
	)
	const range = RangeSchema.parse('>=10;<=50')
	const dateRange = DateRangeSchema.parse('<=2026-12-31')

	return {
		cursor: CursorPaginationSchema().parse({
			next_cursor: 'abc',
		}),
		dateRangeQuery: dateRangeToQuery(dateRange),
		listQuery: listToQuery(queryToList<'active' | 'inactive'>('!active')),
		page: PagePaginationSchema().parse({
			page: '2',
		}),
		parsedDateRange: queryToDateRange('>=2026-01-01'),
		parsedRange: queryToRange('>=10'),
		query,
		rangeQuery: rangeToQuery(range),
		resolved: dateRange
			? resolveDateRange(dateRange, {
					now: new Date('2026-10-23T15:00:00Z'),
					timeZone: query.tz,
				})
			: undefined,
		response: PaginatedResponseSchema(
			z.object({
				id: z.string(),
			}),
		),
		schema: QuerySchema(shape),
		searchQuery: searchToQuery(query.search, [
			'number',
			'customer_email',
		]),
		sortQuery: sortToQuery(query.sort),
		tagsQuery: tagsToQuery({
			operator: 'all',
			values: [
				'vip',
			],
		}),
		url: toSearchParameters(shape, query).toString(),
	}
}

export function verifySagaContract(logger: SagaLogger) {
	const saga = new Saga('showcase', logger)

	saga.addCompensation(() => undefined)

	return saga.rollback()
}
