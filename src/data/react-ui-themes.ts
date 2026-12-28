/**
 * Custom CSS the site can drop over react-ui, live.
 *
 * Six modes: what the library ships, four themes a real product would ship,
 * and a box the reader pastes their own into. The themes are the
 * documentation: each is what a team would actually write, and between them
 * they use both levers a theme has:
 *
 *   1. **Root tokens** — the shadcn-shaped variables (`--primary`, `--radius`,
 *      `--background`…). Change one and every component that reads it moves at
 *      once, because none of them hardcode a colour.
 *   2. **Component classes** — every `tv()` base in react-ui opens with a
 *      semantic class (`.button`, `.card-root`, `.select-trigger`,
 *      `.layout-sidebar-menu-button`). Those are the hook for what a token
 *      cannot express: a pill on one control, a frame removed from another.
 *
 * Graphite is mostly the first lever: the default neutrals plus one brand
 * colour, which is how most products start. Pebble and Slate lean on the
 * second, and both drop the frames: Pebble parts surfaces with a soft lift and
 * rounds every control into a pill; Slate squares every corner and parts
 * surfaces by tone alone — no line, no radius, no shadow. Jade is a real
 * product's theme carried over: a grey canvas with white surfaces and one
 * loud green, ported token by token from an existing design system.
 *
 * ## Why every token is written twice
 *
 * The site and the library both compile Tailwind, and they disagree about which
 * variable a utility reads:
 *
 *     react-ui   .bg-primary { background-color: var(--primary) }
 *     showcase    .bg-primary { background-color: var(--color-primary) }
 *
 * The showcase's stylesheet is imported second and wins, so setting only
 * `--primary` moves the library's own rules and leaves every utility the site
 * compiled untouched — a button that changes its focus ring and keeps its old
 * background. Both names have to be set together. `react-ui-scope.css` already
 * does this, and anything layered on top of it must too.
 *
 * ## Attached fields, when a theme sets a radius by hand
 *
 * CurrencyInput's symbol, PhoneInput's country and DocumentInput's type sit
 * glued to `.input-field` as one control: the library squares the touching
 * corners. A theme that writes `border-radius` on `.input-field` or `.button`
 * for all four corners overrides that and breaks the group into two boxes
 * with a gap (Pebble's pill did, 2026-11-21). So a theme that rounds or
 * squares controls by hand also writes the attached pair: the addon takes the
 * radius on its outer corners and 0 where it touches, the field takes 0 on
 * that side, the addon wears the field's fill, border and height, and follows
 * its focus and invalid tint. Pebble, Slate and Jade below are the examples;
 * check every addon at sm, md and lg, light and dark, before shipping a theme.
 */

import type { ComponentDefaults } from '@turystack/react-ui'

import { buildCustomStarter } from '@/data/react-ui-theme-prompt'

export type ReactUiThemeMode =
	| 'default'
	| 'graphite'
	| 'pebble'
	| 'slate'
	| 'jade'
	| 'custom'

/**
 * Graphite: the default neutrals with one brand colour.
 *
 * Nothing about the layout moves — page, card and sidebar keep the library's
 * greys. What changes is everything that signals: the primary button, the
 * active nav item's icon, the focus ring and the first chart series all turn
 * the same blue. Dialogs and sheets sit a step off the page in light, so a
 * modal over a white page still reads as a separate surface.
 */
export const GRAPHITE_CSS = `/* turystack:theme graphite */
/* ── 1. Root tokens ── */
/* Write both names: --x for react-ui's rules, --color-x for the site's. */
--primary: oklch(0.488 0.243 264.376);
--color-primary: oklch(0.488 0.243 264.376);
--primary-foreground: oklch(0.985 0 0);
--color-primary-foreground: oklch(0.985 0 0);

--ring: oklch(0.623 0.214 259.815);
--color-ring: oklch(0.623 0.214 259.815);

--sidebar-primary: oklch(0.488 0.243 264.376);
--color-sidebar-primary: oklch(0.488 0.243 264.376);
--sidebar-ring: oklch(0.623 0.214 259.815);
--color-sidebar-ring: oklch(0.623 0.214 259.815);

/* One blue leads; the rest stay quiet so the brand series is the loud one. */
--chart-1: oklch(0.488 0.243 264.376);
--color-chart-1: oklch(0.488 0.243 264.376);
--chart-2: oklch(0.707 0.165 254.624);
--color-chart-2: oklch(0.707 0.165 254.624);
--chart-3: oklch(0.556 0 0);
--color-chart-3: oklch(0.556 0 0);
--chart-4: oklch(0.769 0.188 70.08);
--color-chart-4: oklch(0.769 0.188 70.08);
--chart-5: oklch(0.6 0.118 184.704);
--color-chart-5: oklch(0.6 0.118 184.704);

/* Dark: a light blue with dark text, as the library's own dark primary is.
   A saturated mid blue held white text but fell to 3.8:1 as link text. */
.dark & {
  --primary: oklch(0.707 0.165 254.624);
  --color-primary: oklch(0.707 0.165 254.624);
  --primary-foreground: oklch(0.145 0 0);
  --color-primary-foreground: oklch(0.145 0 0);
  --ring: oklch(0.809 0.105 251.813);
  --color-ring: oklch(0.809 0.105 251.813);
  --sidebar-primary: oklch(0.707 0.165 254.624);
  --color-sidebar-primary: oklch(0.707 0.165 254.624);
  --sidebar-primary-foreground: oklch(0.145 0 0);
  --color-sidebar-primary-foreground: oklch(0.145 0 0);
  --chart-1: oklch(0.623 0.214 259.815);
  --color-chart-1: oklch(0.623 0.214 259.815);
  --chart-2: oklch(0.882 0.059 254.128);
  --color-chart-2: oklch(0.882 0.059 254.128);
  --chart-3: oklch(0.708 0 0);
  --color-chart-3: oklch(0.708 0 0);
}

/* ── 2. Component classes ── */
/* Dialogs and sheets paint with --popover. Re-pointed on the popup alone,
   so menus and selects keep a white surface. */
.modal-popup,
.sheet-popup,
.confirm-popup {
  --popover: oklch(0.985 0 0);
  --color-popover: oklch(0.985 0 0);
}

.dark & .modal-popup,
.dark & .sheet-popup,
.dark & .confirm-popup {
  --popover: oklch(0.205 0 0);
  --color-popover: oklch(0.205 0 0);
}

/* The active nav item carries the brand on its icon, not on a fill. */
.layout-sidebar-menu-button[data-active] svg {
  color: var(--sidebar-primary);
}`

/**
 * Pebble: no frames, round controls, warm stone.
 *
 * Surfaces part by tone and depth instead of by an outline: the page and
 * sidebar share one warm grey, cards are a lighter stone lifted by a soft
 * shadow, and fields are filled instead of framed. Every control a hand
 * presses — button, field, select, tab, nav item — is a pill; containers get a
 * large radius, because a pill-shaped card reads as a button.
 *
 * --border survives as a hairline for what has to stay ruled: table rows,
 * separators. Filled fields part from a card by tone and fall short of the
 * 3:1 a boundary needs, so the focus ring is what marks them — it is wide and
 * in the primary colour.
 */
