import{j as e}from"./index-DDdT-VUl.js";import{A as t}from"./ArchitectureSection-Ck5887UK.js";import"./CodeBlock-Dj0zvIU3.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";import"./PropsTable-BdQzxnXR.js";function c(){return e.jsx(t,{library:"@turystack/nestjs-audit",sections:[{example:`{
  "id": "order.cancelled",
  "subject": [
    "order_id"
  ],
  "changes": [
    "status"
  ],
  "from": [
    "order.order_cancelled"
  ],
  "catalogued": true
}`,fields:[{description:"The action",name:"id",type:"string"},{description:"Keys of what it is about",name:"subject",type:"string[]"},{description:"What it records as changed",name:"changes",type:"string[]"},{description:"Events it is derived from",name:"from",type:"string[]"},{description:"In the catalogue",name:"catalogued",type:"boolean"}],meta:"catalogue — the actions, in declaration order",name:"audit",recordedBy:"defineAuditAction / defineAuditCatalogue"}]})}export{c as component};
