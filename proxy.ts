import { NextResponse, type NextRequest } from 'next/server'
import { defaultLang, languages, type Lang } from '@/lib/i18n'

function preferredLang(header: string | null): Lang {
  if (!header) return defaultLang
  const tags = header
    .split(',')
    .map((part) => part.split(';')[0].trim().slice(0, 2).toLowerCase())
  return (tags.find((tag) => (languages as readonly string[]).includes(tag)) as Lang | undefined) ?? defaultLang
}

export function proxy(request: NextRequest) {
  const lang = preferredLang(request.headers.get('accept-language'))
  return NextResponse.redirect(new URL(`/${lang}`, request.url))
}

export const config = {
  matcher: ['/'],
}
