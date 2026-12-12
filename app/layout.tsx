import type { Metadata, Viewport } from 'next'
import { DM_Sans, Tinos } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const tinos = Tinos({ subsets: ['latin'], weight: '400', variable: '--font-tinos' })
const description = 'En sensormatte under 5 mm i rullestol og seng logger forflytninger automatisk, viser tiden siden siste forflytning og minner personalet om forflytning etter planen, gjennom pasientvarslingen de allerede har. Data lagres lokalt.'

export const metadata: Metadata = { metadataBase: new URL('https://verdanmedical.com'), title: 'Verdan Medical | Mindre tid på dokumentasjon av forflytning', description, applicationName: 'Verdan Medical', openGraph: { title: 'Verdan Medical | Mindre tid på dokumentasjon av forflytning', description, siteName: 'Verdan Medical', images: ['/images/wheelchair-hero.png'], locale: 'nb_NO', type: 'website' }, twitter: { card: 'summary_large_image', title: 'Verdan Medical | Mindre tid på dokumentasjon av forflytning', description, images: ['/images/wheelchair-hero.png'] }, icons: { icon: '/icon.svg' } }
export const viewport: Viewport = { themeColor: '#F7F8FA', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="nb" className={`${dmSans.variable} ${tinos.variable}`}><body>{children}</body></html> }
