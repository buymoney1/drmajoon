'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Leaf,
  ShoppingBag,
  Search,
  Menu,
  X,
  UserRound,
  Sparkles,
  ArrowLeft,
} from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useEffect, useState } from 'react'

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

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href)

  // Close the menu with Escape
  useEffect(() => {
    if (!mobileOpen) return

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    document.addEventListener('keydown', handleEsc)

    return () => {
      document.removeEventListener('keydown', handleEsc)
    }
  }, [mobileOpen])

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-4 pt-3 sm:pt-4">
      <div className="max-w-6xl mx-auto bg-ivory/90 backdrop-blur-xl shadow-[0_10px_40px_-24px_rgba(38,63,55,0.35)] rounded-2xl sm:rounded-full border border-border-soft/70">
        {/* Gold hairline */}
        <div className="h-px w-full bg-gradient-to-l from-transparent via-gold/50 to-transparent" />

        {/* Main bar */}
        <div className="px-3 sm:px-5 py-2 sm:py-2.5">
          <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0 group min-w-0"
              onClick={() => setMobileOpen(false)}
              aria-label="نووان — صفحه اصلی"
            >
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 bg-forest rounded-xl flex items-center justify-center shadow-[0_6px_16px_-8px_rgba(38,63,55,0.7)] transition-transform duration-500 group-hover:scale-105 flex-shrink-0">
                <Leaf className="w-4 h-4 sm:w-5 sm:h-5 text-gold-soft" />
                <span className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-burgundy ring-2 ring-ivory" />
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <span className="font-black text-sm sm:text-base text-charcoal tracking-tight whitespace-nowrap">
                  نووان
                </span>
                <span className="hidden xs:block text-[9px] sm:text-[10px] text-gold-dark font-semibold tracking-[0.3em] whitespace-nowrap">
                  NUVAN
                </span>
              </div>
            </Link>

            {/* Desktop nav (md+) */}
            <nav
              className="hidden md:flex items-center gap-1 bg-cream/45 rounded-full px-1.5 py-1 border border-border-soft/50"
              aria-label="ناوبری اصلی"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? 'page' : undefined}
                    className={`px-3.5 lg:px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 whitespace-nowrap ${
                      active
                        ? 'bg-forest text-ivory shadow-[0_4px_12px_-6px_rgba(38,63,55,0.8)]'
                        : 'text-stone-600 hover:text-burgundy hover:bg-ivory'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
              <Link
                href="/shop"
                className="hidden sm:flex items-center justify-center w-10 h-10 text-stone-500 hover:text-forest hover:bg-cream rounded-full transition-colors"
                aria-label="جستجو در فروشگاه"
              >
                <Search className="w-4 h-4" />
              </Link>

              <Link
                href="/account/login"
                className="hidden sm:flex items-center justify-center w-10 h-10 text-stone-500 hover:text-forest hover:bg-cream rounded-full transition-colors"
                aria-label="حساب کاربری"
              >
                <UserRound className="w-4 h-4" />
              </Link>

              <Link
                href="/cart"
                className="relative flex items-center justify-center w-10 h-10 text-stone-600 hover:text-burgundy hover:bg-plum-50 rounded-full transition-colors"
                aria-label={`سبد خرید${totalCount > 0 ? ` — ${totalCount} آیتم` : ''}`}
              >
                <ShoppingBag className="w-[18px] h-[18px]" />
                {totalCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[1.15rem] h-[1.15rem] px-1 bg-burgundy text-ivory text-[9px] rounded-full flex items-center justify-center font-black shadow-sm ring-2 ring-ivory">
                    {totalCount.toLocaleString('fa-IR')}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className="md:hidden flex items-center justify-center w-10 h-10 text-stone-600 hover:text-forest hover:bg-cream rounded-full transition-colors"
                aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="ناوبری موبایل"
            className="md:hidden border-t border-border-soft/60 px-2 pt-2 pb-3 flex flex-col gap-0.5 animate-fadeIn"
          >
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between gap-3 min-h-11 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                    active
                      ? 'bg-plum-50 text-burgundy'
                      : 'text-stone-600 hover:text-forest hover:bg-cream/70'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {active ? (
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-gold-dark/70" />
                    )}
                    {link.label}
                  </span>
                  <ArrowLeft className="w-3.5 h-3.5 opacity-40" />
                </Link>
              )
            })}

            <div className="mt-2 pt-2 border-t border-border-soft/60 grid grid-cols-2 gap-1.5">
              <Link
                href="/account/login"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 min-h-11 px-3 py-2.5 rounded-xl text-xs font-bold text-stone-600 hover:text-forest hover:bg-cream/70 transition-colors"
              >
                <UserRound className="w-4 h-4" />
                حساب کاربری
              </Link>
              <Link
                href="/shop"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 min-h-11 px-3 py-2.5 rounded-xl text-xs font-bold text-stone-600 hover:text-forest hover:bg-cream/70 transition-colors"
              >
                <Search className="w-4 h-4" />
                جستجو
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
