import{j as e}from"./index-B-IOMC_S.js";import{A as t}from"./ArchitectureSection-B9RT0ih4.js";import"./CodeBlock-BrRouT4T.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";import"./PropsTable-C3kAvQ6I.js";function c(){return e.jsx(t,{library:"@turystack/nestjs-server",notes:["A route the contract promises and no controller serves yet has served: false.","The OpenAPI keeps requests, responses and errors."],sections:[{example:`{
  "id": "DELETE /v1/backoffice/roles/{role_id}",
  "audience": "backoffice",
  "authenticated": true,
  "contract": true,
  "method": "DELETE",
  "operationId": "deleteRole",
  "path": "roles/{role_id}",
  "permissions": [
    "backoffice:role.delete"
  ],
  "public": false,
  "served": true,
  "summary": "Delete a role",
  "tag": "Role",
  "version": 1,
  "handler": "RoleBackofficeController.remove"
}`,fields:[{description:"METHOD /v<version>/<audience>/<path>",name:"id",type:"string"},{description:"The API surface",name:"audience",type:"string"},{description:"The operation",name:"method / path / version",type:"string / number"},{description:"From the contract",name:"operationId / summary",type:"string"},{description:"What @ACL requires",name:"permissions",type:"string[]"},{description:"How it is reached",name:"public / authenticated",type:"boolean | null"},{description:"Declared in the contract, served by a controller",name:"contract / served",type:"boolean"},{description:"Controller.method",name:"handler?",type:"string"}],meta:"openapi — the document and versions by audience",name:"routes",recordedBy:"defineRoute / defineContract / @Route"}]})}export{c as component};
