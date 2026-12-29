import{j as e}from"./index-DDdT-VUl.js";import{C as s}from"./CodeBlock-Dj0zvIU3.js";import{P as t}from"./PropsTable-BdQzxnXR.js";import{S as r}from"./StorageSection-DNDOCgKp.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const a=[{description:"Group, array of groups, or (args) => group(s) to drop.",name:"group",required:!0,type:"CacheDeleteKeyResolver<T>"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Cache.DeleteGroups"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Runs the method, then drops every entry written with the group, whatever their number."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:"Cache.DeleteGroups<T extends unknown[]>(group: CacheDeleteKeyResolver<T>): MethodDecorator",filename:"cache.decorator.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx("p",{className:"text-muted-foreground",children:"Name what the entries have in common when you write them. The write that changes it drops them all."}),e.jsx(s,{code:`import { Cache } from '@turystack/nestjs-cache'

@Injectable()
export class ListUserOrdersUseCase {
  @Cache.Get<[{ user_id: string; page: number }]>(
    ([input]) => \`user:\${input.user_id}:orders:\${input.page}\`,
    { groups: ([input]) => \`user:\${input.user_id}\`, timeToLiveSeconds: 300 },
  )
  async execute(input: { user_id: string; page: number }) {}
}

@Injectable()
export class UpdateUserUseCase {
  // every page of the orders, the profile, whatever joined the group
  @Cache.DeleteGroups<[UpdateUserInput]>(([input]) => \`user:\${input.user_id}\`)
  async execute(input: UpdateUserInput) {}
}`,filename:"user-use-cases.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["Outside a decorator:"," ",e.jsxs("code",{children:["set(key, value, ","{"," groups: ['user:1'] ","}",")"]})," ","and ",e.jsx("code",{children:"deleteGroups(['user:1'])"})," of ",e.jsx("code",{children:"CacheService"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"How it works"}),e.jsx(r,{items:["It works on both adapters. A pattern, such as user:1:*, works on Redis only","On DynamoDB an entry keeps the generation its groups had, and deleting a group deletes the generation: one write per group","Reading an entry with groups costs one more read per group on DynamoDB","An entry written afterwards with the same group is not affected","An error of the storage goes up, as in @Cache.Delete"]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Parameters"}),e.jsx(t,{props:a})]})]})}export{l as component};
