"use client"

import * as Dialog from "@radix-ui/react-dialog"
import Image from "next/image"
import { ExternalLink, Play, X } from "lucide-react"

type Labels = { play: string; external: string; close: string }

/**
 * Video de YouTube en una ventana emergente. La página solo carga la portada: el reproductor
 * se pide al abrir y se desmonta al cerrar (Esc, clic fuera o X), así el audio se corta siempre.
 * Sin animación de salida a propósito: retrasaría el desmontaje y el audio seguiría sonando.
 */
export function VideoEmbed({ youtubeId, title, duration, poster, labels }: { youtubeId: string; title: string; duration: string; poster: string; labels: Labels }) {
  return (
    <Dialog.Root>
      <figure className="pane overflow-hidden">
        <Dialog.Trigger className="group relative block aspect-video w-full bg-background" aria-label={`${labels.play}: ${title} (${duration})`}>
          <Image src={poster} alt="" fill sizes="(min-width: 640px) 50vw, 100vw" className="object-cover" />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded border bg-background px-3 py-2 font-mono text-xs text-foreground transition-colors group-hover:border-primary group-hover:text-primary">
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden /> {labels.play} <span className="text-muted-foreground tabular">{duration}</span>
          </span>
        </Dialog.Trigger>
        <figcaption className="border-t px-4 py-3 text-sm text-muted-foreground">{title}</figcaption>
      </figure>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/90 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        {/* El ancho también se limita por el alto: en horizontal el video entra completo.
            Se centra con márgenes, sin transform ni animación: el iframe de YouTube es otro
            proceso y así el navegador no tiene que reescalarlo. */}
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 m-auto h-fit w-[min(calc(100vw-1rem),72rem,calc((100dvh-6rem)*16/9))] min-w-[min(calc(100vw-1rem),20rem)] overflow-hidden rounded-md border bg-pane"
        >
          <div className="flex items-center gap-3 border-b px-4 py-2.5">
            <Dialog.Title className="min-w-0 flex-1 truncate font-sans text-sm font-semibold tracking-tight md:text-base">{title}</Dialog.Title>
            <a
              href={`https://youtu.be/${youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels.external}
              className="inline-flex h-10 min-w-10 shrink-0 items-center justify-center gap-1.5 rounded border px-2.5 font-mono text-xs text-muted-foreground hover:border-primary/60 hover:text-primary"
            >
              <ExternalLink className="h-4 w-4" aria-hidden /> <span className="hidden sm:inline">{labels.external}</span>
            </a>
            <Dialog.Close className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded border text-muted-foreground hover:text-foreground" aria-label={labels.close}>
              <X className="h-4 w-4" aria-hidden />
            </Dialog.Close>
          </div>
          <div className="relative aspect-video bg-background">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&playsinline=1`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 block h-full w-full border-0"
            />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
