import { useLocation } from '@tanstack/react-router'
import {
	type ComponentDefaults,
	ComponentDefaultsProvider,
	PortalProvider,
} from '@turystack/react-ui'
import {
	createContext,
	type PropsWithChildren,
	useContext,
	useEffect,
	useMemo,
	useState,
} from 'react'

import {
	CUSTOM_STARTER,
	type ReactUiThemeMode,
	THEME_CSS,
	THEME_DEFAULTS,
	THEME_MODES,
} from '@/data/react-ui-themes'

/** The one <style> the Theme Lab writes; the stage's frames copy it across. */
export const THEME_LAB_STYLE_ID = 'react-ui-theme-lab'
const MODE_KEY = 'tury.theme-lab.mode'
const CSS_KEY = 'tury.theme-lab.css'

type ThemeLabValue = {
	mode: ReactUiThemeMode
	setMode: (mode: ReactUiThemeMode) => void
	/** The reader's own CSS. Kept even while another mode is showing. */
	customCss: string
	setCustomCss: (css: string) => void
	/** What is on the page right now, whichever mode produced it. */
	activeCss: string
	/** The component defaults of that mode: the theme's behaviour, not its look. */
	activeDefaults: ComponentDefaults
	reset: () => void
	/** The host the overlays of a themed surface portal into. */
	portalHost: HTMLElement | null
}

const ThemeLabContext = createContext<ThemeLabValue | null>(null)

/**
 * A private-window read can throw rather than return null, and a theme is not
 * worth taking the page down for.
 */
function read(key: string, fallback: string) {
	try {
		return window.localStorage.getItem(key) ?? fallback
	} catch {
		return fallback
	}
}

function write(key: string, value: string) {
	try {
		window.localStorage.setItem(key, value)
	} catch {
		// A viewer who blocks site data still gets the theme for this session.
	}
}

/**
 * The class a surface wears to take the Theme Lab's CSS.
 *
 * It is not `.react-ui-surface`. That class restores the library's default
 * palette, and this site's own chrome wears it too: the header library picker
 * is a react-ui DropdownMenu, portalled into the root host, which is a surface.
 * Theming every surface reskinned the picker along with the previews. Only the
 * react-ui component previews, the audience stage and the host their overlays
 * portal into wear this one, always beside `.react-ui-surface`.
 */
export const THEMED_SURFACE = 'react-ui-themed'

/**
 * Wrap the reader's CSS so it lands inside the themed scope.
 *
 * Native nesting is what makes one wrapper serve both shapes: bare declarations
 * (`--primary: red`) apply to the scope element itself, and nested rules
 * (`.button { … }`) become descendant selectors under it. Without the wrapper a
 * `:root` block would lose to `react-ui-scope.css`, which declares the same
 * tokens on `.react-ui-surface` — more specific, so it wins.
 *
 * `@import` and `@font-face` are lifted back out before the wrapper closes.
 * An import is only honoured ahead of every other rule in the sheet, and a
 * font-face nested under a selector is dropped without a word — a theme that
 * brought its own typeface would silently render in the old one.
 *
 * The class is repeated on purpose, three times. `react-ui-scope.css`
 * declares the same tokens twice: on `.react-ui-surface` `(0,1,0)` and, for
 * the dark scheme, on `.dark .react-ui-surface` `(0,2,0)`. A tie goes to
 * whichever stylesheet the browser saw last — decided by Vite's injection
 * order in dev and by a re-append on every HMR update. Doubled, the wrapper
 * tied the dark rule: a token a theme set once at the top (Slate's
 * `--border: transparent`) won in light and, depending on load order, lost in
 * dark, so borders came back for one reader and not another. Tripled to
 * `(0,3,0)` it beats both, whatever the order; a theme's own `.dark &` block
 * lands at `(0,4,0)` and still overrides its top level.
 */
/**
 * An @import cannot simply run to the next semicolon: a Google Fonts URL
 * carries them inside its own query string (`wght@400;500;600;700`). Match the
 * url()/quoted target first, then let the tail run to the real terminator.
 */
const HOISTED =
	/@import\s+(?:url\([^)]*\)|"[^"]*"|'[^']*')[^;]*;|@font-face\s*\{[^}]*\}/gi

function scoped(css: string) {
	const trimmedCss = css.trim()
	if (!trimmedCss) {
		return ''
	}

	const hoisted = css.match(HOISTED)?.join('\n') ?? ''
	const rest = css.replace(HOISTED, '').trim()

	if (!rest) {
		return hoisted
	}

	return [
		hoisted,
		`.${THEMED_SURFACE}.${THEMED_SURFACE}.${THEMED_SURFACE} {\n${rest}\n}`,
	]
		.filter(Boolean)
		.join('\n\n')
}

