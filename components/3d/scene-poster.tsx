import Image from "next/image"

interface ScenePosterProps {
  src: string
  alt: string
  title: string
}

export function ScenePoster({ src, alt, title }: ScenePosterProps) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-hidden bg-background p-6 text-center">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(max-width: 768px) 100vw, 70vw"
        className="object-contain opacity-75"
      />
      <div className="relative z-10 rounded-lg border border-border bg-background/90 px-4 py-3 shadow-lg backdrop-blur-sm">
        <p className="font-medium text-foreground">{title}</p>
        <p className="mt-1 text-sm text-muted-foreground" role="status" aria-live="polite">
          {title === "Interactive 3D preview unavailable"
            ? "A static model image is shown because WebGL could not start in this browser."
            : "Preparing interactive 3D scene…"}
        </p>
      </div>
    </div>
  )
}
