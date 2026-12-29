import{j as e}from"./index-BONnMOjz.js";import{A as t}from"./ArchitectureSection-D7FiOPru.js";import"./CodeBlock-Bfbn3ig9.js";import"./highlight-B6AQ9geY.js";import"./copy-B-h3SIWD.js";import"./PropsTable-D_JPZaUX.js";function c(){return e.jsx(t,{library:"@turystack/nestjs-server",notes:["A route the contract promises and no controller serves yet has served: false.","The OpenAPI keeps requests, responses and errors."],sections:[{example:`{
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
