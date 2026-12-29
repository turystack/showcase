import{j as e}from"./index-DDdT-VUl.js";import{C as s}from"./CodeBlock-Dj0zvIU3.js";import{P as r}from"./PropsTable-BdQzxnXR.js";import"./highlight-CnlyHl-5.js";import"./copy-Cbqw__Y5.js";const n=[{description:"<kind>:<sha256> of the id, code or token hash",name:"oauth_store_record_id",type:"text primary key"},{description:"transaction, authorization_code, revoked_refresh_token",name:"kind",type:"text not null"},{description:"The record, as the store hands it back",name:"payload",type:"jsonb not null"},{description:"Indexed: oauth_store_record_expires_at_index",name:"expires_at",type:"timestamptz not null"},{description:"Default now()",name:"created_at",type:"timestamptz not null"},{description:"Default false. The schema builder adds it, never declare it",name:"is_test",type:"boolean not null"}],i=["Every read filters expires_at > now: no expired row comes back","takeCode is one DELETE … RETURNING: of two tasks, exactly one wins","Each write sweeps 100 expired rows, SKIP LOCKED: it never waits","deleteExpired() deletes them all, for a scheduled job"],d=["Each record expires in Redis at its own expires_at (PXAT); a read checks it again","A code is taken with GETDEL: of two tasks redeeming it, exactly one gets it","Keys are oauth:<transaction|code|revoked>:<sha256>: no value to replay","A Redis failure fails the request: it uses the raw client, not CacheService"];function o({entries:a}){return e.jsx("ul",{className:"space-y-2 text-muted-foreground",children:a.map(t=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:t})]},t))})}function u(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"The store"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"Where transactions, codes and signed-out refresh tokens live. The default is this process's memory: one process only."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"More than one task"}),e.jsx("p",{className:"text-muted-foreground",children:"On two processes a code from one cannot be redeemed on the other: a login fails for about half the users. Pass a shared store."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"PostgresqlOAuthCodeStore"}),e.jsx("p",{className:"text-muted-foreground",children:"Rows of oauth_store_record, a table your schema declares. Your migrations create it; the lib ships none."}),e.jsx(s,{code:`import {
  oauthStoreTables,
  PostgresqlOAuthCodeStore,
} from '@turystack/nestjs-oauth/postgresql'

export const databaseSchema = defineDatabaseSchema((schema) => ({
  ...oauthStoreTables(schema),
}))

OAuthModule.register((config) => ({
  clients,
  signInUrl: config.get('AUTH_APP_URL'),
  store: PostgresqlOAuthCodeStore,
})),`,filename:"app.module.ts",language:"ts"}),e.jsx(r,{props:n}),e.jsx(o,{entries:i}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Its own entry point: importing it asks DatabaseModule for the table, so a project without it imports only the root."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"RedisOAuthCodeStore"}),e.jsx("p",{className:"text-muted-foreground",children:"Keys in the Redis CacheModule already connects to. Install @turystack/nestjs-cache and ioredis; the root entry loads neither."}),e.jsx(s,{code:`import { RedisOAuthCodeStore } from '@turystack/nestjs-oauth/redis'

CacheModule.register((config) => ({
  adapter: 'redis',
  redis: { url: config.get('REDIS_URL') },
})),
OAuthModule.register((config) => ({
  clients,
  signInUrl: config.get('AUTH_APP_URL'),
  store: RedisOAuthCodeStore,
})),`,filename:"app.module.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Its own entry point, like /postgresql. Register both modules in the same root."}),e.jsx(o,{entries:d})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Another store"}),e.jsx("p",{className:"text-muted-foreground",children:"Another shared storage implements OAuthCodeStore and is passed the same way. Records arrive snake_case."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"A revocation only has to outlive its expires_at: a TTL key is enough."})]})]})}export{u as component};
