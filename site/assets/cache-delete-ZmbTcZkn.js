import{j as e}from"./index-DDdT-VUl.js";import{C as s}from"./CodeBlock-Dj0zvIU3.js";import{P as t}from"./PropsTable-BdQzxnXR.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const r=[{description:"Key, key array, or (args) => key(s) to delete.",name:"key",required:!0,type:"CacheDeleteKeyResolver<T>"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Cache.Delete"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Runs the method, then deletes the resolved cache key(s). When the method throws, nothing is deleted."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`Cache.Delete<T extends unknown[]>(key: CacheDeleteKeyResolver<T>): MethodDecorator

// CacheDeleteKeyResolver<T>
// a key, an array of keys, or (args: T) => key(s) | Promise<key(s)>`,filename:"cache.decorator.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { Cache } from '@turystack/nestjs-cache'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'

@Injectable()
export class DeleteUserUseCase {
  constructor(
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
  ) {}

  @Cache.Delete<[{ user_id: string }]>(([input]) => \`user:\${input.user_id}\`)
  async execute(input: { user_id: string }) {
    return this.userRepository.deleteById(input.user_id)
  }
}

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
  ) {}

  // several keys: the user and the profile page that embeds it
  @Cache.Delete<[UpdateUserInput]>(([input]) => [
    \`user:\${input.user_id}\`,
    \`profile:\${input.user_id}\`,
  ])
  async execute({ user_id, ...data }: UpdateUserInput) {
    return this.userRepository.updateById(user_id, data)
  }
}`,filename:"user-use-cases.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"When the deletion fails"}),e.jsx("p",{className:"text-muted-foreground",children:"The error goes up to the caller. The method already ran, so its write stays; the entry stays too, until its time to live ends."}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:["A key with ",e.jsx("code",{children:"*"})," is Redis only. On DynamoDB, write the entries with ",e.jsx("code",{children:"groups"})," and use"," ",e.jsx("code",{children:"@Cache.DeleteGroups"}),"."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Parameters"}),e.jsx(t,{props:r})]})]})}export{l as component};
