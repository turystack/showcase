import{j as e}from"./index-BESOQmC5.js";import{C as t}from"./CodeBlock-j_0jTQfM.js";import{P as s}from"./PropsTable-ClzM40a4.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";const n=[{description:"A file, or a folder of .txt files",name:"source",type:"string"},{description:"The String Catalog",name:"ios",type:"string"},{description:"The words Android registers",name:"android",type:"string"},{description:"Words that name Apple's store or device, for Android",name:"androidChanges",type:"string"},{description:"Where the keys are read: an unknown one is refused",name:"code",type:"array"}],r=[{description:"Without a word in every language",name:"A line",type:"source"},{description:"Written twice, or read by the code and never written",name:"A key",type:"source"},{description:"Of a key that does not exist",name:"An Android change",type:"androidChanges"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("p",{className:"font-medium text-lib text-sm",children:"Guide"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"The app's own texts"}),e.jsx("p",{className:"mt-3 max-w-3xl text-lg text-muted-foreground",children:"Each text written once, for iOS and Android, in one file."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Write"}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"One text a line: the key, then its words in each language."}),e.jsx(t,{code:`order.title|Order|Pedido
order.empty|No orders yet|Nenhum pedido ainda`,language:"text"})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Turn into files"}),e.jsx(t,{code:`import { defineTexts, generateTexts, staleTexts } from '@turystack/native-i18n/texts'

const texts = defineTexts({
  languages: ['en', 'pt-BR'],
  tables: [{
    source: 'apps/customer/texts',
    ios: 'apps/customer/ios/CustomerApp/Localizable.xcstrings',
    android: 'apps/customer/android/src/main/resources/texts/customer.json',
  }],
})

generateTexts(root, texts)  // writes what changed
staleTexts(root, texts)     // what is out of date, for a check`,language:"ts"}),e.jsx(s,{props:n}),e.jsx("p",{className:"max-w-3xl text-muted-foreground",children:"With @turystack/native-config, its generate and check already run both."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What it refuses"}),e.jsx(s,{props:r})]})]})}export{l as component};