export const PEBBLE_CSS = `/* turystack:theme pebble */
/* ── 1. Root tokens ── */
--radius: 1rem;
--color-radius: 1rem;

--background: oklch(0.97 0.005 85);
--color-background: oklch(0.97 0.005 85);
--foreground: oklch(0.22 0.01 70);
--color-foreground: oklch(0.22 0.01 70);
--card: oklch(0.995 0.002 85);
--color-card: oklch(0.995 0.002 85);
--card-foreground: oklch(0.22 0.01 70);
--color-card-foreground: oklch(0.22 0.01 70);
--popover: oklch(0.995 0.002 85);
--color-popover: oklch(0.995 0.002 85);
--popover-foreground: oklch(0.22 0.01 70);
--color-popover-foreground: oklch(0.22 0.01 70);

--primary: oklch(0.5 0.085 158);
--color-primary: oklch(0.5 0.085 158);
--primary-foreground: oklch(0.99 0 0);
--color-primary-foreground: oklch(0.99 0 0);
--secondary: oklch(0.93 0.007 85);
--color-secondary: oklch(0.93 0.007 85);
--secondary-foreground: oklch(0.22 0.01 70);
--color-secondary-foreground: oklch(0.22 0.01 70);
--muted: oklch(0.93 0.007 85);
--color-muted: oklch(0.93 0.007 85);
--muted-foreground: oklch(0.5 0.012 70);
--color-muted-foreground: oklch(0.5 0.012 70);
--accent: oklch(0.93 0.007 85);
--color-accent: oklch(0.93 0.007 85);
--accent-foreground: oklch(0.22 0.01 70);
--color-accent-foreground: oklch(0.22 0.01 70);

--border: oklch(0.22 0.01 70 / 8%);
--color-border: oklch(0.22 0.01 70 / 8%);
/* Fields frame in their own fill, so the edge disappears; the outline
   button's dark tint (input/30) still has something to show. */
--input: var(--muted);
--color-input: var(--muted);
/* Opaque: utilities already halve it (ring-ring/50), and on a frameless
   field the ring and the focus border are the only edge there is. */
--ring: oklch(0.5 0.085 158);
--color-ring: oklch(0.5 0.085 158);

--sidebar: oklch(0.97 0.005 85);
--color-sidebar: oklch(0.97 0.005 85);
--sidebar-foreground: oklch(0.22 0.01 70);
--color-sidebar-foreground: oklch(0.22 0.01 70);
--sidebar-primary: oklch(0.5 0.085 158);
--color-sidebar-primary: oklch(0.5 0.085 158);
--sidebar-primary-foreground: oklch(0.99 0 0);
--color-sidebar-primary-foreground: oklch(0.99 0 0);
--sidebar-accent: oklch(0.995 0.002 85);
--color-sidebar-accent: oklch(0.995 0.002 85);
--sidebar-accent-foreground: oklch(0.22 0.01 70);
--color-sidebar-accent-foreground: oklch(0.22 0.01 70);
/* Kept as a hairline: separators and sub-menu guides read it. The rail's
   own edge is removed below instead. */
--sidebar-border: oklch(0.22 0.01 70 / 8%);
--color-sidebar-border: oklch(0.22 0.01 70 / 8%);

/* Depth replaces the outline: wide and faint, never a hard edge. */
--elevation-sm: 0 1px 2px oklch(0.3 0.02 70 / 4%), 0 4px 16px -4px oklch(0.3 0.02 70 / 8%);
--color-elevation-sm: 0 1px 2px oklch(0.3 0.02 70 / 4%), 0 4px 16px -4px oklch(0.3 0.02 70 / 8%);

--chart-1: oklch(0.5 0.085 158);
--color-chart-1: oklch(0.5 0.085 158);
--chart-2: oklch(0.65 0.12 45);
--color-chart-2: oklch(0.65 0.12 45);
--chart-3: oklch(0.78 0.11 85);
--color-chart-3: oklch(0.78 0.11 85);
--chart-4: oklch(0.55 0.06 240);
--color-chart-4: oklch(0.55 0.06 240);
--chart-5: oklch(0.7 0.06 158);
--color-chart-5: oklch(0.7 0.06 158);

/* Dark: warm charcoal, not black, so the stone carries through. */
.dark & {
  --background: oklch(0.2 0.007 70);
  --color-background: oklch(0.2 0.007 70);
  --foreground: oklch(0.96 0.005 85);
  --color-foreground: oklch(0.96 0.005 85);
  --card: oklch(0.25 0.008 70);
  --color-card: oklch(0.25 0.008 70);
  --card-foreground: oklch(0.96 0.005 85);
  --color-card-foreground: oklch(0.96 0.005 85);
  --popover: oklch(0.25 0.008 70);
  --color-popover: oklch(0.25 0.008 70);
  --popover-foreground: oklch(0.96 0.005 85);
  --color-popover-foreground: oklch(0.96 0.005 85);

  --primary: oklch(0.8 0.09 158);
  --color-primary: oklch(0.8 0.09 158);
  --primary-foreground: oklch(0.2 0.02 158);
  --color-primary-foreground: oklch(0.2 0.02 158);
  --secondary: oklch(0.3 0.008 70);
  --color-secondary: oklch(0.3 0.008 70);
  --secondary-foreground: oklch(0.96 0.005 85);
  --color-secondary-foreground: oklch(0.96 0.005 85);
  --muted: oklch(0.3 0.008 70);
  --color-muted: oklch(0.3 0.008 70);
  --muted-foreground: oklch(0.72 0.01 80);
  --color-muted-foreground: oklch(0.72 0.01 80);
  --accent: oklch(0.3 0.008 70);
  --color-accent: oklch(0.3 0.008 70);
  --accent-foreground: oklch(0.96 0.005 85);
  --color-accent-foreground: oklch(0.96 0.005 85);

  --border: oklch(1 0 0 / 7%);
  --color-border: oklch(1 0 0 / 7%);
  --ring: oklch(0.8 0.09 158);
  --color-ring: oklch(0.8 0.09 158);

  --sidebar: oklch(0.2 0.007 70);
  --color-sidebar: oklch(0.2 0.007 70);
  --sidebar-foreground: oklch(0.96 0.005 85);
  --color-sidebar-foreground: oklch(0.96 0.005 85);
  --sidebar-primary: oklch(0.8 0.09 158);
  --color-sidebar-primary: oklch(0.8 0.09 158);
  --sidebar-primary-foreground: oklch(0.2 0.02 158);
  --color-sidebar-primary-foreground: oklch(0.2 0.02 158);
  --sidebar-accent: oklch(0.25 0.008 70);
  --color-sidebar-accent: oklch(0.25 0.008 70);
  --sidebar-accent-foreground: oklch(0.96 0.005 85);
  --color-sidebar-accent-foreground: oklch(0.96 0.005 85);

  --elevation-sm: 0 1px 2px oklch(0 0 0 / 20%), 0 6px 20px -6px oklch(0 0 0 / 35%);
  --color-elevation-sm: 0 1px 2px oklch(0 0 0 / 20%), 0 6px 20px -6px oklch(0 0 0 / 35%);

  --chart-1: oklch(0.8 0.09 158);
  --color-chart-1: oklch(0.8 0.09 158);
  --chart-2: oklch(0.74 0.12 45);
  --color-chart-2: oklch(0.74 0.12 45);
  --chart-3: oklch(0.84 0.1 85);
  --color-chart-3: oklch(0.84 0.1 85);
  --chart-4: oklch(0.7 0.07 240);
  --color-chart-4: oklch(0.7 0.07 240);
  --chart-5: oklch(0.6 0.05 158);
  --color-chart-5: oklch(0.6 0.05 158);
}

/* ── 2. Component classes ── */
/* Pills: everything a hand presses. */
.button,
.input-field,
.select-trigger,
.segmented-control,
.segmented-control-segment,
.tabs-list:not([data-variant="line"]) .tabs-trigger,
.toggle,
.layout-sidebar-menu-button,
.search-field-box,
.spotlight-search-field {
  border-radius: 9999px;
}

/* A small checkbox at the theme radius rounds into a circle and reads as a
   radio. Pin it square-ish. */
.checkbox-box {
  border-radius: 4px;
}

/* Fields are filled, not framed. A ghost field stays bare, and a disabled
   one drops to half the fill so it still reads as off. */
.input-field:not([data-variant="ghost"] *),
.textarea-field:not([data-variant="ghost"] *),
.select-trigger:not([data-variant="ghost"] *),
.spotlight-search-field {
  background-color: var(--muted);
}

.input-field:disabled,
.textarea-field:disabled,
.select-trigger:disabled,
.select-trigger[data-disabled] {
  background-color: color-mix(in oklch, var(--muted) 50%, transparent);
}

/* A field that opens with a piece of its own (the currency symbol, the
   country or document picker) is one pill, not two. The pill rule rounds
   all four corners of both; the piece keeps the start, the field the end,
   and the piece wears the field's fill so the seam shows no gap. */
:is(.currency-input-root, .phone-input-root, .document-input-root)
  :is(.currency-input-symbol, .currency-input-trigger, .phone-input-trigger, .document-input-trigger) {
  border-start-start-radius: 9999px;
  border-end-start-radius: 9999px;
  border-start-end-radius: 0;
  border-end-end-radius: 0;
}

:is(.currency-input-root, .phone-input-root, .document-input-root)
  :is(.currency-input-field, .phone-input-field, .document-input-field) {
  border-start-start-radius: 0;
  border-end-start-radius: 0;
}

:is(.currency-input-root, .phone-input-root, .document-input-root):not([data-variant="ghost"])
  :is(.currency-input-symbol, .currency-input-trigger, .phone-input-trigger, .document-input-trigger) {
  border-color: var(--input);
  background-color: var(--muted);
}

:is(.currency-input-trigger, .phone-input-trigger, .document-input-trigger):hover:not(:disabled) {
  background-color: color-mix(in oklch, var(--muted), var(--foreground) 6%);
}

/* Cards: the ring becomes a lift. Written as box-shadow, not as a ring
   token, because a card does not cast one by default. */
.card-root {
  box-shadow: var(--elevation-sm);
}

/* Frames that only outlined a surface. Table rows keep their hairline. */
.table-container,
.modal-popup,
.sheet-popup,
.confirm-popup,
.layout-header,
.layout-sidebar-container {
  border-color: transparent;
}

.table-container {
  background-color: var(--card);
  border-radius: calc(var(--radius) * 1.4);
  /* Sticky cells paint --background so scrolled rows hide behind them.
     Inside a card-toned table that is a stone patch; re-point it. */
  --background: var(--card);
  --color-background: var(--card);
}

/* Controls keep an edge. On a checkbox, radio or switch the line is the
   control itself, not a frame, and it has to hold 3:1 against whatever it
   sits on — a fill matched to --muted would vanish on a muted surface. */
.checkbox-box:not([data-checked]):not([data-indeterminate]),
.radio-control:not([data-checked]),
.radio-card[data-unchecked] .radio-card-control {
  border-color: color-mix(in oklch, var(--muted-foreground) 85%, transparent);
}

.switch-root[data-unchecked] {
  background-color: color-mix(in oklch, var(--muted-foreground) 85%, transparent);
}`

