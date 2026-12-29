import { createFileRoute, Link } from '@tanstack/react-router'
import { components, icons } from '@turystack/native-ui/contract'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'
import { nativeAudiences } from '@/data/native-ui-audiences'

export const Route = createFileRoute('/libs/native-ui/')({
	component: Page,
})

const screenCount = nativeAudiences.reduce(
	(total, audience) => total + audience.screens.length,
	0,
)

const LAYERS = [
	{
		answers: 'How do real apps look with this, on each phone?',
		body: 'Whole screens by audience: the same state on iOS beside Android, a demo where recorded.',
		scale: 'Layouts',
		status: `${screenCount} screens across ${nativeAudiences.length} audiences`,
		title: 'Audiences',
		to: '/libs/native-ui/audiences',
	},
	{
		answers: 'What does the contract have?',
		body: 'Every primitive: a still per variant, a demo where recorded, props, Swift and Kotlin usage.',
		scale: 'Atoms',
		status: `${components.length} in the contract`,
		title: 'Components',
		to: '/libs/native-ui/components',
	},
	{
		answers: 'What do both platforms paint with?',
		body: 'Colours, type, spacing, radius and sizes, the same on both platforms.',
		scale: 'Foundations',
		status: `5 token sets · ${icons.length} icons`,
		title: 'Tokens and icons',
		to: '/libs/native-ui/tokens',
	},
]

/** Read from TuryFormat.swift and TuryFormat.kt. */
const formatFields = [
	{
		default: "the locale's region",
		description: 'The app’s country; another’s phone shows its code.',
		name: 'country',
		type: 'string',
	},
	{
		default: "'usd'",
		description: 'Currency of money that names none, ISO 4217.',
		name: 'currency',
		type: 'string',
	},
	{
		default: "the locale's",
		description: 'Pattern for dates, e.g. dd/MM/yyyy.',
		name: 'dateFormat',
		type: 'string',
	},
	{
		default: "the locale's",
		description: 'Pattern for a date with its time.',
		name: 'dateTimeFormat',
		type: 'string',
	},
	{
		default: "the device's",
		description: 'Numbers, dates and the labels’ language.',
		name: 'locale',
		type: 'Locale',
	},
	{
		default: "the locale's",
		description: 'Pattern for times, e.g. HH:mm.',
		name: 'timeFormat',
		type: 'string',
	},
	{
		default: "the device's",
		description: 'Where the dates are read.',
		name: 'timeZone',
		type: 'TimeZone · ZoneId',
	},
]

