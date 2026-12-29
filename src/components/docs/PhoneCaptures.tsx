type PhoneCapture = {
	alt: string
	caption: string
	source: string
}

type PhoneCapturesProps = {
	captures: PhoneCapture[]
}

/** Captures of a phone, side by side. */
export function PhoneCaptures({ captures }: PhoneCapturesProps) {
	return (
		<div className="grid max-w-3xl grid-cols-2 gap-6">
			{captures.map((capture) => (
				<figure
					className="space-y-2"
					key={capture.caption}
				>
					<img
						alt={capture.alt}
						className="h-auto w-full rounded-lg border border-border shadow-sm"
						src={capture.source}
					/>
					<figcaption className="text-muted-foreground text-sm">
						{capture.caption}
					</figcaption>
				</figure>
			))}
		</div>
	)
}
