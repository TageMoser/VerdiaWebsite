import type { Metadata, Viewport } from 'next'
import { dmSans, tinos } from '@/lib/fonts'
import type { Lang } from '@/lib/i18n'
import '@/app/globals.css'

// Shared <html> shell. The site has one root layout per language (app/(nb) and app/(en))
// so that <html lang> is right on every page while the pages stay static.
export const sharedMetadata: Metadata = {
  metadataBase: new URL('https://verdanmedical.com'),
  applicationName: 'Verdan Medical',
  icons: { icon: '/icon.svg' },
}
export const viewport: Viewport = { themeColor: '#F7F8FA', width: 'device-width', initialScale: 1 }

export function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${dmSans.variable} ${tinos.variable}`}>
      <body>{children}</body>
    </html>
  )
}
