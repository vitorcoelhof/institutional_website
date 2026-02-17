import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'
import '@/styles/globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Empreendimentos Institucional',
    template: '%s | Empreendimentos Institucional',
  },
  description: 'Empresa de empreendimentos imobiliários com qualidade, inovação e compromisso.',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Empreendimentos Institucional',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
