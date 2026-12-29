import{j as e}from"./index-F7w5fGnK.js";import{A as n}from"./ArchitectureSection-peSuab2o.js";import"./CodeBlock-D9zHDkNF.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";import"./PropsTable-bDDYiRSb.js";function p(){return e.jsx(n,{library:"@turystack/nestjs-storage",sections:[{example:`{
  "accept": [
    "image/png",
    "image/jpeg",
    "image/webp"
  ],
  "download": [],
  "id": "user_avatar",
  "maxSizeBytes": 5242880,
  "name": "user_avatar",
  "slug": "user-avatar",
  "upload": [
    {
      "audience": "backoffice",
      "permissions": [
        "backoffice:profile.update"
      ]
    },
    {
      "audience": "customer",
      "permissions": [
        "customer:profile.update"
      ]
    }
  ],
  "visibility": "public",
  "key": "users/{targetId}/user-avatar/{secondaryTargetId}/{basename}"
}`,fields:[{description:"The context name",name:"id / name",type:"string"},{description:"Its segment in the key",name:"slug",type:"string"},{description:"The object key, with {targetId}, {secondaryTargetId} and {basename} in place",name:"key",type:"string"},{description:"Accepted content types",name:"accept",type:"string[]"},{description:"Largest upload",name:"maxSizeBytes",type:"number"},{description:"Who reads the object",name:"visibility",type:"'public' | 'private'"},{description:"Who may sign; '*' for a single access, [] for none",name:"upload / download",type:"{ audience, permissions[] }[]"},{description:"Pixel limits of an image",name:"imageBounds?",type:"Record<string, number>"}],name:"storage",recordedBy:"defineStorageContexts"}]})}export{p as component};
