import{j as e}from"./index-CTlDq7Xf.js";import{A as t}from"./ArchitectureSection-CZq0ZD1M.js";import"./CodeBlock-Bf8lfgvL.js";import"./highlight-BZrWT31x.js";import"./copy-DwgYZN3K.js";import"./PropsTable-BguU5GCV.js";function c(){return e.jsx(t,{library:"@turystack/nestjs-audit",sections:[{example:`{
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
