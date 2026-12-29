import{j as e}from"./index-F7w5fGnK.js";import{C as t}from"./CodeBlock-D9zHDkNF.js";import"./highlight-WdFwvY8B.js";import"./copy-DM0vVnEF.js";function n(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Who acted"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The actor comes from the envelope, never from the payload: a payload can never name someone else."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The actor block"}),e.jsx("p",{className:"text-muted-foreground",children:"Every event @turystack/nestjs-events publishes carries it beside the correlation id, read off the authenticated context of the operation."}),e.jsx(t,{code:`{
  "turystack": {
    "version": 2,
    "correlation_id": "...",
    "actor": { "actor_kind": "user", "actor_user_id": "usr_…", "session_id": "ses_…", "client": "console", "ip_address": "189.40.12.80", "user_agent": "Mozilla/5.0 …" },
    "published_at": "2026-09-24T16:02:08.000Z"
  },
  "data": { }
}`,filename:"the envelope",language:"json"}),e.jsx(t,{code:`the operation                                  actor_kind  person's fields*       correlation_id
a signed-in person's request                   user        session and request    the request's
a session on an operator audience              operator    the same               the request's
a webhook after declareProvider(name)          provider    null                   the request's
a consumer, a scheduler, a script              system      null                   the original action's,
  (a write derived from another)                                                  restored by the worker

* actor_user_id, session_id, client, ip_address, user_agent`,filename:"actor_kind",language:"bash"}),e.jsx("p",{className:"text-muted-foreground",children:"A write derived from another has no actor of its own: it is system, and ties back to the person's action by the correlation id."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The worker never trusts the payload for the actor. An envelope without a block — an app without nestjs-context, an older publisher — is written as system."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A refused block"}),e.jsx("p",{className:"text-muted-foreground",children:"nestjs-events drops a malformed or inconsistent block on read (a system with a person, a person without an id) and marks the delivery actor_rejected: true. The worker records the action as system and logs a warn naming the action and the event, so the substitution is never silent."}),e.jsx(t,{code:`{"level":"warn","message":"The fact carried a malformed actor block — recorded as the system’s",
 "action":"member_role_changed","event":"<the event's name>"}`,filename:"LoggerService",language:"json"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"A person without a session"}),e.jsx("p",{className:"text-muted-foreground",children:"An action a person takes without signing in — a password reset by token, a sign-up by invitation — has no actor in the context. What it publishes is system, with no IP address and no user agent."}),e.jsx(t,{code:`// the token proved who the person is: put them in the context before publishing
this.contextService.setActor({ id: user.user_id, locale: user.locale })

// what the use-case publishes now is user, with the request's ip_address and user_agent`,filename:"reset-password.use-case.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Without that line the trail still records the action, as the system's."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"auditActor()"}),e.jsx(t,{code:`const actor = auditActor()
// {
//   actor_kind: 'user',         // user · operator · system · provider
//   actor_user_id: 'usr_…',
//   session_id: 'ses_…',
//   client: 'console',
//   ip_address: '189.40.12.80',
//   user_agent: 'Mozilla/5.0 …',
//   correlation_id: '…',        // null outside an operation
// }`,filename:"auditActor",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"The block of the operation in flight, plus its correlation id. The mapping is actorOfContext of nestjs-events — the one the publisher puts in every envelope, so the two never disagree."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"declareProvider"}),e.jsx(t,{code:`// first thing in the webhook: what it publishes is the provider's
declareProvider('stripe')   // true
                            // false outside an operation (no scope in flight)
                            // throws when no context reader is registered (no ContextModule)`,filename:"stripe-webhook.controller.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"It writes the context's provider: every event the operation publishes then carries actor_kind provider, with every person's field null. A blank name throws."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Without ContextModule of @turystack/nestjs-context registered, it throws rather than let the webhook's actions read as the system's in silence."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"The inversion — registerAuditContext"}),e.jsx("p",{className:"text-muted-foreground",children:"This package never imports @turystack/nestjs-context. The context package pushes its reader in at boot and removes it at shutdown."}),e.jsx(t,{code:`// what nestjs-context does for you, at boot
registerAuditContext(getCurrentContext)

// and at shutdown
registerAuditContext(undefined)`,filename:"nestjs-context's LogContextBridge",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"A direct dependency would be a cycle, and an optional peer would have to be imported asynchronously, which the synchronous auditActor cannot await. The reader lives on globalThis under a Symbol.for key, so two copies of this package in one process share it."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Where the fields come from"}),e.jsx(t,{code:`// @turystack/nestjs-access — the backoffice's sessions act as the platform's operator
audiences: {
  backoffice: { clients: ['backoffice'], permissions: 'backoffice', operator: true },
}

// @turystack/nestjs-context
actor:   id, organizationId, locale, kind ('operator' on such an audience), sessionId, client
context: ipAddress, userAgent (filled by nestjs-server), provider (set by a webhook)`,filename:"sources",language:"ts"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Authentication publishes who acts into the context; the publisher reads it into the block. Nothing the request sends can change it."})]})]})}export{n as component};
