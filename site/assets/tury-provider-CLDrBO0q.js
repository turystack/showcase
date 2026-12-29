import{j as e}from"./index-BESOQmC5.js";import{C as o}from"./CodeBlock-j_0jTQfM.js";import{P as t}from"./PropsTable-ClzM40a4.js";import{S as s}from"./SlotsTable-DVDxiKsx.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";const a=[{description:"The application the provider wraps.",name:"children",required:!0,type:"React.ReactNode"},{default:'"system"',description:"ColorSchemeProvider’s first-visit default; storage wins.",name:"defaultColorScheme",type:'"system" | "dark" | "light"'},{default:"undefined",description:"Per-component default props; explicit props win.",name:"defaults",type:"ComponentDefaults"},{default:"undefined",description:"TuryMessagesProvider overrides, over the English defaults.",name:"messages",type:"PartialTuryMessages"},{default:"undefined",description:"FormatProvider locale, time zone and currency.",name:"format",type:"FormatDefaults"},{default:"undefined",description:"NavigationProvider router; unset, links load the page.",name:"navigation",type:"NavigationAdapter"},{default:"undefined",description:"PortalProvider container; unset, overlays go to body.",name:"portalContainer",type:"HTMLElement | null | (() => HTMLElement | null)"}],i=`// tury-provider.tsx, in full
export function TuryProvider({
  children,
  defaultColorScheme,
  defaults,
  format,
  messages,
  navigation,
  portalContainer,
}: TuryProviderProps) {
  return (
    <PortalProvider container={portalContainer}>
      <TuryMessagesProvider messages={messages}>
        <FormatProvider format={format}>
          <ColorSchemeProvider defaultColorScheme={defaultColorScheme}>
            <ComponentDefaultsProvider defaults={defaults}>
              <NavigationProvider
                isInternal={navigation?.isInternal}
                navigate={navigation?.navigate}
              >
                {children}
                <Toast />
              </NavigationProvider>
            </ComponentDefaultsProvider>
          </ColorSchemeProvider>
        </FormatProvider>
      </TuryMessagesProvider>
    </PortalProvider>
  )
}`,n=`import { TuryProvider } from '@turystack/react-ui'
import '@turystack/react-ui/styles.css'

// One provider, at the root, above the router
createRoot(document.getElementById('root')!).render(
  <TuryProvider defaultColorScheme="system">
    <App />
  </TuryProvider>,
)

// All three concerns configured at once
<TuryProvider
  defaultColorScheme="dark"
  messages={{ common: { cancel: 'Cancelar' } }}
  portalContainer={() => document.getElementById('overlays')}
>
  <App />
</TuryProvider>

// Every internal link the library renders follows the app's router
function Root() {
  const router = useRouter() // @tanstack/react-router

  return (
    <TuryProvider navigation={{ navigate: (href) => void router.navigate({ href }) }}>
      <Outlet />
    </TuryProvider>
  )
}

// The theme's behaviour beside its look: its defaults.json
import themeDefaults from '@acme/theme/web/defaults'
<TuryProvider defaults={themeDefaults}>
  <App />
</TuryProvider>

// Everything below it now works
const { colorScheme, changeColorScheme } = useColorScheme()
const messages = useTuryMessages()
toast.success('Saved')`,d=[{provides:"The DOM node every overlay portals into.",reads:"portalContainer",slug:"portal-provider"},{provides:"Every string the library renders, merged over the defaults.",reads:"messages",slug:"tury-messages-provider"},{provides:"Locale, time zone and currency for every formatter.",reads:"format",slug:"format-provider"},{provides:"The light/dark choice, persisted and painted onto <html>.",reads:"defaultColorScheme",slug:"color-scheme-provider"},{provides:"The default props a theme gives each component.",reads:"defaults",slug:"component-defaults-provider"},{provides:"The router every internal link the library renders follows.",reads:"navigation",slug:"navigation-provider"}];function v(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("header",{children:[e.jsx("p",{className:"font-medium text-lib text-xs uppercase tracking-wider",children:"Core"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"TuryProvider"}),e.jsx("p",{className:"mt-3 max-w-prose text-lg text-muted-foreground",children:"The one element an application mounts at its root."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Props"}),e.jsx(t,{props:a})]}),e.jsx(s,{slug:"tury-provider"}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What it composes"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:["Six providers, outside in as the table below lists them, with"," ",e.jsx("code",{className:"rounded-lg bg-muted px-1.5 py-0.5 text-xs",children:"<Toast />"})," ","after the children."]}),e.jsx(o,{code:i,filename:"tury-provider.tsx",language:"tsx"}),e.jsx("div",{className:"overflow-hidden rounded-lg border border-border",children:e.jsx("table",{className:"w-full text-sm",children:e.jsx("tbody",{children:d.map(r=>e.jsxs("tr",{className:"border-border border-b last:border-b-0",children:[e.jsx("td",{className:"px-4 py-3 align-top",children:e.jsx("code",{className:"rounded-lg bg-muted px-1.5 py-0.5 text-foreground text-xs",children:r.slug})}),e.jsxs("td",{className:"px-4 py-3 align-top text-muted-foreground",children:["reads"," ",e.jsx("code",{className:"rounded-lg bg-muted px-1.5 py-0.5 text-xs",children:r.reads})," ","— ",r.provides]})]},r.slug))})})}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Use the individual providers for one concern alone, e.g. a subtree in a second language."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(o,{code:n,filename:"main.tsx",language:"tsx"})]})]})}export{v as component};
