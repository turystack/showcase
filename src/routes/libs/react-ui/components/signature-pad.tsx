import { createFileRoute } from '@tanstack/react-router'
import type { SignaturePadSignature } from '@turystack/react-ui'
import { Button, Checkbox, Form, SignaturePad } from '@turystack/react-ui'
import { type FormEvent, useState } from 'react'

import {
	CodeBlock,
	ComponentPreview,
	PropsTable,
	SlotsSection,
} from '@/components/docs'

/**
 * Props read from
 * `react-ui/src/components/signature-pad/signature-pad.types.ts`, the
 * `defaultVariants` in `signature-pad.styles.ts` (`size: 'md'`) and the
 * destructuring defaults in `signature-pad.tsx` (`clearable = true`,
 * `disabled = false`).
 */
const signaturePadProps = [
	{
		description: 'Accessible name: what signing commits to.',
		name: 'label',
		required: true,
		type: 'string',
	},
	{
		description: 'PNG and SVG of the signature, or null when empty.',
		name: 'onChange',
		required: true,
		type: '(signature: { png: Blob; svg: string } | null) => void',
	},
	{
		default: 'true',
		description: 'Shows the clear button.',
		name: 'clearable',
		type: 'boolean',
	},
	{
		default: '"md"',
		description: 'Pad height: 112, 160 or 224px.',
		name: 'size',
		type: '"sm" | "md" | "lg"',
	},
	{
		default: 'false',
		description: 'Blocks drawing, typing and the buttons.',
		name: 'disabled',
		type: 'boolean',
	},
	{
		description: 'Blocks it, stays focusable, tooltip says why.',
		name: 'disabledReason',
		type: 'string',
	},
]

const usageCode = `import { Form, SignaturePad, type SignaturePadSignature } from '@turystack/react-ui'
import { useState } from 'react'

function Receipt() {
  const [signature, setSignature] = useState<SignaturePadSignature | null>(null)

  // png is a Blob ready to upload; svg is a standalone document.
  return (
    <SignaturePad
      label="Assinatura de quem recebeu a entrega"
      onChange={setSignature}
    />
  )
}

// Inside a Form.Field: described by its description, invalid with its error
<Form.Field error={signatureError} label="Assinatura">
  <SignaturePad label="Aceite dos termos de locação" onChange={setSignature} />
</Form.Field>

// Blocked, with the reason on hover and focus
<SignaturePad
  disabledReason="Só o titular da reserva pode assinar"
  label="Assinatura do titular"
  onChange={setSignature}
/>`

function kilobytes(size: number) {
	return `${(size / 1024).toFixed(1)} KB`
}

function SignatureReadout({
	signature,
}: {
	signature: SignaturePadSignature | null
}) {
	return (
		<span className="text-muted-foreground text-sm">
			{signature === null
				? 'onChange: null'
				: `png ${kilobytes(signature.png.size)} · svg ${kilobytes(signature.svg.length)}`}
		</span>
	)
}

function TermsExample() {
	const [accepted, setAccepted] = useState(false)
	const [signature, setSignature] = useState<SignaturePadSignature | null>(null)
	const [submitted, setSubmitted] = useState(false)
	const [confirmed, setConfirmed] = useState(false)

	const termsError =
		submitted && !accepted ? 'Aceite os termos para continuar.' : undefined
	const signatureError =
		submitted && signature === null ? 'A assinatura é obrigatória.' : undefined

	function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault()
		setSubmitted(true)
		setConfirmed(accepted && signature !== null)
	}

	return (
		<Form onSubmit={handleSubmit}>
			<Checkbox
				checked={accepted}
				errorMessage={termsError}
				label="Li e aceito os termos de locação"
				onChange={setAccepted}
			/>
			<Form.Field
				description="Assine com o mouse, o dedo ou digite seu nome."
				error={signatureError}
				label="Assinatura do locatário"
			>
				<SignaturePad
					label="Aceite dos termos de locação"
					onChange={(next) => {
						setSignature(next)
						setConfirmed(false)
					}}
				/>
			</Form.Field>
			<div className="flex items-center gap-3">
				<Button type="submit">Assinar contrato</Button>
				{confirmed && (
					<span className="text-muted-foreground text-sm">
						Contrato assinado.
					</span>
				)}
			</div>
		</Form>
	)
}

function Page() {
	const [signature, setSignature] = useState<SignaturePadSignature | null>(null)
	const [previewUrl, setPreviewUrl] = useState<string | null>(null)

	return (
		<div className="space-y-10">
			<header>
				<p className="font-medium text-lib text-xs uppercase tracking-wider">
					Form
				</p>
				<h1 className="mt-2 font-bold font-display text-3xl tracking-tight">
					SignaturePad
				</h1>
				<p className="mt-3 max-w-prose text-lg text-muted-foreground">
					A signature drawn with mouse, finger or pen, or typed as a name.
				</p>
			</header>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Props</h2>
				<PropsTable props={signaturePadProps} />
			</section>

			<SlotsSection slug="signature-pad" />

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Plain field</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					Fires when a stroke ends. The export is always dark ink on
					transparent, in light and dark.
				</p>
				<ComponentPreview title="Draw, undo, clear or type the name">
					<div className="flex w-full max-w-md flex-col gap-3">
						<SignaturePad
							label="Assinatura de quem recebeu a entrega"
							onChange={(next) => {
								setSignature(next)
								setPreviewUrl((previous) => {
									if (previous !== null) {
										URL.revokeObjectURL(previous)
									}
									return next === null ? null : URL.createObjectURL(next.png)
								})
							}}
						/>
						<SignatureReadout signature={signature} />
						{previewUrl !== null && (
							<img
								alt="PNG exportado da assinatura"
								className="h-20 w-fit rounded-md border border-dashed bg-white"
								src={previewUrl}
							/>
						)}
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Size</h2>
				<ComponentPreview title="sm, md (the default) and lg">
					<div className="flex w-full max-w-md flex-col gap-6">
						<SignaturePad
							label="Assinatura, pad pequeno"
							onChange={() => {}}
							size="sm"
						/>
						<SignaturePad
							label="Assinatura, pad médio"
							onChange={() => {}}
						/>
						<SignaturePad
							label="Assinatura, pad grande"
							onChange={() => {}}
							size="lg"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Blocked</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					With a reason the pad stays one tab stop and says why on hover and
					focus.
				</p>
				<ComponentPreview title="disabled, and disabledReason">
					<div className="flex w-full max-w-md flex-col gap-6">
						<SignaturePad
							disabled
							label="Assinatura desativada"
							onChange={() => {}}
							size="sm"
						/>
						<SignaturePad
							disabledReason="Só o titular da reserva pode assinar"
							label="Assinatura do titular"
							onChange={() => {}}
							size="sm"
						/>
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">In a Form</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					The field's description and error describe the pad and mark it
					invalid. Submit empty to see both errors.
				</p>
				<ComponentPreview title="Terms acceptance">
					<div className="w-full max-w-md">
						<TermsExample />
					</div>
				</ComponentPreview>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">
					Keyboard and names
				</h2>
				<p className="max-w-prose text-muted-foreground text-sm">
					A signature cannot be drawn by keyboard: "Type your name" opens a
					field, and a status says Signed or Empty.
				</p>
			</section>

			<section className="space-y-4">
				<h2 className="font-display font-semibold text-xl">Usage</h2>
				<CodeBlock
					code={usageCode}
					filename="example.tsx"
					language="tsx"
				/>
			</section>
		</div>
	)
}

export const Route = createFileRoute('/libs/react-ui/components/signature-pad')(
	{
		component: Page,
	},
)
