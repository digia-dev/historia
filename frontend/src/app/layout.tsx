import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-editorial',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Historia Perfumery — Parfum Custom AI dari Cerita Anda',
    template: '%s | Historia Perfumery',
  },
  description:
    'Ubah kenangan Anda menjadi wewangian. Ceritakan kisah Anda pada Rasa, AI perfumer kami.',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: 'Historia Perfumery',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="min-h-screen bg-bg-primary font-sans text-text-primary antialiased">
        {children}
      </body>
    </html>
  )
}
