import{j as e}from"./index-BESOQmC5.js";import{A as t}from"./ArchitectureSection-D7dID-Sn.js";import"./CodeBlock-j_0jTQfM.js";import"./highlight-18-_-ir4.js";import"./copy-RJUqjoxb.js";import"./PropsTable-ClzM40a4.js";function c(){return e.jsx(t,{library:"@turystack/nestjs-audit",sections:[{example:`{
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