export function ThemeLabProvider({ children }: PropsWithChildren) {
	const [mode, setModeState] = useState<ReactUiThemeMode>(() => {
		const saved = read(MODE_KEY, 'default')
		// Storage can hold any string; an unknown mode has no CSS to look up.
		const knownMode = THEME_MODES.some((option) => option.id === saved)
		return knownMode ? (saved as ReactUiThemeMode) : 'default'
	})
	const [customCss, setCustomCssState] = useState(() =>
		read(CSS_KEY, CUSTOM_STARTER),
	)
	const [portalHost, setPortalHost] = useState<HTMLElement | null>(null)

	/**
	 * A device frame is another document on this origin: it hears the parent's
	 * writes as `storage` events, so its mode — CSS and defaults — follows a
	 * switch made on the docs page while it is open.
	 */
	useEffect(() => {
		const follow = (event: StorageEvent) => {
			if (event.key === MODE_KEY && event.newValue) {
				const knownMode = THEME_MODES.some(
					(option) => option.id === event.newValue,
				)
				if (knownMode) {
					setModeState(event.newValue as ReactUiThemeMode)
				}
			}
			if (event.key === CSS_KEY && event.newValue !== null) {
				setCustomCssState(event.newValue)
			}
		}
		window.addEventListener('storage', follow)
		return () => window.removeEventListener('storage', follow)
	}, [])

	const activeCss = useMemo(() => {
		if (mode === 'default') {
			return ''
		}
		if (mode === 'custom') {
			return customCss
		}
		return THEME_CSS[mode]
	}, [
		customCss,
		mode,
	])

	/**
	 * One <style> element, rewritten in place. Appending a new one per keystroke
	 * would leave the cascade deciding between a dozen stale copies.
	 */
	useEffect(() => {
		let tag = document.getElementById(
			THEME_LAB_STYLE_ID,
		) as HTMLStyleElement | null

		if (!tag) {
			tag = document.createElement('style')
			tag.id = THEME_LAB_STYLE_ID
			document.head.append(tag)
		}

		tag.textContent = scoped(activeCss)
	}, [
		activeCss,
	])

	const value = useMemo<ThemeLabValue>(
		() => ({
			activeCss,
			activeDefaults: THEME_DEFAULTS[mode],
			customCss,
			mode,
			portalHost,
			reset: () => {
				setModeState('default')
				setCustomCssState(CUSTOM_STARTER)
				write(MODE_KEY, 'default')
				write(CSS_KEY, CUSTOM_STARTER)
			},
			setCustomCss: (css) => {
				setCustomCssState(css)
				write(CSS_KEY, css)
			},
			setMode: (next) => {
				setModeState(next)
				write(MODE_KEY, next)
			},
		}),
		[
			activeCss,
			customCss,
			mode,
			portalHost,
		],
	)

	return (
		<ThemeLabContext value={value}>
			{children}
			{/* Overlays opened from a themed surface mount here, inside the theme. */}
			<div
				className={`react-ui-surface ${THEMED_SURFACE}`}
				ref={setPortalHost}
			/>
		</ThemeLabContext>
	)
}

export function useThemeLab() {
	const context = useContext(ThemeLabContext)

	if (!context) {
		throw new Error('useThemeLab must be used inside ThemeLabProvider')
	}

	return context
}

/**
 * Whether the current page is one the Theme Lab may reach.
 *
 * Only `@turystack/react-ui` is themed: its component and hook pages and its
 * audiences. Other libraries (react-charts, react-icons) reuse the same preview
 * frame and must keep the library's default look.
 */
export function useThemedPage() {
	return useLocation({
		select: (location) =>
			location.pathname === '/libs/react-ui' ||
			location.pathname.startsWith('/libs/react-ui/'),
	})
}

/**
 * Sends the overlays of everything inside it to the themed host.
 *
 * The root `TuryProvider` points every portal at the chrome's host, which is
 * deliberately unthemed. A Select or Modal opened from a preview has to leave
 * that subtree and still wear the theme, so the preview re-points it here.
 */
export function ThemedPortals({ children }: PropsWithChildren) {
	const { portalHost } = useThemeLab()

	return <PortalProvider container={portalHost}>{children}</PortalProvider>
}

/**
 * Hands the components inside a themed surface the active theme's defaults,
 * as a product's `TuryProvider` hands them its theme's `defaults.json`: Jade's
 * floating labels are behaviour, so they arrive here and never through CSS.
 */
export function ThemedDefaults({ children }: PropsWithChildren) {
	const { activeDefaults } = useThemeLab()

	return (
		<ComponentDefaultsProvider defaults={activeDefaults}>
			{children}
		</ComponentDefaultsProvider>
	)
}
