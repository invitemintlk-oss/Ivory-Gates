import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter, Great_Vibes, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import './enhancements.css'

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif'
})

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: '400',
  variable: '--font-script'
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant'
})

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-sans'
})

export const metadata: Metadata = {
  title: 'SHASHINI & SENURA Wedding | Ivory Gates',
  applicationName: 'Ivory Gates',
  description: 'Join us as we celebrate the blessed Christian union of SHASHINI and SENURA on May 20, 2027.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#D4AF37',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${inter.variable} ${greatVibes.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