/**
 * Slate: no borders, no radius, no shadows — square surfaces that part by
 * tone alone.
 *
 * Three steps of one cool grey do all the work: the sidebar sits darkest, the
 * page in the middle, cards and popovers lightest. Fields are filled a step
 * below the card they sit on. Every corner is square — only a radio and a
 * switch keep their circle, because there the shape is the meaning — and a
 * single indigo carries every signal.
 *
 * `border-style: none` on every element: no rule, frame, separator or ring
 * draws anywhere. Card sections part by spacing, table rows by zebra, outline
 * buttons and fields by a fill, selection by a tint or a colour. Overlays
 * keep their shadow — a menu floating over the page with neither edge nor
 * depth would be indistinguishable from it. A focused field turns a primary
 * tint; only buttons and links keep a ring, and only for the keyboard.
 */
export const SLATE_CSS = `/* turystack:theme slate */
/* ── 1. Root tokens ── */
--radius: 0rem;
--color-radius: 0rem;

--background: oklch(0.965 0.005 255);
--color-background: oklch(0.965 0.005 255);
--foreground: oklch(0.21 0.02 265);
--color-foreground: oklch(0.21 0.02 265);
--card: oklch(1 0 0);
--color-card: oklch(1 0 0);
--card-foreground: oklch(0.21 0.02 265);
--color-card-foreground: oklch(0.21 0.02 265);
--popover: oklch(1 0 0);
--color-popover: oklch(1 0 0);
--popover-foreground: oklch(0.21 0.02 265);
--color-popover-foreground: oklch(0.21 0.02 265);

--primary: oklch(0.511 0.262 276.966);
--color-primary: oklch(0.511 0.262 276.966);
--primary-foreground: oklch(0.985 0 0);
--color-primary-foreground: oklch(0.985 0 0);
--secondary: oklch(0.93 0.01 255);
--color-secondary: oklch(0.93 0.01 255);
--secondary-foreground: oklch(0.21 0.02 265);
--color-secondary-foreground: oklch(0.21 0.02 265);
--muted: oklch(0.945 0.008 255);
--color-muted: oklch(0.945 0.008 255);
--muted-foreground: oklch(0.5 0.02 260);
--color-muted-foreground: oklch(0.5 0.02 260);
--accent: oklch(0.93 0.01 255);
--color-accent: oklch(0.93 0.01 255);
--accent-foreground: oklch(0.21 0.02 265);
--color-accent-foreground: oklch(0.21 0.02 265);

/* No line anywhere: every rule, frame and separator reads --border. */
--border: transparent;
--color-border: transparent;
--input: var(--muted);
--color-input: var(--muted);
/* Opaque: utilities already halve it (ring-ring/50), and on a frameless
   field the ring and the focus border are the only edge there is. */
--ring: oklch(0.511 0.262 276.966);
--color-ring: oklch(0.511 0.262 276.966);

--sidebar: oklch(0.93 0.01 255);
--color-sidebar: oklch(0.93 0.01 255);
--sidebar-foreground: oklch(0.21 0.02 265);
--color-sidebar-foreground: oklch(0.21 0.02 265);
--sidebar-primary: oklch(0.511 0.262 276.966);
--color-sidebar-primary: oklch(0.511 0.262 276.966);
--sidebar-primary-foreground: oklch(0.985 0 0);
--color-sidebar-primary-foreground: oklch(0.985 0 0);
--sidebar-accent: oklch(0.985 0.003 255);
--color-sidebar-accent: oklch(0.985 0.003 255);
--sidebar-accent-foreground: oklch(0.21 0.02 265);
--color-sidebar-accent-foreground: oklch(0.21 0.02 265);
--sidebar-border: transparent;
--color-sidebar-border: transparent;
--sidebar-ring: oklch(0.511 0.262 276.966);
--color-sidebar-ring: oklch(0.511 0.262 276.966);

/* Flat: the small elevations go. md and up stay for what floats. */
--elevation-2xs: 0 0 #0000;
--color-elevation-2xs: 0 0 #0000;
--elevation-xs: 0 0 #0000;
--color-elevation-xs: 0 0 #0000;
--elevation-sm: 0 0 #0000;
--color-elevation-sm: 0 0 #0000;

--chart-1: oklch(0.511 0.262 276.966);
--color-chart-1: oklch(0.511 0.262 276.966);
--chart-2: oklch(0.715 0.143 215.221);
--color-chart-2: oklch(0.715 0.143 215.221);
--chart-3: oklch(0.585 0.233 277.117);
--color-chart-3: oklch(0.585 0.233 277.117);
--chart-4: oklch(0.795 0.184 86.047);
--color-chart-4: oklch(0.795 0.184 86.047);
--chart-5: oklch(0.554 0.046 257.417);
--color-chart-5: oklch(0.554 0.046 257.417);

/* Dark: the same three steps, the sidebar still the deepest. */
.dark & {
  --background: oklch(0.18 0.01 260);
  --color-background: oklch(0.18 0.01 260);
  --foreground: oklch(0.96 0.005 255);
  --color-foreground: oklch(0.96 0.005 255);
  --card: oklch(0.235 0.012 260);
  --color-card: oklch(0.235 0.012 260);
  --card-foreground: oklch(0.96 0.005 255);
  --color-card-foreground: oklch(0.96 0.005 255);
  --popover: oklch(0.235 0.012 260);
  --color-popover: oklch(0.235 0.012 260);
  --popover-foreground: oklch(0.96 0.005 255);
  --color-popover-foreground: oklch(0.96 0.005 255);

  --primary: oklch(0.673 0.182 276.935);
  --color-primary: oklch(0.673 0.182 276.935);
  --primary-foreground: oklch(0.17 0.03 277);
  --color-primary-foreground: oklch(0.17 0.03 277);
  --secondary: oklch(0.29 0.014 260);
  --color-secondary: oklch(0.29 0.014 260);
  --secondary-foreground: oklch(0.96 0.005 255);
  --color-secondary-foreground: oklch(0.96 0.005 255);
  --muted: oklch(0.29 0.014 260);
  --color-muted: oklch(0.29 0.014 260);
  --muted-foreground: oklch(0.72 0.02 258);
  --color-muted-foreground: oklch(0.72 0.02 258);
  --accent: oklch(0.29 0.014 260);
  --color-accent: oklch(0.29 0.014 260);
  --accent-foreground: oklch(0.96 0.005 255);
  --color-accent-foreground: oklch(0.96 0.005 255);

  --ring: oklch(0.673 0.182 276.935);
  --color-ring: oklch(0.673 0.182 276.935);

  --sidebar: oklch(0.145 0.01 260);
  --color-sidebar: oklch(0.145 0.01 260);
  --sidebar-foreground: oklch(0.96 0.005 255);
  --color-sidebar-foreground: oklch(0.96 0.005 255);
  --sidebar-primary: oklch(0.673 0.182 276.935);
  --color-sidebar-primary: oklch(0.673 0.182 276.935);
  --sidebar-primary-foreground: oklch(0.17 0.03 277);
  --color-sidebar-primary-foreground: oklch(0.17 0.03 277);
  --sidebar-accent: oklch(0.235 0.012 260);
  --color-sidebar-accent: oklch(0.235 0.012 260);
  --sidebar-accent-foreground: oklch(0.96 0.005 255);
  --color-sidebar-accent-foreground: oklch(0.96 0.005 255);
  --sidebar-ring: oklch(0.673 0.182 276.935);
  --color-sidebar-ring: oklch(0.673 0.182 276.935);

  --chart-1: oklch(0.673 0.182 276.935);
  --color-chart-1: oklch(0.673 0.182 276.935);
  --chart-2: oklch(0.789 0.154 211.53);
  --color-chart-2: oklch(0.789 0.154 211.53);
  --chart-3: oklch(0.785 0.115 274.713);
  --color-chart-3: oklch(0.785 0.115 274.713);
  --chart-4: oklch(0.852 0.199 91.936);
  --color-chart-4: oklch(0.852 0.199 91.936);
  --chart-5: oklch(0.704 0.04 256.788);
  --color-chart-5: oklch(0.704 0.04 256.788);
}

/* ── 2. Component classes ── */
/* border: none, on every element and pseudo-element. Wherever a line
   carried meaning, a fill or a colour carries it instead — the rules below.
   Rings are borders drawn in box-shadow, so they go too. The keyboard focus
   ring stays on buttons and links only: it shows for Tab, never for a
   click. A focused field shows its focus by tone (below). */
*,
*::before,
*::after {
  border-style: none;
  border-radius: 0;
}

/* Square everything, except where the circle is the meaning: a square radio
   reads as a checkbox (one choice versus many), and a switch's round thumb is
   what says it slides. */
.radio-control,
.radio-dot,
.radio-card-control,
.accordion-trigger-radio,
.accordion-trigger-radio-dot,
.switch-root,
.switch-thumb {
  border-radius: 9999px;
}

*:not(:focus-visible),
.input-field,
.textarea-field,
.select-trigger,
.otp-input-slot {
  --tw-ring-shadow: 0 0 #0000;
}

/* Fields wear a fill a step below the card. Focus is a primary tint, not a
   ring: a text field matches :focus-visible on a click too, so a ring would
   draw a line every time it is used. An invalid field is tinted red, and its
   message says why. A ghost field stays bare; a disabled one drops to half
   the fill. */
.input-field:not([data-variant="ghost"] *),
.textarea-field:not([data-variant="ghost"] *),
.select-trigger:not([data-variant="ghost"] *),
.spotlight-search-field,
.otp-input-slot {
  background-color: var(--muted);
}

.input-field:disabled,
.textarea-field:disabled,
.select-trigger:disabled,
.select-trigger[data-disabled] {
  background-color: color-mix(in oklch, var(--muted) 50%, transparent);
}

.input-field[aria-invalid="true"],
.textarea-field[aria-invalid="true"],
.select-trigger[aria-invalid="true"] {
  background-color: color-mix(in oklch, var(--destructive) 12%, var(--muted));
}

.input-field:focus-visible,
.textarea-field:focus-visible,
.select-trigger:focus-visible,
.otp-input-slot[data-active="true"],
.spotlight-search-field:focus-within {
  box-shadow: none;
  background-color: color-mix(in oklch, var(--primary) 16%, var(--muted));
}

/* A field that opens with a piece of its own (the currency symbol, the
   country or document picker) is one field: with no line between them, the
   piece wears the field's fill, and follows it when the field is focused or
   invalid, so the two never read as a bare label beside a box. */
:is(.currency-input-root, .phone-input-root, .document-input-root):not([data-variant="ghost"])
  :is(.currency-input-symbol, .currency-input-trigger, .phone-input-trigger, .document-input-trigger) {
  background-color: var(--muted);
}

:is(.currency-input-trigger, .phone-input-trigger, .document-input-trigger):hover:not(:disabled) {
  background-color: color-mix(in oklch, var(--muted), var(--foreground) 6%);
}

:is(.currency-input-root, .phone-input-root, .document-input-root):has(.input-field[aria-invalid="true"])
  :is(.currency-input-symbol, .currency-input-trigger, .phone-input-trigger, .document-input-trigger) {
  background-color: color-mix(in oklch, var(--destructive) 12%, var(--muted));
}

:is(.currency-input-root, .phone-input-root, .document-input-root):has(.input-field:focus-visible)
  :is(.currency-input-symbol, .currency-input-trigger, .phone-input-trigger, .document-input-trigger) {
  background-color: color-mix(in oklch, var(--primary) 16%, var(--muted));
}

/* OTP slots were one bar split by rules; without the rules they are tiles. */
.otp-input-slot {
  margin-inline-end: 0.375rem;
}

/* Outline and dashed buttons have nothing left to draw: both become a
   card-toned chip, lighter than secondary's grey on the page where toolbars
   sit. On a card they read like ghost — the honest cost of no lines. */
.button[data-variant="outline"],
.button[data-variant="dashed"],
.toggle[data-variant="outline"]:not([data-pressed]) {
  background-color: var(--card);
}

.button[data-variant="outline"]:hover:not(:disabled),
.button[data-variant="dashed"]:hover:not(:disabled) {
  background-color: color-mix(in oklch, var(--card), var(--foreground) 6%);
}

/* Choice cards: unpicked is a faint tint, picked a primary one. A tint, not
   --muted, so it reads on a white card and on a grey panel alike. */
.radio-card[data-unchecked] {
  background-color: color-mix(in oklch, var(--foreground) 4%, transparent);
}

.radio-card[data-checked] {
  background-color: color-mix(in oklch, var(--primary) 14%, transparent);
}

/* Controls: the edge was the control. An unchecked box, radio or switch is
   now a solid grey fill that holds 3:1 against its surface; checked ones
   already fill with the primary. */
.checkbox-box:not([data-checked]):not([data-indeterminate]),
.radio-control[data-unchecked],
.radio-card[data-unchecked] .radio-card-control,
.accordion-trigger-radio,
.switch-root[data-unchecked] {
  background-color: color-mix(in oklch, var(--muted-foreground) 85%, transparent);
}

[aria-expanded="true"] .accordion-trigger-radio {
  background-color: var(--primary);
}

[aria-expanded="true"] .accordion-trigger-radio-dot {
  background-color: var(--primary-foreground);
}

/* The checklist marker exposes no state; only a done one carries a fill,
   so the utility is the only hook there is. */
.checklist-item-marker:not(.bg-primary) {
  background-color: var(--muted);
}

/* A line tab marked the active one with an underline: now it is colour. */
.tabs-list[data-variant="line"] .tabs-trigger[data-active] {
  color: var(--primary);
}

/* The chart legend's compare swatch was a dashed border. It is a data glyph,
   not a frame, so it comes back as a dashed background. */
.chart-swatch-compare {
  height: 2px;
  background: repeating-linear-gradient(90deg, var(--muted-foreground) 0 3px, transparent 3px 5px);
}

/* Rows part by zebra instead of a rule. */
.table-row:nth-child(even):not([data-state="selected"]) {
  background-color: color-mix(in oklch, var(--muted) 55%, transparent);
}

.table-container {
  background-color: var(--card);
  /* Sticky cells paint --background so scrolled rows hide behind them.
     Inside a card-toned table that is a grey patch; re-point it. */
  --background: var(--card);
  --color-background: var(--card);
}`

