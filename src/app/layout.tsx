import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://saathi-ai.vercel.app'),
  title: 'Saathi AI - Your Mental Wellness Companion',
  description: 'An AI-powered platform for youth mental wellness with empathetic support, games, meditation, and professional help when needed.',
  keywords: 'mental health, AI companion, wellness, meditation, youth support',
  authors: [{ name: 'Saathi Team' }],
  openGraph: {
    title: 'Saathi AI - Your Mental Wellness Companion',
    description: 'Empathetic AI support for mental wellness',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-wellness-calm to-wellness-energy">
          {children}
        </div>
      </body>
    </html>
  )
}