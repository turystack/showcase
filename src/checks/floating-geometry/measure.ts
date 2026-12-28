/**
 * The rules of a floating label, read off the real layout with
 * getBoundingClientRect. Every rule is a number compared within one pixel —
 * nothing here looks at a class name to decide whether a field is right.
 *
 * R1 resting: the label stands centred in the control's box and starts where
 *    the value text starts.
 * R2 floated: the label and the value (or the placeholder) are one block
 *    centred in the box — the gap above the label equals the gap under the
 *    value, the value starts right under the label, and both start at the
 *    same x.
 * R3 sections: centred in the box; neither the label nor the text runs under
 *    one.
 * R4 no shift: the box keeps its height, and the value its line, when the
 *    label floats.
 * R5 textarea: the resting label sits in the middle of the empty box, the
 *    floated one right above the first line, one padding below the top border.
 * R6 pinned: a control whose own piece holds the label up never rests it.
 * R7 sm: a sm field never floats; its label stacks above the control.
 * R8 help: a floating field with help keeps the control full width, draws no
 *    help button and writes the tooltip text on a hint line under it.
 */

export type Failure = {
	id: string
	rule: string
	detail: string
}

export type Report = {
	fields: number
	measured: number
	failures: Failure[]
}

const TOLERANCE = 1

type Box = {
	top: number
	bottom: number
	left: number
	right: number
	height: number
	width: number
}

function rectOf(element: Element): Box {
	const rect = element.getBoundingClientRect()
	return {
		bottom: rect.bottom,
		height: rect.height,
		left: rect.left,
		right: rect.right,
		top: rect.top,
		width: rect.width,
	}
}

function px(value: string): number {
	return Number.parseFloat(value) || 0
}

/** The element's content box: its rect without border and padding. */
function contentOf(element: Element): Box {
	const rect = rectOf(element)
	const style = getComputedStyle(element)
	const top = rect.top + px(style.borderTopWidth) + px(style.paddingTop)
	const bottom =
		rect.bottom - px(style.borderBottomWidth) - px(style.paddingBottom)
	const left = rect.left + px(style.borderLeftWidth) + px(style.paddingLeft)
	const right = rect.right - px(style.borderRightWidth) - px(style.paddingRight)
	return {
		bottom,
		height: bottom - top,
		left,
		right,
		top,
		width: right - left,
	}
}

function lineHeightOf(element: Element): number {
	const style = getComputedStyle(element)
	const lineHeight = px(style.lineHeight)
	return lineHeight || px(style.fontSize) * 1.2
}

/** The value's line: where its text sits, whichever element paints it. */
function valueLineOf(element: Element, model: string): Box {
	// A chip (a tag, a chosen option) is the value itself, edge to edge.
	if (element.classList.contains('badge-root')) {
		return rectOf(element)
	}
	const content = contentOf(element)
	const line = lineHeightOf(element)
	if (model === 'first-line') {
		return {
			...content,
			bottom: content.top + line,
			height: line,
		}
	}
	if (model === 'input') {
		const top = content.top + (content.height - line) / 2
		return {
			...content,
			bottom: top + line,
			height: line,
			top,
		}
	}
	return content
}

/** The label's text, not its lane: where the first glyph starts. */
function labelTextOf(label: Element): Box {
	const range = document.createRange()
	range.selectNodeContents(label)
	const rects = [
		...range.getClientRects(),
	].filter((rect) => rect.width > 0)
	const first = rects[0]
	if (!first) {
		return rectOf(label)
	}
	const left = Math.min(...rects.map((rect) => rect.left))
	const right = Math.max(...rects.map((rect) => rect.right))
	return {
		bottom: first.bottom,
		height: first.height,
		left,
		right,
		top: first.top,
		width: right - left,
	}
}

const BOX =
	'.input-field, .textarea-field, .select-trigger, .tags-input-root, .number-input-group, .color-picker-trigger'

const SECTIONS = [
	'[data-testid$="-section-left"]',
	'[data-testid$="-section-right"]',
	'.select-left-section',
	'.select-right-section',
	'.select-trigger-icon',
	'[data-testid="select-clear"]',
	'.select-trigger > .loader',
	'.number-input-step-button',
	'.color-picker-preview-swatch',
	'.color-picker-chevron',
].join(', ')

