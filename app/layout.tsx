import type { Metadata, Viewport } from 'next'
import { Nunito } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from '@/components/providers'
import './globals.css'

const nunito = Nunito({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Buscarro - Todos os carros, em um só lugar',
    template: '%s | Buscarro',
  },
  description: 'Encontre seu carro ideal entre milhares de anúncios. Buscamos em Webmotors, iCarros, Mobiauto, OLX e muito mais — ao mesmo tempo.',
  keywords: ['carros', 'veículos', 'comprar carro', 'carros usados', 'carros novos', 'webmotors', 'icarros', 'olx autos'],
  authors: [{ name: 'Buscarro' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://buscarro.com.br',
    siteName: 'Buscarro',
    title: 'Buscarro - Todos os carros, em um só lugar',
    description: 'Encontre seu carro ideal entre milhares de anúncios de diferentes plataformas.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buscarro - Todos os carros, em um só lugar',
    description: 'Encontre seu carro ideal entre milhares de anúncios de diferentes plataformas.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#3B9EFF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={nunito.variable} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground min-h-screen">
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  )
}
