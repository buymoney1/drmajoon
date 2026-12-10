'use client'

import { usePathname } from 'next/navigation'
import Footer from '@/components/Footer'

export default function ConditionalFooter() {
  const pathname = usePathname()

  // پنل ادمین و پنل همکاران فوتر عمومی ندارند
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/partner')) {
    return null
  }

  return <Footer />
}