import path from 'node:path'

import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react-swc'
import { defineConfig } from 'vite'

export default defineConfig({
	base: '/',
	/**
	 * Always re-optimise on start, never serve yesterday's copy.
	 *
	 * A linked package reaches the site as `src → dist → node_modules` (a
	 * symlink to its source), and the optimiser fingerprints the manifest, not
	 * the bundle. Rebuilding react-ui changes neither the version nor the
	 * lockfile, so the cache stayed valid and the site kept serving a build
	 * from before `Export` existed: "does not provide an export named
	 * 'Export'", which reads like a build problem and is a cache problem.
	 *
	 * `exclude` was the first attempt and it was the wrong lever: it also stops
	 * pre-bundling what those packages import, and React's `jsx-runtime`,
	 * `lodash.debounce` and friends are CJS — the optimiser is exactly what
	 * gives them named exports. Forcing costs a couple of seconds per `pnpm
	 * dev` and keeps every dependency working the way Vite intends.
	 */
	optimizeDeps: {
		force: true,
		// Docs load mermaid with a dynamic import, so Vite only finds it on the
		// first diagram page, re-optimises, and the open page keeps asking for
		// the old hash (504 "Outdated Optimize Dep") — the diagram never draws.
		// Bundling it up front keeps one hash for the whole session.
		include: [
			'mermaid',
		],
	},
	plugins: [
		tailwindcss(),
		tanstackRouter({
			// Each route becomes its own chunk. Without it every page paid for
			// every other one, and the icon playground alone — which has to load
			// the whole catalogue to show it — put ~300 kB of SVG on the home page.
			autoCodeSplitting: true,
			routesDirectory: './src/routes',
		}),
		react(),
	],
	resolve: {
		alias: {
			'@': path.resolve(__dirname, './src'),
		},
		/**
		 * One copy of each shared dependency, whatever the importer's real path.
		 *
		 * Every `@turystack/*` package is linked by hand-made symlink to its
		 * source, so its imports resolve from `<package>/node_modules` — where
		 * React, Zod and SuperJSON sit as devDependencies. Without dedupe a
		 * package gets a second React and every hook inside it throws "Invalid
		 * hook call"; a second Zod or SuperJSON splits schemas and registered
		 * types. ECharts holds no React, so it is left to resolve beside the
		 * charts.
		 */
		dedupe: [
			'react',
			'react-dom',
			'superjson',
			'zod',
		],
	},
	server: {
		fs: {
			allow: [
				'..',
			],
		},
		port: 3000,
	},
})
