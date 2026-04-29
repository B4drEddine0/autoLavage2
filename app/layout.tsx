import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import { LanguageProvider } from '@/lib/language-context'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter"
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair"
})

export const metadata: Metadata = {
  title: 'AUTOLAVAGE MOBILE | Service Premium de Lavage Auto à Domicile - Nador',
  description: 'Service professionnel de lavage automobile mobile à Nador et la région Orientale. Équipe expérimentée, produits premium, satisfaction garantie. Réservez en ligne - Voiture, Moto, Bus, Taxi.',
  keywords: ['lavage auto', 'car wash', 'nador', 'mobile', 'domicile', 'premium', 'professionnel', 'غسيل سيارات', 'الناظور'],
  openGraph: {
    title: 'AUTOLAVAGE MOBILE | Service Premium de Lavage Auto',
    description: 'Service professionnel de lavage automobile mobile à Nador et la région Orientale. Satisfaction garantie.',
    type: 'website',
    images: ['/images/hero-bg.jpg'],
  },
  icons: {
    icon: '/logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
