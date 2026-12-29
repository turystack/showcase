import{j as e}from"./index-B-IOMC_S.js";import{C as s}from"./CodeBlock-BrRouT4T.js";import{P as t}from"./PropsTable-C3kAvQ6I.js";import"./highlight-CqTANdfR.js";import"./copy-B5U3v7Fa.js";const r=[{description:"Static key or (args) => key.",name:"key",required:!0,type:"CacheKeyResolver<T>"},{description:"timeToLiveSeconds, mode, and groups: a name, a list or (args) => name(s).",name:"options",required:!1,type:"CacheGetOptions<T>"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"@Cache.Get"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Cache-aside (read-through) decorator: serves the cached value or runs the method and caches the result."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`Cache.Get<T extends unknown[]>(key: CacheKeyResolver<T>, options?: CacheGetOptions<T>): MethodDecorator

// CacheKeyResolver<T>
// a static string, or (args: T) => string | Promise<string>`,filename:"cache.decorator.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { Cache } from '@turystack/nestjs-cache'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'

@Injectable()
export class GetUserUseCase {
  constructor(
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
  ) {}

  @Cache.Get<[{ user_id: string }]>(([input]) => \`user:\${input.user_id}\`, {
    groups: ([input]) => \`user:\${input.user_id}\`,
    timeToLiveSeconds: 60,
  })
  async execute(input: { user_id: string }) {
    return this.userRepository.findByIdOrThrow(input.user_id, notFound)
  }
}`,filename:"get-user.ts",language:"ts"}),e.jsxs("p",{className:"text-muted-foreground text-sm",children:[e.jsx("code",{children:"null"})," and ",e.jsx("code",{children:"undefined"})," are not cached: the next call runs the method again. ",e.jsx("code",{children:"groups"})," is what"," ",e.jsx("code",{children:"@Cache.DeleteGroups"})," drops the entry by."]})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Parameters"}),e.jsx(t,{props:r})]})]})}export{d as component};
