import{j as e,ai as s}from"./index-CTlDq7Xf.js";import{C as t}from"./CodeBlock-Bf8lfgvL.js";import{P as o}from"./PropsTable-BguU5GCV.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";const r=[{description:"The app, the platform and the screen: shop://ios/orders",name:"url",type:"string"},{description:'By testId and position: [testId="orders"] > Item:nth-of-type(2)',name:"element.selector",type:"string"},{description:"The file that declares the component. Missing when it cannot be told",name:"component_files",type:"object"},{description:"Always empty",name:"scroll",type:"object"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Records"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Each mark is a JSON file and two images in .review/, for an agent to resolve."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What changes from the web"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground",children:["The fields and the way to resolve them are those of"," ",e.jsx(s,{className:"text-lib underline underline-offset-4",to:"/libs/react-reviewer/records",children:"react-reviewer"}),". These carry what an app has instead of a page."]}),e.jsx(o,{props:r})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"An example"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"Part of the record of a row in a list."}),e.jsx(t,{code:`{
  "number": 3,
  "status": "open",
  "scope": { "type": "here" },
  "comment": "The price should line up with the title",
  "url": "shop://ios/orders",
  "page_title": "Orders",
  "element": {
    "role": "button",
    "selector": "[testId=\\"orders.row.1038\\"]",
    "inside_dialog": null
  },
  "components": ["TuryListRow", "TuryList", "TuryPage", "OrdersPage"],
  "component_files": {
    "OrdersPage": "ios/Shop/Orders.swift"
  },
  "screenshots": {
    "screen": "20261229-135008-1877-screen.png",
    "crop": "20261229-135008-1877-crop.png"
  }
}`,language:"json"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The path of a screen"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"The path comes from the screen's name in the code: OrderDetailsPage is /order-details on both platforms."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Test cases"}),e.jsxs("p",{className:"max-w-3xl text-muted-foreground",children:["One"," ",e.jsx(s,{className:"text-lib underline underline-offset-4",to:"/libs/react-reviewer/cases",children:"test case"})," ","serves both platforms. Its open address does nothing here: go to the screen, then open the cases."]})]})]})}export{d as component};