/**
 * Jade: a grey canvas, white surfaces, one loud green.
 *
 * Ported from a real product's design system rather than invented, so it shows
 * what carrying an existing brand into react-ui takes. The page is a cool
 * grey canvas and everything that rises from it — card, sidebar, field,
 * outline button, active tab — is white; dark mirrors it with near-black
 * steps. The green is a light one, so whatever sits on it is dark ink, never
 * white.
 *
 * The green signals and never writes body text: on white it reaches about
 * 2:1. The active nav item takes a green tint and a green icon with its label
 * in the text colour; only in dark, where the green clears 9:1, does the label
 * go green too. Fields focus in the text colour, not the brand, and the
 * tooltip stays dark in both schemes because it floats over the page rather
 * than being part of it.
 */
export const JADE_CSS = `/* turystack:theme jade */
/* ── 1. Root tokens ── */
/* Font and radius match react-ui already (Geist, 0.625rem): only colour moves. */
--background: hsl(220 12% 96%);
--color-background: hsl(220 12% 96%);
--foreground: hsl(220 15% 10%);
--color-foreground: hsl(220 15% 10%);
--card: hsl(0 0% 100%);
--color-card: hsl(0 0% 100%);
--card-foreground: hsl(220 15% 10%);
--color-card-foreground: hsl(220 15% 10%);
--popover: hsl(0 0% 100%);
--color-popover: hsl(0 0% 100%);
--popover-foreground: hsl(220 15% 10%);
--color-popover-foreground: hsl(220 15% 10%);

/* Dark ink on the green, in both schemes: white on it nearly vanishes. */
--primary: #25d366;
--color-primary: #25d366;
--primary-foreground: hsl(0 0% 4%);
--color-primary-foreground: hsl(0 0% 4%);
/* A step below the canvas, so a chip or a hover still shows on it. */
--secondary: hsl(220 12% 93%);
--color-secondary: hsl(220 12% 93%);
--secondary-foreground: hsl(220 15% 20%);
--color-secondary-foreground: hsl(220 15% 20%);
--muted: hsl(220 12% 93%);
--color-muted: hsl(220 12% 93%);
--muted-foreground: hsl(220 10% 42%);
--color-muted-foreground: hsl(220 10% 42%);
--accent: hsl(220 12% 91%);
--color-accent: hsl(220 12% 91%);
--accent-foreground: hsl(220 15% 10%);
--color-accent-foreground: hsl(220 15% 10%);

/* The red is written as text (an error, a destructive button's label on its
   10% tint over the canvas) as often as it fills, so it takes the step that
   holds 4.5:1 there: 6.4:1 on white, 5.0:1 on the button's tint. The brand's
   hsl(0 84% 60%) read 3.8:1 on white and 3.0:1 on the button. */
--destructive: hsl(0 74% 42%);
--color-destructive: hsl(0 74% 42%);
--success: hsl(152 76% 40%);
--color-success: hsl(152 76% 40%);
--success-foreground: hsl(0 0% 100%);
--color-success-foreground: hsl(0 0% 100%);
--warning: hsl(42 100% 50%);
--color-warning: hsl(42 100% 50%);
--warning-foreground: hsl(220 15% 10%);
--color-warning-foreground: hsl(220 15% 10%);

--border: hsl(220 12% 90%);
--color-border: hsl(220 12% 90%);
--input: hsl(220 12% 90%);
--color-input: hsl(220 12% 90%);
--ring: #25d366;
--color-ring: #25d366;

/* The sidebar is a surface, white with its edge, not part of the canvas. */
--sidebar: hsl(0 0% 100%);
--color-sidebar: hsl(0 0% 100%);
--sidebar-foreground: hsl(220 15% 10%);
--color-sidebar-foreground: hsl(220 15% 10%);
--sidebar-primary: #25d366;
--color-sidebar-primary: #25d366;
--sidebar-primary-foreground: hsl(0 0% 4%);
--color-sidebar-primary-foreground: hsl(0 0% 4%);
--sidebar-accent: hsl(220 12% 93%);
--color-sidebar-accent: hsl(220 12% 93%);
--sidebar-accent-foreground: hsl(220 15% 10%);
--color-sidebar-accent-foreground: hsl(220 15% 10%);
--sidebar-border: hsl(220 12% 90%);
--color-sidebar-border: hsl(220 12% 90%);
--sidebar-ring: #25d366;
--color-sidebar-ring: #25d366;

--overlay: hsl(0 0% 0% / 40%);
--color-overlay: hsl(0 0% 0% / 40%);
--overlay-blur: 4px;
--color-overlay-blur: 4px;

--chart-1: hsl(25 95% 53%);
--color-chart-1: hsl(25 95% 53%);
--chart-2: hsl(190 60% 40%);
--color-chart-2: hsl(190 60% 40%);
--chart-3: hsl(220 50% 30%);
--color-chart-3: hsl(220 50% 30%);
--chart-4: hsl(80 70% 55%);
--color-chart-4: hsl(80 70% 55%);
--chart-5: hsl(50 80% 55%);
--color-chart-5: hsl(50 80% 55%);

/* Theme-local: what a raised control paints, and the tooltip's own ink. */
--jade-raised: var(--card);
--jade-tooltip: hsl(0 0% 12%);
--jade-tooltip-foreground: hsl(0 0% 96%);

/* Theme-local: the signal colours as text. The brand's green and amber fill
   a dot or a tint, but written on white they fall to 2.7 and 1.8:1; these
   darker steps hold 4.5:1 on white and on their 15% tint. The red needs no
   text step: --destructive is already the step that reads. */
--jade-success-text: hsl(152 76% 26%);
--jade-warning-text: hsl(32 100% 30%);

/* Fields are tall: 56px, with room for a label floating inside them. sm stays
   react-ui's 36px toolbar field (react-ui never floats a sm label). Every
   field's box reads these, and inset its text 16px: the floating label moves
   with both, so the theme writes no geometry of its own. */
--field-height-md: 3.5rem;
--field-height-lg: 3.5rem;
--field-inset-sm: 1rem;
--field-inset-md: 1rem;
--field-inset-lg: 1rem;

/* Dark: near-black steps; card, menu and modal share one surface. */
.dark & {
  --background: hsl(0 0% 5%);
  --color-background: hsl(0 0% 5%);
  --foreground: hsl(0 0% 95%);
  --color-foreground: hsl(0 0% 95%);
  --card: hsl(0 0% 9%);
  --color-card: hsl(0 0% 9%);
  --card-foreground: hsl(0 0% 95%);
  --color-card-foreground: hsl(0 0% 95%);
  --popover: hsl(0 0% 9%);
  --color-popover: hsl(0 0% 9%);
  --popover-foreground: hsl(0 0% 95%);
  --color-popover-foreground: hsl(0 0% 95%);

  --secondary: hsl(0 0% 15%);
  --color-secondary: hsl(0 0% 15%);
  --secondary-foreground: hsl(0 0% 75%);
  --color-secondary-foreground: hsl(0 0% 75%);
  --muted: hsl(0 0% 13%);
  --color-muted: hsl(0 0% 13%);
  --muted-foreground: hsl(0 0% 50%);
  --color-muted-foreground: hsl(0 0% 50%);
  --accent: hsl(0 0% 17%);
  --color-accent: hsl(0 0% 17%);
  --accent-foreground: hsl(0 0% 95%);
  --color-accent-foreground: hsl(0 0% 95%);

  --success: hsl(152 70% 55%);
  --color-success: hsl(152 70% 55%);
  --success-foreground: hsl(0 0% 4%);
  --color-success-foreground: hsl(0 0% 4%);
  --warning: hsl(42 100% 55%);
  --color-warning: hsl(42 100% 55%);
  --warning-foreground: hsl(0 0% 4%);
  --color-warning-foreground: hsl(0 0% 4%);

  --border: hsl(0 0% 16%);
  --color-border: hsl(0 0% 16%);
  --input: hsl(0 0% 16%);
  --color-input: hsl(0 0% 16%);

  --sidebar: hsl(0 0% 5%);
  --color-sidebar: hsl(0 0% 5%);
  --sidebar-foreground: hsl(0 0% 50%);
  --color-sidebar-foreground: hsl(0 0% 50%);
  --sidebar-accent: hsl(0 0% 13%);
  --color-sidebar-accent: hsl(0 0% 13%);
  --sidebar-accent-foreground: hsl(0 0% 95%);
  --color-sidebar-accent-foreground: hsl(0 0% 95%);
  --sidebar-border: hsl(0 0% 20%);
  --color-sidebar-border: hsl(0 0% 20%);

  --chart-1: hsl(260 70% 50%);
  --color-chart-1: hsl(260 70% 50%);
  --chart-2: hsl(160 60% 45%);
  --color-chart-2: hsl(160 60% 45%);
  --chart-3: hsl(50 80% 55%);
  --color-chart-3: hsl(50 80% 55%);
  --chart-4: hsl(280 65% 55%);
  --color-chart-4: hsl(280 65% 55%);
  --chart-5: hsl(10 80% 55%);
  --color-chart-5: hsl(10 80% 55%);

  --jade-raised: color-mix(in oklch, var(--input) 30%, transparent);
  --jade-tooltip: hsl(0 0% 16%);

  /* On near-black the green and amber already clear 10:1 as text. The red
     takes a lighter step, 6.4:1 on the card and 4.7:1 on its 20% tint; the
     near-black --destructive-foreground reads 7:1 on it. */
  --jade-success-text: var(--success);
  --jade-warning-text: var(--warning);
  --destructive: hsl(0 84% 70%);
  --color-destructive: hsl(0 84% 70%);
}

/* ── 2. Component classes ── */
/* Raised controls: on a grey canvas a field or an outline button is a
   surface that lifts off it, like the card — white, not transparent. */
.input-field:not([data-variant="ghost"] *),
.textarea-field:not([data-variant="ghost"] *),
.select-trigger:not([data-variant="ghost"] *),
.button[data-variant="outline"],
.tabs-list:not([data-variant="line"]) .tabs-trigger[data-active] {
  background-color: var(--jade-raised);
}

/* Fields focus in the text colour: green on white would not hold the 3:1 a
   focus indicator needs. Buttons keep the green ring. */
.input-field:focus-visible,
.textarea-field:focus-visible,
.select-trigger:focus-visible {
  border-color: var(--foreground);
  box-shadow: 0 0 0 2px color-mix(in oklch, var(--foreground) 70%, transparent);
}

/* Cards: the hairline says where one ends, not a shadow. */
.card-root {
  box-shadow: 0 0 0 1px var(--border);
}

/* Active nav item: green tint, green icon, label in the text colour. */
.layout-sidebar-menu-button[data-active] {
  background-color: color-mix(in oklch, var(--primary) 10%, transparent);
}

.layout-sidebar-menu-button[data-active] svg {
  color: var(--primary);
}

.dark & .layout-sidebar-menu-button[data-active] {
  color: var(--primary);
}

/* A line tab underlines in the text colour, like the field focus. */
.tabs-list[data-variant="line"] .tabs-trigger[data-active] {
  border-color: var(--foreground);
}

/* The tooltip is a label over the page, dark in both schemes. */
.tooltip-popup {
  background-color: var(--jade-tooltip);
  color: var(--jade-tooltip-foreground);
}

.tooltip-arrow {
  background-color: var(--jade-tooltip);
  fill: var(--jade-tooltip);
}

/* ── 3. Sizes and corners ── */
/* The radius scale is the same at 0.625rem (sm 6 · md 8 · lg 10 · xl 14);
   what differs is the step each part takes, and the controls run one size
   smaller: a tool's density, 36px where react-ui ships 40. */

/* Controls take md (8px); cards and dialogs keep xl (14px). */
.button:not([data-size="icon-xs"]),
.input-field,
.textarea-field,
.select-trigger,
.popover-popup,
.dropdown-menu-popup {
  border-radius: var(--radius-md);
}

/* Surfaces take xl, written out: the site's own --radius-xl is 12px. */
.card-root,
.card-link-cover,
.modal-popup:not([data-size="full"]),
.confirm-popup {
  border-radius: calc(var(--radius) * 1.4);
}

/* Items inside a menu take sm (6px), a step inside their popup. */
.select-item,
.select-multiple-item,
.dropdown-menu-item {
  border-radius: var(--radius-sm);
}

/* Scope switcher card: a quiet bordered button at md that tints on hover;
   the inline one stays flat in the brand. */
.scope-switcher[data-variant="card"]:not([data-collapsed]) .scope-switcher-trigger {
  border-radius: var(--radius-md);
  background: var(--card);
}
.scope-switcher[data-variant="card"]:not([data-collapsed]) .scope-switcher-trigger:hover,
.scope-switcher[data-variant="card"] .scope-switcher-trigger[aria-expanded="true"] {
  background: var(--accent);
  border-color: var(--border);
}

/* Scope and account menus are surfaces, not lists: lg corners, and the
   account menu's header breathes. */
.dropdown-menu-popup:has(.scope-switcher-menu),
.dropdown-menu-popup:has(.account-menu-menu) {
  border-radius: var(--radius-lg);
}
.account-menu-header {
  padding-block: 0.75rem 1rem;
}

/* Buttons keep react-ui's heights — 36 · 40 · 44 is already the product's
   default, form and hero step — and take its wider inset: 16 · 24 · 24. An
   icon beside the label pulls it in. A link keeps the text's box. */
.button[data-size="sm"]:not([data-variant^="link"]) { padding-inline: 1rem; }
/* No compact type: a small button still reads at 14px. */
.button[data-size="sm"] { font-size: 0.875rem; }
.button[data-size="md"]:not([data-variant^="link"]),
.button[data-size="lg"]:not([data-variant^="link"]) { padding-inline: 1.5rem; }
.button[data-size="md"]:not([data-variant^="link"]):has(> svg),
.button[data-size="lg"]:not([data-variant^="link"]):has(> svg) { padding-inline: 1rem; }

/* A link reads in the text colour, weight 500: green on white fails. */
.button[data-variant="link"] {
  color: var(--foreground);
}

/* Fields inset their text 16px through the --field-inset tokens above; the
   pieces beside a field take the same inset. */
.document-input-root .document-input-trigger,
.currency-input-root .currency-input-symbol { padding-inline: 1rem; }

/* That piece and its field are one control. The md rule above rounds all
   four corners of both; the piece keeps md at the start, the field at the
   end, nothing rounds at the seam, and the piece is raised like the field. */
:is(.currency-input-root, .phone-input-root, .document-input-root)
  :is(.currency-input-symbol, .currency-input-trigger, .phone-input-trigger, .document-input-trigger) {
  border-start-start-radius: var(--radius-md);
  border-end-start-radius: var(--radius-md);
  border-start-end-radius: 0;
  border-end-end-radius: 0;
  background-color: var(--jade-raised);
  box-shadow: 0 1px 2px 0 hsl(0 0% 0% / 5%);
}

:is(.currency-input-root, .phone-input-root, .document-input-root)
  :is(.currency-input-field, .phone-input-field, .document-input-field) {
  border-start-start-radius: 0;
  border-end-start-radius: 0;
}

:is(.currency-input-trigger, .phone-input-trigger, .document-input-trigger):hover:not(:disabled) {
  background-color: var(--accent);
}

/* Floating label: nothing to write. Whether a field floats, where the label
   rests and floats, and how the value makes room for it are react-ui's —
   computed from the --field-height and --field-inset tokens — which this
   theme turns on in defaults.json (FormField.labelFloating). */

/* Raised controls carry the faintest shadow; a ghost field does not. */
.button[data-variant="outline"],
.input-field:not([data-variant="ghost"] *),
.textarea-field:not([data-variant="ghost"] *),
.select-trigger:not([data-variant="ghost"] *) {
  box-shadow: 0 1px 2px 0 hsl(0 0% 0% / 5%);
}

/* Cards breathe more: 24px inset and 24px between parts, where react-ui
   uses 20 and 16. A card that ends in a footer keeps its own bottom. */
.card-root {
  gap: 1.5rem;
  padding-top: 1.5rem;
}

.card-root:not(:has(> .card-footer)) {
  padding-bottom: 1.5rem;
}

.card-header,
.card-content,
.card-footer {
  padding-inline: 1.5rem;
}

/* Dialogs: the same 24px inset. */
.modal-header,
.modal-body,
.modal-footer {
  padding: 1.5rem;
}

/* The header's tabs: on its inset, close to the title. */
.modal-tabs {
  padding-inline: 1.5rem;
}

.modal-header[data-with-tabs] {
  padding-bottom: 0.75rem;
}

/* The dialog rail, Modal's and Sheet's: a faint muted wash with a rule toward
   the pane, its title on the header's 24px line. */
.modal-rail,
.sheet-rail {
  padding: 1.5rem 1rem;
  background-color: color-mix(in oklab, var(--muted) 20%, transparent);
}

/* The open section of a settings rail holds a muted fill in the text colour. */
.modal-rail .button[data-variant="ghost"][aria-current],
.sheet-rail .button[data-variant="ghost"][aria-current] {
  background-color: var(--muted);
  color: var(--foreground);
}

/* Status pill: one size, 12px at 500 — a table reads the dot, then the word. */
.badge-root[data-size="md"] {
  height: 1.375rem;
  font-size: 0.75rem;
  line-height: 1rem;
}

/* The status dot a step larger, so the colour reads before the word. */
.badge-root[data-size="md"] .badge-dot {
  width: 0.4375rem;
  height: 0.4375rem;
}

/* Pill buttons: the follow / filter shape, fully round at any size. */
.button[data-shape="pill"] {
  border-radius: 9999px;
}

/* Pill toggles: the filter chips — an outline while off, filled with
   ink while pressed, so the scope in force is the one dark chip in the row. */
.toggle[data-shape="pill"] {
  border: 1px solid var(--border);
  border-radius: 9999px;
  background: var(--background);
  color: var(--foreground);
  box-shadow: 0 1px 2px 0 hsl(0 0% 0% / 5%);
}
.toggle[data-shape="pill"]:not([data-pressed]):hover {
  background: var(--muted);
}
.toggle[data-shape="pill"][data-pressed] {
  border-color: var(--foreground);
  background: var(--foreground);
  color: var(--background);
}

/* Counts on tabs, segments and chips: a quiet grey bubble that turns to
   ink on the active tab, the "Solicitações (3)" made a badge. */
.tabs-trigger-count,
.segmented-control-count {
  height: 1.25rem;
  min-width: 1.25rem;
  border-radius: 9999px;
  background: var(--muted);
  color: var(--muted-foreground);
  font-size: 0.75rem;
  font-weight: 500;
}
.tabs-trigger[data-active] .tabs-trigger-count {
  background: var(--foreground);
  color: var(--background);
}
.segmented-control-segment[data-checked] .segmented-control-count {
  background: var(--secondary);
  color: var(--foreground);
}
.filter-chip-count {
  font-size: 0.75rem;
  font-weight: 500;
}
.filter-chip-root[data-empty] {
  opacity: 0.5;
}

/* Precisa de você: a card of facts on the 16px inset, each figure in a
   soft tinted circle, the label at 14px and the action at the row end. */
.attention-strip-title {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--muted-foreground);
}
.attention-strip-list {
  border-radius: calc(var(--radius) * 1.4);
  background: var(--card);
}
.attention-strip-item {
  min-height: 3.5rem;
  padding: 0.75rem 1rem;
}
.attention-strip-value {
  min-width: 2.25rem;
  height: 2.25rem;
  border-radius: 9999px;
}
.attention-strip-item[data-tone="warning"] .attention-strip-value {
  background: color-mix(in oklab, var(--warning) 15%, transparent);
}
.attention-strip-item[data-tone="danger"] .attention-strip-value {
  background: color-mix(in oklab, var(--destructive) 15%, transparent);
}
/* The figure is text: it takes the signal's text step, not the fill. */
.attention-strip-item[data-tone="warning"] .attention-strip-value {
  color: var(--jade-warning-text);
}
.attention-strip-item[data-tone="danger"] .attention-strip-value {
  color: var(--destructive);
}

/* Segmented tabs: a 36px track, the trigger 8px in. */
.tabs-list:not([data-variant="line"]) {
  height: 2.25rem;
  padding: 3px;
}

.tabs-list:not([data-variant="line"]) .tabs-trigger {
  padding-inline: 0.5rem;
}

/* Nav rows: 40px with a 20px icon, weight 500 at rest. The icon rail keeps
   react-ui's 32px square, so the larger glyph stays out of it. */
.layout-sidebar-menu-button[data-size="default"]:not([data-collapsible="icon"] *) {
  height: 2.5rem;
  font-weight: 500;
}

.layout-sidebar-menu-button:not([data-collapsible="icon"] *) > svg {
  width: 1.25rem;
  height: 1.25rem;
}

/* A hover rail open over the page: a hairline and a soft lift, not a
   heavy shadow. Pinned, it sits beside the page and needs neither. */
.layout-sidebar-root[data-collapsible="hover"][data-expanded="true"] .layout-sidebar-container {
  box-shadow: 0 0 0 1px var(--border), 0 8px 24px -12px hsl(0 0% 0% / 18%);
}

/* Tables: the head names the column, quietly — 12px, muted, 12px inset. */
.table-head {
  font-size: 0.75rem;
  color: var(--muted-foreground);
  padding-inline: 0.75rem;
}

[data-density="default"] .table-cell {
  padding: 0.75rem;
}

/* KPI tile: the icon in a neutral 36px badge, so the number is what pulls
   the eye; the figure a step larger and tight; the delta 12px. */
.stat-label > svg {
  box-sizing: content-box;
  padding: 0.625rem;
  border-radius: var(--radius);
  background: var(--muted);
  color: var(--foreground);
}

.stat[data-size="md"] .stat-figure {
  font-size: 1.875rem;
  line-height: 2.25rem;
}

.stat-delta {
  font-size: 0.75rem;
}

/* The hint and the delta are text, so they take the signals' text steps:
   the brand green and amber stay for dots and fills. */
.stat[data-tone="positive"] .stat-hint,
.stat-delta[data-favorability="favorable"] {
  color: var(--jade-success-text);
}
.stat[data-tone="warning"] .stat-hint {
  color: var(--jade-warning-text);
}
.stat[data-tone="danger"] .stat-hint,
.stat-delta[data-favorability="unfavorable"] {
  color: var(--destructive);
}

/* A soft badge and a signed figure are text on the page too. */
.badge-root[data-variant="success"],
.formatter-text[data-tone="positive"] .formatter-text-value {
  color: var(--jade-success-text);
}
.badge-root[data-variant="warning"] {
  color: var(--jade-warning-text);
}
.badge-root[data-variant="destructive"],
.formatter-text[data-tone="negative"] .formatter-text-value {
  color: var(--destructive);
}

/* No shouting labels: a group or section heading reads in sentence case at
   12px, weight 500, the way the rest of the product labels a run of rows. */
.timeline-group-label,
.action-impact-section-title {
  text-transform: none;
  letter-spacing: normal;
  font-weight: 500;
}`

