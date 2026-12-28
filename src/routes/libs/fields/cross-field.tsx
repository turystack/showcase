import { createFileRoute } from '@tanstack/react-router'

import { CodeBlock } from '@/components/docs/CodeBlock'
import { PropsTable } from '@/components/docs/PropsTable'

export const Route = createFileRoute('/libs/fields/cross-field')({
	component: Page,
})

function Page() {
	return (
		<div className="space-y-10">
			<div>
				<h1 className="font-bold font-display text-3xl tracking-tight">
					Cross-field rules
				</h1>
				<p className="mt-3 text-lg text-muted-foreground">
					Rules that involve two fields, reported on the field the user has to
					fix.
				</p>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Where the error lands
				</h2>
				<p className="text-muted-foreground">
					A bare <code>.refine()</code> reports on the object root, so the
					message floats above the form. Every refinement here writes a path.
				</p>
				<CodeBlock
					code={`import {
  AtLeastOneOfRefine,
  DateOrderRefine,
  MatchFieldRefine,
  MutuallyExclusiveRefine,
  RequiredIfRefine,
  SumEqualsRefine,
} from '@turystack/fields'

const Booking = z
  .object({
    contact: z.enum(['email', 'phone']),
    email: OptionalStringSchema(),
    endsOn: DateOnlySchema(),
    phone: OptionalStringSchema(),
    startsOn: DateOnlySchema(),
  })
  .superRefine(RequiredIfRefine('phone', (value) => value.contact === 'phone'))
  .superRefine(AtLeastOneOfRefine(['email', 'phone']))
  .superRefine(DateOrderRefine('startsOn', 'endsOn'))`}
					filename="booking.schema.ts"
					language="ts"
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Refinements</h2>
				<PropsTable
					props={[
						{
							description:
								'Field required under a condition, reported on that field.',
							name: 'RequiredIfRefine',
							type: '(field, when) => Refinement',
						},
						{
							description:
								'One of a group required; reported on every field in it.',
							name: 'AtLeastOneOfRefine',
							type: '(fields) => Refinement',
						},
						{
							description: 'Allows at most one of a group to be filled in.',
							name: 'MutuallyExclusiveRefine',
							type: '(fields) => Refinement',
						},
						{
							description:
								'Two fields must match; reported on the confirmation.',
							name: 'MatchFieldRefine',
							type: '(field, confirmation, code?) => Refinement',
						},
						{
							description:
								'Start no later than end (string or Date); on the end field.',
							name: 'DateOrderRefine',
							type: '(start, end) => Refinement',
						},
						{
							description: 'Parts must sum to the total, compared as integers.',
							name: 'SumEqualsRefine',
							type: '(items, total, amountOf) => Refinement',
						},
					]}
				/>
			</div>

			<div className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Password confirmation
				</h2>
				<CodeBlock
					code={`const SignUp = z
  .object({
    password: PasswordSchema({ context: [input.email] }),
    passwordConfirmation: z.string(),
  })
  .superRefine(MatchFieldRefine('password', 'passwordConfirmation'))

// { passwordConfirmation: { code: 'password_mismatch', ... } }`}
					filename="sign-up.schema.ts"
					language="ts"
				/>
			</div>
		</div>
	)
}
