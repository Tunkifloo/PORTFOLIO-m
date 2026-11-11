import Link from "next/link"

/** Sin acceso al idioma aquí: texto en ambos idiomas, corto. */
export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col justify-center gap-6 py-20 font-mono">
      <p className="text-sm">
        <span className="prompt-user">guest@acisneros</span>
        <span className="text-comment">:</span>
        <span className="prompt-path">~</span>
        <span className="text-comment">$ </span>
        cd ???
      </p>
      <h1 className="text-3xl md:text-5xl">
        zsh: <span className="text-primary">command not found</span>
      </h1>
      <p className="text-muted-foreground">Esa ruta no existe · That route doesn&apos;t exist.</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/es" className="cmd cmd-primary">
          cd ~/ (es)
        </Link>
        <Link href="/en" className="cmd">
          cd ~/ (en)
        </Link>
      </div>
    </div>
  )
}
