import type { Metadata, Viewport } from 'next'
import { Archivo, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const archivo = Archivo({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-archivo',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#04120b',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://oneforall.social'),
  title: 'One For All SMP | Season Live — Doom Is Watching',
  description:
    'The new One For All SMP season is live on Java + Bedrock. Public survival, whole-server events — and Doctor Doom is already watching.',
  keywords: ['Minecraft SMP', 'Public SMP', 'Survival Server', 'Doctor Doom', 'Lifesteal'],
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
  openGraph: {
    title: 'One For All SMP | Season Live — Doom Is Watching',
    description:
      'Public survival on Java + Bedrock. Doctor Doom is watching — no date, no warning.',
    url: 'https://oneforall.social',
    siteName: 'One For All SMP',
    images: [
      {
        url: '/images/hero-bg.jpg',
        width: 1200,
        height: 630,
        alt: 'One For All SMP',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'One For All SMP | Season Live — Doom Is Watching',
    description: 'Season live on Java + Bedrock. Doctor Doom is watching.',
    images: ['/images/hero-bg.jpg'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${archivo.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
