import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Toaster } from 'sonner'
import { Providers } from './providers'
import ConditionalHeader from '@/components/ConditionalHeader'
import ConditionalFooter from '@/components/ConditionalFooter'
import './globals.css'

const vazir = localFont({
  src: './fonts/Vazir-Variable.woff2',
  weight: '100 900',
  variable: '--font-vazir',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

export const metadata: Metadata = {
  title: 'نووان | زیبایی، سلامت، زندگی',
  description: 'فروشگاه آنلاین محصولات آرایشی و بهداشتی',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fa" dir="rtl" className={vazir.variable}>
      <body className="font-sans antialiased">
        <Providers>
          <ConditionalHeader />
          <main className="min-h-[calc(100vh-10rem)]">{children}</main>
          <ConditionalFooter />
        </Providers>
        <Toaster position="top-center" richColors />
      </body>
    </html>
  )
}