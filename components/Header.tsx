'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Leaf, ShoppingBag, Search, Menu, X, UserRound } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useState, useEffect } from 'react'

export default function Header() {
  const { getTotalCount } = useCart()
  const totalCount = getTotalCount()
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: '/', label: 'خانه' },
    { href: '/shop', label: 'فروشگاه' },
    { href: '/articles', label: 'مقالات' },
  ]

  // بستن منو در تغییر مسیر
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // بستن با Escape + قفل اسکرول
  useEffect(() => {
    if (!mobileOpen) return
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4">
      <div className="max-w-6xl mx-auto bg-ivory/90 backdrop-blur-xl shadow-[0_10px_40px_-24px_rgba(38,63,55,0.35)] rounded-[20px] sm:rounded-full border border-border-soft/70 overflow-hidden">
        {/* ===== Gold hairline ===== */}
        <div className="h-px w-full bg-gradient-to-l from-transparent via-gold/50 to-transparent" />

        {/* ===== Main Bar ===== */}
        <div className="px-3 sm:px-5 py-2 sm:py-2.5">
          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4">
            {/* ===== Logo ===== */}
            <Link
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0 group min-w-0"
              onClick={() => setMobileOpen(false)}
            >
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 bg-forest rounded-xl flex items-center justify-center shadow-[0_6px_16px_-8px_rgba(38,63,55,0.7)] transition-transform duration-500 group-hover:scale-105 flex-shrink-0">
                <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-gold-soft" />
                <span className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-burgundy ring-2 ring-ivory" />
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-black text-sm sm:text-base text-charcoal tracking-tight whitespace-nowrap">
                  نووان
                </span>
                <span className="hidden sm:block text-[9px] sm:text-[10px] text-gold-dark font-semibold tracking-[0.3em] whitespace-nowrap">
                  NUVAN
                </span>
              </div>
            </Link>

            {/* ===== Desktop Nav (md+) ===== */}
            <nav className="hidden md:flex items-center gap-1 bg-cream/45 rounded-full px-1.5 py-1 border border-border-soft/50">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3.5 lg:px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 whitespace-nowrap ${
                      isActive
                        ? 'bg-forest text-ivory shadow-[0_4px_12px_-6px_rgba(38,63,55,0.8)]'
                        : 'text-stone-600 hover:text-burgundy hover:bg-ivory'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            {/* ===== Actions ===== */}
            <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
              <button
                className="hidden sm:flex items-center justify-center w-9 h-9 text-stone-500 hover:text-forest hover:bg-cream rounded-full transition-colors"
                aria-label="جستجو"
              >
                <Search className="w-4 h-4" />
              </button>

              <Link
                href="/account/login"
                className="hidden sm:flex items-center justify-center w-9 h-9 text-stone-500 hover:text-forest hover:bg-cream rounded-full transition-colors"
                aria-label="حساب کاربری"
              >
                <UserRound className="w-4 h-4" />
              </Link>

              <Link
                href="/cart"
                className="relative flex items-center justify-center w-9 h-9 text-stone-600 hover:text-burgundy hover:bg-plum-50 rounded-full transition-colors"
                aria-label="سبد خرید"
              >
                <ShoppingBag className="w-4 h-4" />
                {totalCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[1.1rem] h-[1.1rem] px-1 bg-burgundy text-ivory text-[9px] rounded-full flex items-center justify-center font-black shadow-sm">
                    {totalCount.toLocaleString('fa-IR')}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="md:hidden flex items-center justify-center w-9 h-9 text-stone-600 hover:text-forest hover:bg-cream rounded-full transition-colors"
                aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ===== Mobile Nav Dropdown ===== */}
        {mobileOpen && (
          <nav className="md:hidden border-t border-border-soft/60 px-2 py-2 flex flex-col gap-0.5 animate-fadeIn">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-plum-50 text-burgundy'
                      : 'text-stone-600 hover:text-forest hover:bg-cream/70'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                  )}
                </Link>
              )
            })}

            <div className="mt-1.5 pt-1.5 border-t border-border-soft/60 flex items-center gap-1">
              <Link
                href="/account/login"
                onClick={() => setMobileOpen(false)}
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold text-stone-600 hover:text-forest hover:bg-cream/70 transition-colors"
              >
                <UserRound className="w-3.5 h-3.5" />
                حساب کاربری
              </Link>
              <button
                className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold text-stone-600 hover:text-forest hover:bg-cream/70 transition-colors"
                aria-label="جستجو"
              >
                <Search className="w-3.5 h-3.5" />
                جستجو
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
