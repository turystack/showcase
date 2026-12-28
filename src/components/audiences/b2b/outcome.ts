import type { DataOutcome } from '@turystack/react-hooks'
import { useState } from 'react'

/**
 * The outcome a screen starts in. The showcase has no server, so each
 * variant picks the state its read is in, in UST-10's vocabulary.
 */
export type MockStatus =
	| 'pending'
	| 'denied'
	| 'not_found'
	| 'error'
	| 'empty'
	| 'success'

/**
 * A read's outcome for a screen with no server behind it. `retry` puts the
 * read back to pending, then lands it — the way a transient failure that
 * passes would. `reason` is the dictionary sentence a denial or a missing
 * record carries.
 */
export function useMockOutcome<T>(
	data: T,
	initial: MockStatus,
	reason = '',
): DataOutcome<T> {
	const [status, setStatus] = useState<MockStatus>(initial)
	const retry = () => {
		setStatus('pending')
		setTimeout(() => setStatus('success'), 900)
	}

	switch (status) {
		case 'pending':
			return {
				retry,
				status,
			}
		case 'denied':
		case 'not_found':
			return {
				reason,
				retry,
				status,
			}
		case 'error':
			return {
				error: new Error('request.timeout'),
				retry,
				status,
			}
		case 'empty':
			return {
				retry,
				status,
			}
		default:
			return {
				data,
				refreshing: false,
				retry,
				status: 'success',
			}
	}
}
