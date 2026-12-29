import { NextResponse, type NextRequest } from "next/server"
import { defaultLocale, isLocale } from "@/lib/i18n/config"

const LOCALE_COOKIE = "NEXT_LOCALE"

function preferredLocale(req: NextRequest) {
  const fromCookie = req.cookies.get(LOCALE_COOKIE)?.value
  if (isLocale(fromCookie)) return fromCookie
  const header = req.headers.get("accept-language") ?? ""
  for (const part of header.split(",")) {
    const code = part.split(";")[0].trim().slice(0, 2).toLowerCase()
    if (isLocale(code)) return code
  }
  return defaultLocale
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const first = pathname.split("/")[1]
  if (isLocale(first)) return NextResponse.next()

  // Rutas viejas sin idioma (/about, /projects/x) y la raíz redirigen al idioma preferido.
  const url = req.nextUrl.clone()
  url.pathname = `/${preferredLocale(req)}${pathname === "/" ? "" : pathname}`
  return NextResponse.redirect(url)
}

export const config = {
  // Todo menos archivos estáticos, internals de Next y la API de imágenes OG.
  matcher: ["/((?!_next/|api/|certs/|project/|profile/|education/|cv/|papers/|.*\\..*).*)"],
}
