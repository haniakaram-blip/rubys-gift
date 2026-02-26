import type { Metadata } from 'next'
import './globals.css'
import { Navigation, Footer } from '@/components/layout'
import CartDrawer from '@/components/cart/CartDrawer'

export const metadata: Metadata = {
  title: {
    default: "Ruby's Gift | Local Art & Gifts in Charlotte, NC",
    template: "%s | Ruby's Gift",
  },
  description: "Ruby's Gift — A Charlotte, NC local artist community gift shop featuring 100+ local artists with handmade goods, jewelry, art, pottery, and unique gifts.",
  keywords: ['local art', 'Charlotte NC', 'handmade gifts', 'jewelry', 'pottery', 'art gallery', 'local artists'],
  authors: [{ name: "Ruby's Gift" }],
  creator: "Ruby's Gift",
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://rubysgift.com',
    siteName: "Ruby's Gift",
    title: "Ruby's Gift | Local Art & Gifts in Charlotte, NC",
    description: "A curated collection from over 100 local artists, each piece telling a story of creativity, craftsmanship, and community.",
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: "Ruby's Gift - Local Art & Gifts",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Ruby's Gift | Local Art & Gifts in Charlotte, NC",
    description: "A curated collection from over 100 local artists in Charlotte, NC.",
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1 pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
        <CartDrawer />
      </body>
    </html>
  )
}