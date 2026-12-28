import{j as e}from"./index-BGY4iCel.js";import{C as s}from"./CodeBlock-CHiW7IQ8.js";import{P as t}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const r=[{description:"Names the entry can be dropped by, all at once, with deleteGroups: ['user:1'].",name:"groups",required:!1,type:"string[]"},{description:"'NX': only if absent; 'XX': only if present.",name:"mode",required:!1,type:"'NX' | 'XX'"},{default:"3600",description:"Time to live in seconds. A positive number.",name:"timeToLiveSeconds",required:!1,type:"number"}];function d(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"CacheService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Injectable service that exposes all cache operations with automatic superjson serialization."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Methods"}),e.jsx(s,{code:`// Redis only for a pattern; DynamoDB answers one exact key
keys(pattern: string): Promise<string[]>

get<T>(key: string): Promise<T | null>

set<T>(key: string, value: T, options?: CacheOptions): Promise<boolean>

exists(key: string): Promise<boolean>

increment(key: string, options?: { timeToLiveSeconds?: number; expiry?: 'always' | 'on-create' }): Promise<number>

decrement(key: string): Promise<number>

// How many were deleted. A key with * is Redis only
delete(keys: string[]): Promise<number>

// Drops every entry last written with one of the groups, on both adapters
deleteGroups(groups: string[]): Promise<void>`,filename:"cache-service.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { CacheService } from '@turystack/nestjs-cache'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'

@Injectable()
export class GetUserUseCase {
  constructor(
    private readonly cacheService: CacheService,
    @InjectRepository('user') private readonly userRepository: Repository<'user'>,
  ) {}

  async execute({ user_id }: { user_id: string }) {
    const cached = await this.cacheService.get<User>(\`user:\${user_id}\`)
    if (cached) return cached

    const user = await this.userRepository.findByIdOrThrow(user_id, notFound)
    await this.cacheService.set(\`user:\${user_id}\`, user, { timeToLiveSeconds: 60 })
    return user
  }
}`,filename:"get-user.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Groups"}),e.jsx("p",{className:"text-muted-foreground",children:"To drop many entries at once, name what they have in common when you write them."}),e.jsx(s,{code:"await this.cacheService.set(`user:${id}:orders`, orders, { groups: [`user:${id}`] })\nawait this.cacheService.set(`user:${id}:profile`, profile, { groups: [`user:${id}`] })\n\nawait this.cacheService.deleteGroups([`user:${id}`]) // both are gone",filename:"groups",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"CacheOptions"}),e.jsx(t,{props:r})]})]})}export{d as component};
