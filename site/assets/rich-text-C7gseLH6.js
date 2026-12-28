import{j as e}from"./index-BGY4iCel.js";import{c as s,M as i}from"./rich-text-CggXwFJr.js";import{C as l}from"./CodeBlock-CHiW7IQ8.js";import{C as t}from"./ComponentPreview-DJPFoTRO.js";import{P as n}from"./PropsTable-Gn_64syu.js";import{S as o}from"./SlotsTable-DZj1fN2W.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const r=[{description:"The Markdown to show, as RichTextInput delivers it.",name:"value",required:!0,type:"string | null | undefined"},{default:'"md"',description:"Text size; titles follow it.",name:"size",type:'"sm" | "md"'},{default:"2",description:"Outline level of the first title; the others follow it.",name:"headingLevel",type:"1 | 2 | 3 | 4 | 5 | 6"},{description:"Language of the text, when it is not the page’s.",name:"lang",type:"string"}],a=`## Exchange policy

You have **30 days** from delivery to exchange a product, *with the tag on*.

1. Open the order and choose **Exchange**.
2. Pack the product in its box:
   - with every part
   - with the invoice
3. Hand it in at any [collection point](https://example.com/points).

> Underwear and gift cards cannot be exchanged.

---

Questions? Write to [help@example.com](mailto:help@example.com).`,c=`Opening hours
Monday to Friday, 9am to 6pm

1. Bring the receipt
2. Bring the product in its box`,d=`<img src=x onerror=alert(1)>
[Claim your prize](javascript:alert(1))`,h=`import { RichText, richTextToPlainText } from '@turystack/react-ui'

// What somebody wrote in a RichTextInput
<RichText value={shop.exchange_policy} />

// Inside a dialog, under its title: smaller, and one level down the outline
<RichText headingLevel={3} size="sm" value={shop.exchange_policy} />

// A text in another language than the page
<RichText lang="fr" value={product.description.fr} />

// Four lines of it in a card: the words, without the marks
<p className="line-clamp-4 whitespace-pre-line">
  {richTextToPlainText(product.description)}
</p>`;function j(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("header",{children:[e.jsx("p",{className:"font-medium text-lib text-xs uppercase tracking-wider",children:"Typography"}),e.jsx("h1",{className:"mt-2 font-bold font-display text-3xl tracking-tight",children:"RichText"}),e.jsx("p",{className:"mt-3 max-w-prose text-lg text-muted-foreground",children:"Shows a formatted text somebody wrote in a RichTextInput, without loading the editor."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Props"}),e.jsx(n,{props:r})]}),e.jsx(o,{slug:"rich-text"}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What it reads"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Paragraphs, titles of three levels, bold, italic, lists, quotes, links and dividers — the subset of Markdown the editor writes."}),e.jsx(t,{title:"An exchange policy",children:e.jsx("div",{className:"w-full max-w-lg",children:e.jsx(s,{headingLevel:3,value:a})})}),e.jsx(t,{title:"sm",children:e.jsx("div",{className:"w-full max-w-lg",children:e.jsx(s,{headingLevel:3,size:"sm",value:a})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A text from before the editor"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"A plain text is already a valid value: its line breaks stay, and numbered lines read as a list with the numbers they had."}),e.jsx(t,{title:"Plain text, line breaks kept",children:e.jsx("div",{className:"w-full max-w-lg",children:e.jsx(s,{value:c})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Written by one person, read by another"}),e.jsx("p",{className:"max-w-prose text-muted-foreground text-sm",children:"Nothing in the value becomes markup. HTML shows as text, and a link opens only a web page, an email or a phone number."}),e.jsx(t,{title:"HTML and an unsafe link stay text",children:e.jsx("div",{className:"w-full max-w-lg",children:e.jsx(s,{value:d})})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"In a few lines"}),e.jsxs("p",{className:"max-w-prose text-muted-foreground text-sm",children:[e.jsx("code",{className:"rounded-lg bg-muted px-1.5 py-0.5 text-xs",children:"richTextToPlainText"})," ","gives the words without the marks, for a card or a search result."]}),e.jsx(t,{title:"The beginning of the policy, in a card",children:e.jsx("p",{className:"line-clamp-3 w-full max-w-sm whitespace-pre-line text-muted-foreground text-sm",children:i(a)})})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(l,{code:h,filename:"example.tsx",language:"tsx"})]})]})}export{j as component};
