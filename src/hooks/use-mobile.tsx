import { useEffect, useState } from 'react'

const MOBILE_BREAKPOINT = 768

const isMobileNow = () => window.innerWidth < MOBILE_BREAKPOINT

/** Right on the first render, so nothing opens as if the phone were a desktop. */
export function useIsMobile() {
	const [isMobile, setIsMobile] = useState(isMobileNow)

	useEffect(() => {
		const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
		const onChange = () => {
			setIsMobile(isMobileNow())
		}
		mql.addEventListener('change', onChange)
		return () => mql.removeEventListener('change', onChange)
	}, [])

	return isMobile
}
