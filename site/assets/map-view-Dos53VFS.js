import{j as e}from"./index-B-IOMC_S.js";import{C as t}from"./CodeBlock-BrRouT4T.js";import{P as s}from"./PropsTable-C3kAvQ6I.js";import{S as o}from"./SlotsTable-CTNryYtV.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const i=[{description:"Google Maps browser key, restricted to your domains.",name:"apiKey",required:!0,type:"string"},{default:"Google’s demo map id",description:"A cloud map style of your Google project.",name:"mapId",type:"string"},{description:"Names the map region.",name:"label",required:!0,type:"string"},{description:"The places to mark.",name:"items",required:!0,type:"T[]"},{description:"Stable identity; what onSelect reports.",name:"itemKey",required:!0,type:"keyof T | ((item: T) => string)"},{description:"Marker text and accessible name.",name:"itemLabel",required:!0,type:"keyof T | ((item: T) => string)"},{description:"Where the marker sits.",name:"itemPosition",required:!0,type:"keyof T | ((item: T) => MapViewCoordinates)"},{default:'"default"',description:"Colour of the marker’s dot.",name:"itemTone",type:'(item: T) => "default" | "info" | "success" | "warning" | "danger"'},{description:"Replaces the dot, e.g. an icon.",name:"itemLeftSection",type:"(item: T) => React.ReactNode"},{description:"First view’s centre; default fits every marker.",name:"center",type:"{ latitude: number; longitude: number }"},{default:"10",description:"Zoom with center, 0 to 22.",name:"zoom",type:"number"},{description:"Controlled selected key.",name:"selected",type:"string | null"},{description:"Uncontrolled selected key.",name:"defaultSelected",type:"string | null"},{description:"A marker’s key, or null on the empty map.",name:"onSelect",type:"(key: string | null) => void"},{default:'"md"',description:"Height: 16, 24 or 32rem, or the parent’s.",name:"height",type:'"sm" | "md" | "lg" | "fill"'},{description:"A point the reader marks; null shows none.",name:"pin",type:"MapViewCoordinates | null"},{description:"Turns pin mode on: click, drag or arrow keys move it.",name:"onPinChange",type:"(point: MapViewCoordinates) => void"}],n=`import { MapView } from '@turystack/react-ui'

const [storeId, setStoreId] = useState<string | null>('downtown')

<MapView
  apiKey={googleMapsKey}
  itemKey="id"
  itemLabel="name"
  itemPosition="position"
  itemTone={(store) => store.tone}
  items={stores}
  label="Stores"
  onSelect={setStoreId}
  selected={storeId}
/>`,r=`const [point, setPoint] = useState<MapViewCoordinates | null>(null)

<MapView
  apiKey={googleMapsKey}
  height="fill"
  itemKey="id"
  itemLabel="name"
  itemPosition={(store) => store.coordinates}
  items={stores}
  label="Pickup point"
  onPinChange={setPoint}
  pin={point}
/>`;function u(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("header",{children:[e.jsx("p",{className:"font-medium text-lib text-xs uppercase tracking-wider",children:"Data"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"MapView"}),e.jsx("p",{className:"mt-3 max-w-prose text-lg text-muted-foreground",children:"An interactive Google map of places, each a marker you can pick by pointer or keyboard."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Props"}),e.jsx(s,{props:i})]}),e.jsx(o,{slug:"map-view"}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The key"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"The map is Google’s and needs your own browser key, so this page draws none. Restrict the key to your domains."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Pick a store"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Markers are buttons in the tab order. A click on the empty map clears the selection."}),e.jsx(t,{code:n,filename:"example.tsx",language:"tsx"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Mark a point"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"With onPinChange a click puts the pin there; drag it, or move it with the arrow keys."}),e.jsx(t,{code:r,filename:"example.tsx",language:"tsx"})]})]})}export{u as component};
