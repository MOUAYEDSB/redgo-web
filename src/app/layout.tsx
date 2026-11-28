import type { Metadata } from 'next'
import { Geist } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/lib/theme-context'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

const geist = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'REDGO Sahel — Livraison & Mobilité à M\'Saken et Messaadine',
    template: '%s | REDGO Sahel',
  },
  description:
    'REDGO simplifie votre quotidien : commandez vos repas, faites vos courses ou réservez votre transport à M\'Saken et Messaadine en quelques clics.',
  keywords: [
    'REDGO', 'REDGO Sahel', 'livraison Msaken', 'livraison Messaadine',
    'scooter taxi Tunisie', 'livraison repas Tunisie', 'courses livraison',
    'mobilité Sahel Tunisie',
  ],
  authors: [{ name: 'REDGO Sahel' }],
  creator: 'REDGO Sahel',
  publisher: 'REDGO Sahel',
  metadataBase: new URL('https://redgo.tn'),
  openGraph: {
    type: 'website',
    locale: 'fr_TN',
    url: 'https://redgo.tn',
    siteName: 'REDGO Sahel',
    title: 'REDGO Sahel — Livraison & Mobilité à M\'Saken et Messaadine',
    description:
      'Vos trajets, repas et courses à M\'Saken & Messaadine, en quelques minutes.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'REDGO Sahel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'REDGO Sahel',
    description: 'Livraison & Mobilité à M\'Saken et Messaadine',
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" suppressHydrationWarning className={geist.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var t = localStorage.getItem('redgo-theme');
                var d = window.matchMedia('(prefers-color-scheme: dark)').matches;
                var theme = t || (d ? 'dark' : 'light');
                document.documentElement.classList.add(theme);
              } catch(e) {
                document.documentElement.classList.add('dark');
              }
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
