type ThemedCaptureProps = {
	alt: string
	caption?: string
	dark: string
	light: string
}

const IMAGE = 'h-auto w-full rounded-lg border border-border shadow-sm'

/** A capture of an interface, in the theme the site is in. */
export function ThemedCapture({
	alt,
	caption,
	dark,
	light,
}: ThemedCaptureProps) {
	return (
		<figure className="space-y-2">
			<img
				alt={alt}
				className={`${IMAGE} dark:hidden`}
				height={1140}
				src={light}
				width={1800}
			/>
			<img
				alt={alt}
				className={`${IMAGE} hidden dark:block`}
				height={1140}
				src={dark}
				width={1800}
			/>
			{caption && (
				<figcaption className="text-muted-foreground text-sm">
					{caption}
				</figcaption>
			)}
		</figure>
	)
}
