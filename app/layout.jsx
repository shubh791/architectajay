import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL('https://architectajay.com'),
  title: {
    default: 'Architect Ajay | Architectural Design & 3D Visualization',
    template: '%s | Architect Ajay'
  },
  description: 'Ajay Panghal - Professional Architect specializing in 3D visualization, interior design, exterior elevation, and architectural drawings. Transforming concepts into immersive environments.',
  keywords: ['architect', '3D visualization', 'interior design', 'exterior design', 'elevation design', 'architectural drawings', 'Revit', 'AutoCAD', 'SketchUp', 'Lumion', 'Ajay Panghal', 'India architect'],
  authors: [{ name: 'Ajay Panghal', url: 'https://www.linkedin.com/in/ajaypanghal' }],
  creator: 'Ajay Panghal',
  publisher: 'Architect Ajay',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://architectajay.com',
    siteName: 'Architect Ajay',
    title: 'Architect Ajay | Architectural Design & 3D Visualization',
    description: 'Professional Architect specializing in 3D visualization, interior design, exterior elevation, and comprehensive architectural solutions.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Architect Ajay - Architectural Design & 3D Visualization',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Architect Ajay | Architectural Design & 3D Visualization',
    description: 'Professional Architect specializing in 3D visualization, interior design, and architectural solutions.',
    images: ['/images/og-image.jpg'],
    creator: '@architectajay',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.jpg', sizes: '32x32', type: 'image/jpeg' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-icon.jpg', sizes: '180x180', type: 'image/jpeg' },
    ],
  },
  manifest: '/manifest.json',
  alternates: {
    canonical: 'https://architectajay.com',
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#C77B4A' },
    { media: '(prefers-color-scheme: dark)', color: '#0F0F0F' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
