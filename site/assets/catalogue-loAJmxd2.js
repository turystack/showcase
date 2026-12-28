import{j as e}from"./index-BGY4iCel.js";import{C as t}from"./CodeBlock-CHiW7IQ8.js";import{P as a}from"./PropsTable-Gn_64syu.js";import"./highlight-rMeUU4VV.js";import"./copy-QK1_txKQ.js";const n=[{description:"<subject>_<past participle> in snake_case: a regular verb in -ed, or one of IRREGULAR_PAST_PARTICIPLES.",name:"action",required:!0,type:"string"},{description:"A zod object naming at least one id: what the action is about.",name:"subject",required:!0,type:"z.ZodObject"},{default:"[]",description:"The snake_case fields whose before and after the action records, each once.",name:"changes",type:"readonly string[]"},{description:"The fact(s) the action is recorded from. An object-shaped event must declare identifier.",name:"from",required:!0,type:"EventContract | readonly EventContract[]"},{description:"Builds the row from one fact, already parsed by its schema. Pure: no lookup, no clock. null when the fact is not this action’s.",name:"map",required:!0,type:"(fact, { name }) => AuditEntry | null"}],o=[{description:"The organization whose data changed, whoever acted; null only for a person’s own account. Stated, never defaulted.",name:"organization_id",required:!0,type:"string | null"},{description:"Narrows the organization to one workspace.",name:"workspace_id",type:"string | null"},{description:"The ids the action is about, by the action’s subject schema.",name:"subject",required:!0,type:"z.input<subject>"},{default:"{}",description:"{ field: { before, after } } of the declared fields.",name:"changes",type:"Partial<Record<field, AuditChange>>"},{default:"published_at",description:"When it happened, by the producer’s clock. Else the envelope’s published_at, else the worker’s clock.",name:"occurred_at",type:"Date | string"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"Catalogue"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"A closed set in code: each action the trail records, and the facts it comes from. A wrong declaration fails the boot, not a write."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"defineAuditAction"}),e.jsx(a,{props:n}),e.jsx(t,{code:`export const memberRoleChanged = defineAuditAction({
  action: 'member_role_changed',
  subject: z.object({ membership_id: z.string(), user_id: z.string() }),
  changes: ['role_id', 'role_name'],
  from: MembershipRoleChanged,
  map: (fact) => ({
    organization_id: fact.organization_id,
    subject: { membership_id: fact.membership_id, user_id: fact.user_id },
    changes: {
      role_id: { before: fact.previous.role_id, after: fact.role_id },
      role_name: { before: fact.previous.role_name, after: fact.role_name },
    },
    occurred_at: fact.updated_at,
  }),
})`,filename:"domains/audit/src/audit.catalogue.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Checked at definition: the name, a subject with at least one key, distinct snake_case changes, at least one defineEvent contract in from, each name once, and an identifier on every object-shaped event — the row is keyed by <action>:<identifier>."}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"An identifier is unique only per event, so an action with more than one event in from keys its rows by <action>:<event name>:<identifier>."}),e.jsx(t,{code:`defineAuditAction({ action: 'member_role_change', … })
// [defineAuditAction] member_role_change: "change" is no past participle —
// an action names what happened: <subject>_<past participle> (member_role_changed, invoice_voided, payment_refunded)`,filename:"refused at boot",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What map returns"}),e.jsx(a,{props:o}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"Return null when the fact is no occurrence of the action — an update that changed none of its fields."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"defineAuditCatalogue"}),e.jsx(t,{code:`export const auditCatalogue = defineAuditCatalogue([
  memberRoleChanged,
  memberSuspended,
])

auditCatalogue.names                       // ['member_role_changed', 'member_suspended']
auditCatalogue.events                      // every event some action is recorded from, sorted
auditCatalogue.actionsOf(MembershipUpdated.name)  // the actions recorded from it; [] when none
auditCatalogue.has('member_role_changed')  // true
auditCatalogue.schema                      // z.enum of the names: the history filter, the OpenAPI union`,filename:"audit.catalogue.ts",language:"ts"}),e.jsx("p",{className:"text-muted-foreground",children:"Each name once, at least one action. Retired actions stay while rows name them: the history reads them by name, and the filter refuses a name the catalogue no longer holds."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Several actions, one fact"}),e.jsx("p",{className:"text-muted-foreground",children:"A member update may be member_role_changed or member_suspended. Each action writes its own row (member_role_changed:<id>, member_suspended:<id>), and each map returns null for the facts that are not its own."}),e.jsx("p",{className:"text-muted-foreground",children:"The rows of one fact are all built before any is written: a fact that breaks one of its actions writes none, and its retry writes them all."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"What the worker refuses"}),e.jsx(t,{code:`audit.fact_invalid — retried, then the DLQ
  a payload that breaks its event's schema
  a payload without identifier
  a map that returns neither a row nor null
  no organization_id (null is stated, never defaulted)
  a blank workspace_id, or one without an organization
  a subject off the action's schema
  a change of an undeclared field, or one that is not { before, after }
  an occurred_at that is no instant`,filename:"AuditFactInvalidError",language:"bash"}),e.jsx("p",{className:"text-muted-foreground text-sm",children:"The reason names paths, never values: it goes to a log line."})]})]})}export{l as component};
