'use client'

import { usePathname } from 'next/navigation'
import Header from '@/components/Header'

export default function ConditionalHeader() {
  const pathname = usePathname()

  // پنل ادمین و پنل همکاران هدر عمومی ندارند
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/partner')) {
    return null
  }

  return <Header />
}