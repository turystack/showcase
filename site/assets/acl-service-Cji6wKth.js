import{j as e}from"./index-DLPMOQAV.js";import{C as s}from"./CodeBlock-CsJ9h26p.js";import{P as t}from"./PropsTable-BK6iYM6c.js";import"./highlight-3bmFfEEO.js";import"./copy-kggszb7z.js";const r=[{description:"Authenticated profile (organization and workspace roles).",name:"user",required:!0,type:"AccessProfile"},{description:'The required permission in "subject:action" format.',name:"permission",required:!0,type:"string"},{description:"Resource context: optional organization_id, workspace_id.",name:"context",required:!1,type:"AccessAclContext"}];function l(){return e.jsxs("div",{className:"space-y-10",children:[e.jsxs("div",{children:[e.jsx("h1",{className:"font-bold font-display text-3xl tracking-tight",children:"AccessService"}),e.jsx("p",{className:"mt-3 text-lg text-muted-foreground",children:"The CASL permission engine behind the AclGuard; inject it directly for programmatic checks."})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Signature"}),e.jsx(s,{code:`import { AccessService } from '@turystack/nestjs-access'

accessService.canPerformAction(
  user: AccessProfile,
  permission: string,
  context?: AccessAclContext,
): void // throws AccessForbiddenException if not authorized`,filename:"acl.service.d.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Usage"}),e.jsx(s,{code:`import { Injectable, Inject } from '@nestjs/common'
import { InjectRepository, type Repository } from '@turystack/nestjs-database'
import { AccessService } from '@turystack/nestjs-access'
import type { AccessProfile } from '@turystack/nestjs-access'

@Injectable()
export class CancelOrderUseCase {
  constructor(
    @Inject(AccessService) private readonly accessService: AccessService,
    @InjectRepository('order') private readonly orderRepository: Repository<'order'>,
  ) {}

  async execute(input: { order_id: string; profile: AccessProfile }) {
    const order = await this.orderRepository.findByIdOrThrow(input.order_id, notFound)

    // Programmatic check — throws AccessForbiddenException if denied
    this.accessService.canPerformAction(input.profile, 'order:cancel', {
      organization_id: order.organization_id,
    })

    order.cancel()

    return this.orderRepository.updateById(order.order_id, { status: order.status })
  }
}`,filename:"cancel-order.ts",language:"ts"})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"Parameters"}),e.jsx(t,{props:r})]}),e.jsxs("div",{className:"space-y-4",children:[e.jsx("h2",{className:"font-display font-semibold text-xl",children:"How permissions are resolved"}),e.jsxs("ul",{className:"space-y-2 text-muted-foreground",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsx("span",{children:"Builds a CASL Ability from the union of the user's roles, scoped to their organization_id"})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"organization:manage"})," ","grants ",e.jsx("code",{className:"font-mono text-sm",children:"manage"})," on all subjects (admin override)"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"subject:manage"})," expands to all non-manage actions defined in the permissions map"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"workspace:manage"})," grants all inside its own workspace — never another, never organization-level"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:["The resource is the profile's"," ",e.jsx("code",{className:"font-mono text-sm",children:"organization_id"})," merged with the caller's; a mismatch fails"]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"mt-1 text-lib",children:"→"}),e.jsxs("span",{children:[e.jsx("code",{className:"font-mono text-sm",children:"permission_ids"})," are the person's own grants, in no organization; a"," ",e.jsx("code",{className:"font-mono text-sm",children:"manage"})," or"," ",e.jsx("code",{className:"font-mono text-sm",children:"all"})," is dropped"]})]})]})]})]})}export{l as component};