function Page() {
	return (
		<div className="space-y-10">
			<header>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					@turystack/native-ui
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					One component contract for native apps: SwiftUI on iOS, Compose on
					Android. Same props, each platform its own behaviour.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Layers</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Screens in Audiences, primitives in Components.
				</p>

				<div className="grid gap-4">
					{LAYERS.map((layer) => (
						<Link
							className="group rounded-lg border border-border p-5 transition-colors hover:border-lib/50 hover:bg-muted/40"
							key={layer.title}
							to={layer.to}
						>
							<div className="flex flex-wrap items-center justify-between gap-2">
								<div className="flex items-baseline gap-3">
									<h3 className="font-display font-semibold text-lg">
										{layer.title}
									</h3>
									<span className="text-muted-foreground text-xs uppercase tracking-wider">
										{layer.scale}
									</span>
								</div>
								<span className="rounded-lg border border-border px-3 py-0.5 text-muted-foreground text-xs">
									{layer.status}
								</span>
							</div>
							<p className="mt-2 font-medium text-lib text-sm">
								{layer.answers}
							</p>
							<p className="mt-2 max-w-prose text-muted-foreground text-sm">
								{layer.body}
							</p>
						</Link>
					))}
				</div>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Installation</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					One npm package: Xcode and Gradle read it from node_modules.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `// Package.swift
.package(name: "NativeUI", path: "node_modules/@turystack/native-ui/ios"),
.product(name: "NativeUI", package: "NativeUI")`,
							label: 'iOS · Swift Package',
							language: 'swift',
						},
						{
							code: `// settings.gradle.kts
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
    }
    // native-ui's modules name their plugins and libraries from this catalogue.
    versionCatalogs {
        create("libs") {
            from(files("node_modules/@turystack/native-ui/android/gradle/libs.versions.toml"))
        }
    }
}

include(":nativeui", ":nativei18n")
project(":nativeui").projectDir = file("node_modules/@turystack/native-ui/android/nativeui")
project(":nativei18n").projectDir = file("node_modules/@turystack/native-i18n/android/nativei18n")

// build.gradle.kts (root)
plugins {
    alias(libs.plugins.android.library) apply false
    alias(libs.plugins.kotlin.android) apply false
    alias(libs.plugins.kotlin.compose) apply false
}

// app/build.gradle.kts
implementation(project(":nativeui"))
// only with push: the library does not bring it
implementation(libs.firebase.messaging)`,
							label: 'Android · Gradle',
							language: 'kotlin',
						},
						{
							code: 'pnpm add -D @turystack/native-ui @turystack/native-i18n',
							label: 'npm',
							language: 'bash',
						},
					]}
				/>
				<p className="max-w-prose text-muted-foreground text-sm">
					Android: nativeui needs nativei18n and reads native-ui's catalogue as
					libs; an app with its own catalogue copies those entries.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					Push on Android: the app adds firebase-messaging and declares
					TuryPushMessagingService and POST_NOTIFICATIONS; the library declares
					none.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					Labels and error words come with it, from{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/native-i18n"
					>
						@turystack/native-i18n
					</Link>
					, re-exported.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					Reviewing screens in the running app:{' '}
					<Link
						className="text-lib hover:underline"
						to="/libs/native-reviewer"
					>
						@turystack/native-reviewer
					</Link>
					.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Wrap the app once in the provider: theme, labels, format, colour
					scheme and permissions; every Tury component reads it.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `import NativeUI

@main
struct App: SwiftUI.App {
    var body: some Scene {
        WindowGroup {
            RootView()
                .turyProvider()
        }
    }
}`,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: `import com.turystack.nativeui.theme.TuryProvider

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            TuryProvider { RootScreen() }
        }
    }
}`,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<p className="max-w-prose text-muted-foreground text-sm">
					A new colour scheme repaints the same views: what the person was doing
					stays.
				</p>
				<p className="max-w-prose text-muted-foreground text-sm">
					iOS Debug: the provider holds each page to 256 KB of main-thread
					stack. UI tests pass{' '}
					<code className="text-xs">-turyStackLimit 1008</code>, the iPhone's
					stack.
				</p>
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Format</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					TuryFormatDefaults, the provider's format. A value left out keeps the
					one around it.
				</p>
				<CodeBlock
					tabs={[
						{
							code: `TuryProvider(format: TuryFormatDefaults(
    country: "BR",
    currency: "brl",
    locale: Locale(identifier: "pt_BR")
)) {
    RootView()
}

// +5511987654321 → (11) 98765-4321
// +15551234567   → +1 (555) 123-4567`,
							label: 'iOS · Swift',
							language: 'swift',
						},
						{
							code: `TuryProvider(
    format = TuryFormatDefaults(
        country = "BR",
        currency = "brl",
        locale = Locale.forLanguageTag("pt-BR"),
    ),
) { RootScreen() }

// +5511987654321 → (11) 98765-4321
// +15551234567   → +1 (555) 123-4567`,
							label: 'Android · Kotlin',
							language: 'kotlin',
						},
					]}
				/>
				<PropsTable props={formatFields} />
			</section>

			<section className="space-y-3">
				<h2 className="font-display font-semibold text-xl">Features</h2>
				<ul className="space-y-2 text-muted-foreground">
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Not cross-platform UI: two native libraries that keep one contract
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Sheets, menus, dialogs, back and switches behave as each system
							does
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Icons are names: SF Symbols on iOS, Material Symbols on Android
						</span>
					</li>
					<li className="flex items-start gap-2">
						<span className="mt-1 text-lib">→</span>
						<span>
							Primitives only; domain pieces live in each app, built from these
						</span>
					</li>
				</ul>
			</section>
		</div>
	)
}