function frames() {
	return new Promise<void>((resolve) => {
		requestAnimationFrame(() => {
			requestAnimationFrame(() => resolve())
		})
	})
}

type Snapshot = {
	field: Box
	box: Box
	label: Box
	labelText: Box
	resting: boolean
	value: Box
	valueElement: Element
}

function fieldTop(snap: Snapshot) {
	return snap.field.top
}

export async function measure(): Promise<Report> {
	const failures: Failure[] = []
	let measured = 0

	function check(id: string, rule: string, ok: boolean, detail: string) {
		measured += 1
		if (!ok) {
			failures.push({
				detail,
				id,
				rule,
			})
		}
	}

	function near(a: number, b: number) {
		return Math.abs(a - b) <= TOLERANCE
	}

	const expectedHeights = new Map<string, number>()
	function tokenHeight(scope: Element, size: string) {
		const key = `${size}`
		const known = expectedHeights.get(key)
		if (known !== undefined) {
			return known
		}
		const probe = document.createElement('div')
		probe.style.height = `var(--field-height-${size})`
		probe.style.position = 'absolute'
		scope.append(probe)
		const height = probe.getBoundingClientRect().height
		probe.remove()
		expectedHeights.set(key, height)
		return height
	}

	function snapshot(field: Element, valueSelector: string, model: string) {
		const label = field.querySelector('label.label-root')
		const box = field.querySelector(BOX)
		const valueElement = field.querySelector(valueSelector)
		if (!label || !box || !valueElement) {
			return null
		}
		return {
			box: rectOf(box),
			field: rectOf(field),
			label: rectOf(label),
			labelText: labelTextOf(label),
			resting: label.hasAttribute('data-resting'),
			value: valueLineOf(valueElement, model),
			valueElement,
		} satisfies Snapshot
	}

	const cases = [
		...document.querySelectorAll<HTMLElement>('[data-case]'),
	]

	for (const element of cases) {
		const id = element.dataset.case as string
		const size = element.dataset.size as string
		const state = element.dataset.state as string
		const pinned = element.dataset.pinned === 'true'
		const multiline = element.dataset.multiline === 'true'
		const centered = element.dataset.centered === 'true'
		const valueSelector = element.dataset.value as string
		const model = element.dataset.model as string
		const field = element.querySelector('.form-field')
		const label = field?.querySelector('label.label-root')
		const box = field?.querySelector(BOX)
		if (!field || !label || !box) {
			check(id, 'render', false, 'no field, label or box rendered')
			continue
		}

		// R7: a sm field never floats.
		if (size === 'sm') {
			const floating = label.classList.contains('form-floating-label')
			check(id, 'R7 sm stacks', !floating, 'a sm label floats')
			check(
				id,
				'R7 sm stacks',
				rectOf(label).bottom <= rectOf(box).top + TOLERANCE,
				`label bottom ${rectOf(label).bottom} below box top ${rectOf(box).top}`,
			)
			continue
		}

		const floating = label.classList.contains('form-floating-label')
		check(id, 'floats', floating, 'a md/lg label does not float')
		if (!floating) {
			continue
		}

		// R4: the box is its size's height.
		const expected = tokenHeight(element, size)
		check(
			id,
			'R4 box height',
			multiline || near(rectOf(box).height, expected),
			`box ${rectOf(box).height}px, token ${expected}px`,
		)

		const checkSnapshot = (snap: Snapshot, phase: string) => {
			const tag = `${id} · ${phase}`
			// A loading or disabled control takes no focus: it keeps resting.
			const focusTaken =
				phase === 'focused' && field.contains(document.activeElement)
			const wantRest =
				!focusTaken && !pinned && state !== 'filled' && state !== 'readonly'
			// R6 / R1 / R2: rests only when empty, unfocused and unpinned.
			check(
				tag,
				pinned ? 'R6 pinned' : 'R1/R2 state',
				snap.resting === wantRest,
				`data-resting=${snap.resting}, expected ${wantRest}`,
			)

			// Horizontal: the label starts where the value starts (or both are
			// centred).
			if (centered) {
				const labelCentre = (snap.labelText.left + snap.labelText.right) / 2
				const valueCentre = (snap.value.left + snap.value.right) / 2
				check(
					tag,
					'R2 x centred',
					near(labelCentre, valueCentre),
					`label centre ${labelCentre.toFixed(1)}, value centre ${valueCentre.toFixed(1)}`,
				)
			} else {
				check(
					tag,
					snap.resting ? 'R1 x' : 'R2 x',
					near(snap.labelText.left, snap.value.left),
					`label text at ${snap.labelText.left.toFixed(1)}, value at ${snap.value.left.toFixed(1)}`,
				)
			}

			if (multiline) {
				const textarea = snap.valueElement
				const style = getComputedStyle(textarea)
				if (snap.resting) {
					const above = snap.label.top - snap.box.top
					const below = snap.box.bottom - snap.label.bottom
					check(
						tag,
						'R5 resting centred',
						near(above, below),
						`${above.toFixed(1)} above the label, ${below.toFixed(1)} below`,
					)
				} else {
					check(
						tag,
						'R5 floated above first line',
						near(snap.label.bottom, snap.value.top),
						`label bottom ${snap.label.bottom.toFixed(1)}, first line ${snap.value.top.toFixed(1)}`,
					)
					const topGap = snap.label.top - snap.box.top
					const bottomGap =
						px(style.borderBottomWidth) + px(style.paddingBottom)
					check(
						tag,
						'R5 padding',
						near(topGap, bottomGap),
						`gap above label ${topGap.toFixed(1)}, bottom padding ${bottomGap.toFixed(1)}`,
					)
				}
			}

			// A one-line box centres its sections; a textarea stands them on
			// its first line.
			const boxCentre =
				multiline && !snap.resting
					? (snap.value.top + snap.value.bottom) / 2
					: (snap.box.top + snap.box.bottom) / 2
			// R5 covered a textarea label's vertical place.
			if (!multiline && snap.resting) {
				const labelCentre = (snap.label.top + snap.label.bottom) / 2
				check(
					tag,
					'R1 centred',
					near(labelCentre, boxCentre),
					`label centre ${labelCentre.toFixed(1)}, box centre ${boxCentre.toFixed(1)}`,
				)
			} else if (!multiline) {
				const gapTop = snap.label.top - snap.box.top
				const gapBottom = snap.box.bottom - snap.value.bottom
				check(
					tag,
					'R2 block centred',
					near(gapTop, gapBottom),
					`gap above label ${gapTop.toFixed(1)}, under value ${gapBottom.toFixed(1)}`,
				)
				check(
					tag,
					'R2 value under label',
					near(snap.label.bottom, snap.value.top),
					`label bottom ${snap.label.bottom.toFixed(1)}, value top ${snap.value.top.toFixed(1)}`,
				)
			}

			// R3: sections centred in the box; the label lane and the text
			// stay clear of them.
			const text = contentOf(snap.valueElement)
			const host = box.closest('[data-case]') as Element
			for (const section of host.querySelectorAll(SECTIONS)) {
				const rect = rectOf(section)
				if (rect.width === 0 || rect.height === 0) {
					continue
				}
				const centre = (rect.top + rect.bottom) / 2
				const name =
					section.getAttribute('data-testid') ??
					section.classList[0] ??
					'section'
				check(
					tag,
					'R3 section centred',
					near(centre, boxCentre),
					`${name} centre ${centre.toFixed(1)}, box centre ${boxCentre.toFixed(1)}`,
				)
				const onLeft = rect.right <= (snap.box.left + snap.box.right) / 2
				if (onLeft) {
					check(
						tag,
						'R3 label clear of section',
						snap.label.left >= rect.right - TOLERANCE,
						`label lane starts ${snap.label.left.toFixed(1)} under ${name} ending ${rect.right.toFixed(1)}`,
					)
					check(
						tag,
						'R3 text clear of section',
						text.left >= rect.right - TOLERANCE,
						`text starts ${text.left.toFixed(1)} under ${name} ending ${rect.right.toFixed(1)}`,
					)
				} else if (
					rect.left >= snap.box.left &&
					rect.right <= snap.box.right + TOLERANCE
				) {
					check(
						tag,
						'R3 label clear of section',
						snap.label.right <= rect.left + TOLERANCE,
						`label lane ends ${snap.label.right.toFixed(1)} under ${name} starting ${rect.left.toFixed(1)}`,
					)
					check(
						tag,
						'R3 text clear of section',
						text.right <= rect.left + TOLERANCE,
						`text ends ${text.right.toFixed(1)} under ${name} starting ${rect.left.toFixed(1)}`,
					)
				}
			}
		}

		const first = snapshot(field, valueSelector, model)
		if (!first) {
			check(id, 'render', false, `no value element ${valueSelector}`)
			continue
		}
		checkSnapshot(first, 'unfocused')

		// Focus: the label floats, the box and the value line do not move.
		if (state === 'empty' || state === 'filled') {
			const target =
				(label.getAttribute('for') &&
					document.getElementById(label.getAttribute('for') as string)) ||
				field.querySelector<HTMLElement>(
					'input:not([type=hidden]), textarea, button',
				)
			;(target as HTMLElement | null)?.focus({
				preventScroll: true,
			})
			await frames()
			const focused = snapshot(field, valueSelector, model)
			if (!focused) {
				check(id, 'render', false, 'value element gone on focus')
				continue
			}
			checkSnapshot(focused, 'focused')
			check(
				`${id} · focused`,
				'R4 no shift',
				near(focused.box.height, first.box.height) &&
					near(
						focused.box.top - fieldTop(focused),
						first.box.top - fieldTop(first),
					),
				`box +${(first.box.top - fieldTop(first)).toFixed(1)}/${first.box.height} → +${(focused.box.top - fieldTop(focused)).toFixed(1)}/${focused.box.height}`,
			)
			if (state === 'empty') {
				// The placeholder shows on focus, on the value's line.
				const placeholder =
					focused.valueElement instanceof HTMLInputElement ||
					focused.valueElement instanceof HTMLTextAreaElement
						? focused.valueElement.placeholder
						: (focused.valueElement.textContent ?? '')
				const hasPlaceholder = element.dataset.placeholder === 'true'
				if (hasPlaceholder && field.contains(document.activeElement)) {
					check(
						`${id} · focused`,
						'R2 placeholder shows',
						placeholder.trim() !== '',
						'no placeholder once the label floats',
					)
				}
			}
			if (state === 'filled' || model !== 'content') {
				check(
					`${id} · focused`,
					'R4 value line still',
					near(
						focused.value.top - focused.box.top,
						first.value.top - first.box.top,
					),
					`value line at +${(first.value.top - first.box.top).toFixed(1)} → +${(focused.value.top - focused.box.top).toFixed(1)}`,
				)
			}
			if (state === 'empty' && !pinned) {
				// The caret's line is where a typed value will sit: compare with
				// the filled twin of this case.
				const twin = document.querySelector(
					`[data-case="${id.replace(/·empty$/, '·filled')}"]`,
				)
				const twinField = twin?.querySelector('.form-field')
				const twinValue = twinField
					? snapshot(twinField, valueSelector, model)
					: null
				if (twinValue && model !== 'content') {
					check(
						`${id} · focused`,
						'R4 caret on the value line',
						near(
							focused.value.top - focused.box.top,
							twinValue.value.top - twinValue.box.top,
						),
						`empty line at +${(focused.value.top - focused.box.top).toFixed(1)}, filled at +${(twinValue.value.top - twinValue.box.top).toFixed(1)}`,
					)
				}
			}
			;(document.activeElement as HTMLElement | null)?.blur()
			await frames()
		}

		// R8: the tooltip written on a hint line under the control, no help
		// button, the control full width.
		if (state === 'described') {
			const help = field.querySelector('[data-testid="form-field-help"]')
			const control = field.querySelector('.form-floating-control')
			const hint = field.querySelector('.form-floating-hint')
			const hintText = field.querySelector('.form-floating-hint-text')
			check(
				id,
				'R8 no help button',
				help === null,
				help ? 'a help button is still drawn' : 'none',
			)
			if (!control || !hint || !hintText) {
				check(
					id,
					'R8 explanation on hint line',
					false,
					'no control or hint line',
				)
			} else {
				const fieldBox = rectOf(field)
				const controlBox = rectOf(control)
				const hintBox = rectOf(hint)
				check(
					id,
					'R8 control full width',
					near(controlBox.width, fieldBox.width),
					`control ${controlBox.width.toFixed(1)}px, field ${fieldBox.width.toFixed(1)}px`,
				)
				check(
					id,
					'R8 hint under control',
					hintBox.top >= controlBox.bottom - TOLERANCE,
					`hint top ${hintBox.top.toFixed(1)}, control bottom ${controlBox.bottom.toFixed(1)}`,
				)
			}
		}
	}

	return {
		failures,
		fields: cases.length,
		measured,
	}
}
