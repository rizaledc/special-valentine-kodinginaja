import type { Metadata } from 'next'
import { Playfair_Display, Inter, Dancing_Script } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' })
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const dancing = Dancing_Script({ subsets: ['latin'], variable: '--font-handwriting' })

export const metadata: Metadata = {
  title: 'My Valentine | A Special Journey',
  description: 'A romantic interactive experience, just for you.',
  openGraph: {
    title: 'My Valentine | A Special Journey',
    description: 'A romantic interactive experience, just for you.',
    type: 'website',
  },
}

import SmoothScroll from '@/components/SmoothScroll';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${dancing.variable}`}>
      <body>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