/** What a reader starts from when they pick Custom. */
/**
 * What the Custom tab opens with: every hook react-ui publishes, empty.
 *
 * It used to be four tokens and one rule — enough to show the shape and not
 * enough to start from. A reader who wanted to restyle the table had no way to
 * learn that `.table-row` existed short of opening the inspector. Built from
 * the slot catalogue, the scaffold is the documentation: delete what you do not
 * want, fill what you do, and an empty rule costs nothing.
 */
export const CUSTOM_STARTER = buildCustomStarter()

export const THEME_CSS: Record<
	Exclude<ReactUiThemeMode, 'default' | 'custom'>,
	string
> = {
	graphite: GRAPHITE_CSS,
	jade: JADE_CSS,
	pebble: PEBBLE_CSS,
	slate: SLATE_CSS,
}

/**
 * A theme's behaviour, beside its look: the component defaults the previews
 * take, as a product's `TuryProvider` takes its theme's `defaults.json`.
 * Jade floats every field's label; the CSS above only paints it.
 */
export const THEME_DEFAULTS: Record<ReactUiThemeMode, ComponentDefaults> = {
	custom: {},
	default: {},
	graphite: {},
	jade: {
		FormField: {
			labelFloating: true,
		},
	},
	pebble: {},
	slate: {},
}

export const THEME_MODES: {
	id: ReactUiThemeMode
	name: string
	description: string
}[] = [
	{
		description: 'What the library ships: shadcn neutral, nothing overridden.',
		id: 'default',
		name: 'Default',
	},
	{
		description: 'The same neutrals with one brand blue on every signal.',
		id: 'graphite',
		name: 'Graphite',
	},
	{
		description: 'No frames, pill controls, warm stone surfaces.',
		id: 'pebble',
		name: 'Pebble',
	},
	{
		description: 'No borders, no radius, no shadows: square tonal surfaces.',
		id: 'slate',
		name: 'Slate',
	},
	{
		description: 'Grey canvas, white surfaces, one loud green on dark ink.',
		id: 'jade',
		name: 'Jade',
	},
	{
		description: 'Yours. Paste CSS and it applies as you type.',
		id: 'custom',
		name: 'Custom',
	},
]
