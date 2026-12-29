import{j as e,aC as i,aD as o,ai as t}from"./index-CTlDq7Xf.js";import{C as a}from"./CodeBlock-Bf8lfgvL.js";import{P as r}from"./PropsTable-BguU5GCV.js";import{i as l}from"./icons-DcGuneRe.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const d=i.reduce((s,n)=>s+n.screens.length,0),c=[{answers:"How do real apps look with this, on each phone?",body:"Whole screens by audience: the same state on iOS beside Android, a demo where recorded.",scale:"Layouts",status:`${d} screens across ${i.length} audiences`,title:"Audiences",to:"/libs/native-ui/audiences"},{answers:"What does the contract have?",body:"Every primitive: a still per variant, a demo where recorded, props, Swift and Kotlin usage.",scale:"Atoms",status:`${o.length} in the contract`,title:"Components",to:"/libs/native-ui/components"},{answers:"What do both platforms paint with?",body:"Colours, type, spacing, radius and sizes, the same on both platforms.",scale:"Foundations",status:`5 token sets · ${l.length} icons`,title:"Tokens and icons",to:"/libs/native-ui/tokens"}],m=[{default:"the locale's region",description:"The app’s country; another’s phone shows its code.",name:"country",type:"string"},{default:"'usd'",description:"Currency of money that names none, ISO 4217.",name:"currency",type:"string"},{default:"the locale's",description:"Pattern for dates, e.g. dd/MM/yyyy.",name:"dateFormat",type:"string"},{default:"the locale's",description:"Pattern for a date with its time.",name:"dateTimeFormat",type:"string"},{default:"the device's",description:"Numbers, dates and the labels’ language.",name:"locale",type:"Locale"},{default:"the locale's",description:"Pattern for times, e.g. HH:mm.",name:"timeFormat",type:"string"},{default:"the device's",description:"Where the dates are read.",name:"timeZone",type:"TimeZone · ZoneId"}];function b(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("header",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@turystack/native-ui"}),e.jsx("p",{className:"mt-3 max-w-prose text-lg text-muted-foreground",children:"One component contract for native apps: SwiftUI on iOS, Compose on Android. Same props, each platform its own behaviour."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Layers"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Screens in Audiences, primitives in Components."}),e.jsx("div",{className:"grid gap-4",children:c.map(s=>e.jsxs(t,{className:"group rounded-lg border border-border p-5 transition-colors hover:border-lib/50 hover:bg-muted/40",to:s.to,children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[e.jsxs("div",{className:"flex items-baseline gap-3",children:[e.jsx("h3",{className:"font-display font-semibold text-lg",children:s.title}),e.jsx("span",{className:"text-muted-foreground text-xs uppercase tracking-wider",children:s.scale})]}),e.jsx("span",{className:"rounded-lg border border-border px-3 py-0.5 text-muted-foreground text-xs",children:s.status})]}),e.jsx("p",{className:"mt-2 font-medium text-lib text-sm",children:s.answers}),e.jsx("p",{className:"mt-2 max-w-prose text-muted-foreground text-sm",children:s.body})]},s.title))})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Installation"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"One npm package: Xcode and Gradle read it from node_modules."}),e.jsx(a,{tabs:[{code:`// Package.swift
.package(name: "NativeUI", path: "node_modules/@turystack/native-ui/ios"),
.product(name: "NativeUI", package: "NativeUI")`,label:"iOS · Swift Package",language:"swift"},{code:`// settings.gradle.kts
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
implementation(libs.firebase.messaging)`,label:"Android · Gradle",language:"kotlin"},{code:"pnpm add -D @turystack/native-ui @turystack/native-i18n",label:"npm",language:"bash"}]}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Android: nativeui needs nativei18n and reads native-ui's catalogue as libs; an app with its own catalogue copies those entries."}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Push on Android: the app adds firebase-messaging and declares TuryPushMessagingService and POST_NOTIFICATIONS; the library declares none."}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["Labels and error words come with it, from"," ",e.jsx(t,{className:"text-lib hover:underline",to:"/libs/native-i18n",children:"@turystack/native-i18n"}),", re-exported."]}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["Reviewing screens in the running app:"," ",e.jsx(t,{className:"text-lib hover:underline",to:"/libs/native-reviewer",children:"@turystack/native-reviewer"}),"."]})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Wrap the app once in the provider: theme, labels, format, colour scheme and permissions; every Tury component reads it."}),e.jsx(a,{tabs:[{code:`import NativeUI

@main
struct App: SwiftUI.App {
    var body: some Scene {
        WindowGroup {
            RootView()
                .turyProvider()
        }
    }
}`,label:"iOS · Swift",language:"swift"},{code:`import com.turystack.nativeui.theme.TuryProvider

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            TuryProvider { RootScreen() }
        }
    }
}`,label:"Android · Kotlin",language:"kotlin"}]}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"A new colour scheme repaints the same views: what the person was doing stays."}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["iOS Debug: the provider holds each page to 256 KB of main-thread stack. UI tests pass"," ",e.jsx("code",{className:"text-xs",children:"-turyStackLimit 1008"}),", the iPhone's stack."]})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Format"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"TuryFormatDefaults, the provider's format. A value left out keeps the one around it."}),e.jsx(a,{tabs:[{code:`TuryProvider(format: TuryFormatDefaults(
    country: "BR",
    currency: "brl",
    locale: Locale(identifier: "pt_BR")
)) {
    RootView()
}

// +5511987654321 → (11) 98765-4321
// +15551234567   → +1 (555) 123-4567`,label:"iOS · Swift",language:"swift"},{code:`TuryProvider(
    format = TuryFormatDefaults(
        country = "BR",
        currency = "brl",
        locale = Locale.forLanguageTag("pt-BR"),
    ),
) { RootScreen() }

// +5511987654321 → (11) 98765-4321
// +15551234567   → +1 (555) 123-4567`,label:"Android · Kotlin",language:"kotlin"}]}),e.jsx(r,{props:m})]}),e.jsxs("section",{className:"space-y-3",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Features"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Not cross-platform UI: two native libraries that keep one contract"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Sheets, menus, dialogs, back and switches behave as each system does"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Icons are names: SF Symbols on iOS, Material Symbols on Android"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Primitives only; domain pieces live in each app, built from these"})]})]})]})]})}export{b as component};
