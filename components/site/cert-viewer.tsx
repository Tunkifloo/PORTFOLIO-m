"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { ExternalLink, FileText, ShieldCheck, X } from "lucide-react"
import { cn } from "@/lib/utils"

type Labels = { view: string; external: string; verify?: string; close: string; mobileHint: string }

/**
 * Visor de PDF para certificados y para el artículo (con `note` como aviso fijo): el PDF se ve dentro de la página y "abrir externo" lleva a la URL
 * pública del archivo (/certs/…pdf), la misma que se enlaza desde el CV. No cambies esas rutas.
 */
export function CertViewer({
  title,
  issuer,
  date,
  pdfPath,
  verifyUrl,
  labels,
  className,
  triggerClassName,
  note,
  toolbar,
}: {
  title: string
  issuer: string
  date: string
  pdfPath: string
  verifyUrl?: string
  labels: Labels
  className?: string
  /** Reemplaza el estilo de enlace discreto del botón que abre el visor. */
  triggerClassName?: string
  /** Aviso siempre visible bajo el título. */
  note?: string
  /** Muestra la barra del lector del navegador (zoom, búsqueda, páginas). */
  toolbar?: boolean
}) {
  const src = encodeURI(pdfPath)
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className={triggerClassName ?? cn("inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground", className)}
        >
          <FileText className="h-3.5 w-3.5" aria-hidden /> {labels.view}
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/90 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          className="fixed inset-2 z-50 mx-auto flex max-w-5xl flex-col overflow-hidden rounded-md border bg-pane data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-2 sm:inset-6 md:inset-x-8 md:inset-y-10"
          aria-describedby={undefined}
        >
          <div className="flex items-start gap-4 border-b px-4 py-3 md:px-5">
            <div className="min-w-0 flex-1">
              <Dialog.Title className="truncate font-sans text-base font-semibold tracking-tight md:text-lg">{title}</Dialog.Title>
              <p className="truncate font-mono text-xs text-muted-foreground">
                {issuer} · {date}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2 font-mono text-xs">
              {verifyUrl && (
                <a href={verifyUrl} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-1.5 rounded border px-2.5 py-1.5 text-primary hover:border-primary/60 sm:inline-flex">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden /> {labels.verify}
                </a>
              )}
              <a href={src} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded border border-primary bg-primary px-2.5 py-1.5 text-primary-foreground hover:bg-primary/90">
                <ExternalLink className="h-3.5 w-3.5" aria-hidden /> {labels.external}
              </a>
              <Dialog.Close className="rounded border p-1.5 text-muted-foreground hover:text-foreground" aria-label={labels.close}>
                <X className="h-4 w-4" aria-hidden />
              </Dialog.Close>
            </div>
          </div>
          {note && <p className="border-b px-4 py-2 text-sm leading-snug text-primary md:px-5">{note}</p>}
          <div className="relative flex-1 bg-background">
            <iframe src={`${src}#toolbar=${toolbar ? 1 : 0}&navpanes=0&view=FitH`} title={title} className="h-full w-full border-0" />
            <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center md:hidden">
              <a href={src} target="_blank" rel="noopener noreferrer" className="cmd cmd-primary pointer-events-auto text-xs">
                <ExternalLink className="h-3.5 w-3.5" aria-hidden /> {labels.mobileHint}
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
