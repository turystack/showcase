import '@turystack/react-ui/styles.css'

import { type ComponentDefaults, Form, TuryProvider } from '@turystack/react-ui'
import { createRoot } from 'react-dom/client'

import { type CaseState, CONTROLS, SIZES, STATES } from './cases'
import { measure } from './measure'

import { JADE_CSS, THEME_DEFAULTS } from '@/data/react-ui-themes'

/**
 * The page the floating-label geometry gate drives (scripts/check-floating-
 * geometry.mjs). `?theme=default|jade` picks the theme; both float every
 * label, the way a theme turns it on through TuryProvider's `defaults`.
 * `?only=<type>` narrows the page to one control, for screenshots.
 */

const parameters = new URLSearchParams(location.search)
const theme = parameters.get('theme') === 'jade' ? 'jade' : 'default'
const only = parameters.get('only')
const sizeOnly = parameters.get('size')

const SCOPE = 'floating-geometry-theme'

/** As the Theme Lab scopes a theme: nested under a thrice-repeated class. */
function scoped(css: string) {
	const hoist =
		/@import\s+(?:url\([^)]*\)|"[^"]*"|'[^']*')[^;]*;|@font-face\s*\{[^}]*\}/gi
	const hoisted = css.match(hoist)?.join('\n') ?? ''
	const rest = css.replace(hoist, '').trim()
	return `${hoisted}\n.${SCOPE}.${SCOPE}.${SCOPE} {\n${rest}\n}`
}

const style = document.createElement('style')
style.textContent = [
	theme === 'jade' ? scoped(JADE_CSS) : '',
	// Measured at rest, not mid-animation.
	'*, *::before, *::after { transition: none !important; animation: none !important; }',
	`body { margin: 0; background: var(--background); }`,
	`.${SCOPE} { background: var(--background); color: var(--foreground); padding: 24px; display: grid; grid-template-columns: repeat(3, 320px); gap: 28px 24px; }`,
	'.floating-geometry-caption { font: 11px/1.3 monospace; color: #888; margin-bottom: 4px; }',
].join('\n')
document.head.append(style)

const defaults: ComponentDefaults =
	theme === 'jade'
		? THEME_DEFAULTS.jade
		: {
				FormField: {
					labelFloating: true,
				},
			}

function stateProps(state: CaseState) {
	return {
		description: state === 'described' ? 'Shown on the invoice' : undefined,
		error: state === 'invalid' ? 'This field is required' : undefined,
		tooltip:
			state === 'described'
				? 'The full explanation of what this field is for'
				: undefined,
	}
}

function Matrix() {
	const cells = []
	for (const size of SIZES) {
		if (sizeOnly && size !== sizeOnly) {
			continue
		}
		for (const control of CONTROLS) {
			if (only && control.type !== only) {
				continue
			}
			for (const state of STATES) {
				if (control.skip?.includes(state)) {
					continue
				}
				const id = `${theme}·${size}·${control.type}·${control.section}·${state}`
				cells.push(
					<div
						data-case={id}
						data-centered={String(control.centered === true)}
						data-model={control.valueModel}
						data-multiline={String(control.multiline === true)}
						data-pinned={String(control.pinned)}
						data-placeholder={String(control.placeholder !== false)}
						data-size={size}
						data-state={state}
						data-value={control.value}
						key={id}
					>
						<div className="floating-geometry-caption">{id}</div>
						<Form.Field
							label="Delivery address"
							{...stateProps(state)}
						>
							{control.render({
								disabled: state === 'disabled',
								filled: state === 'filled' || state === 'readonly',
								readOnly: state === 'readonly',
								size,
							})}
						</Form.Field>
					</div>,
				)
			}
		}
	}
	return <div className={SCOPE}>{cells}</div>
}

declare global {
	interface Window {
		floatingGeometry: {
			measure: typeof measure
			theme: string
		}
	}
}

window.floatingGeometry = {
	measure,
	theme,
}

const root = document.getElementById('root')
if (root) {
	createRoot(root).render(
		<TuryProvider defaults={defaults}>
			<Matrix />
		</TuryProvider>,
	)
}
