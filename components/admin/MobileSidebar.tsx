'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  FileText,
  LogOut,
  FolderTree,
  Leaf,
  Menu,
  X,
  ChevronLeft,
  Users,
  Share2,
  ImageIcon,
} from 'lucide-react'
import { logoutAdmin } from '@/app/actions/auth'

const menuItems = [
  { href: '/admin', label: 'داشبورد', icon: LayoutDashboard },
  { href: '/admin/products', label: 'محصولات', icon: Package },
  { href: '/admin/categories', label: 'دسته‌بندی‌ها', icon: FolderTree },
  { href: '/admin/media', label: 'کتابخانه رسانه', icon: ImageIcon },
  { href: '/admin/orders', label: 'سفارشات', icon: ShoppingCart },
  { href: '/admin/customers', label: 'مشتریان (CRM)', icon: Users },
  { href: '/admin/affiliates', label: 'همکاران (افرلیت)', icon: Share2 },
  { href: '/admin/articles', label: 'مقالات', icon: FileText },
]

export default function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // قفل اسکرول + بستن با Escape
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      const handleEsc = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setIsOpen(false)
      }
      document.addEventListener('keydown', handleEsc)
      return () => {
        document.body.style.overflow = ''
        document.removeEventListener('keydown', handleEsc)
      }
    }
  }, [isOpen])

  return (
    <>
      {/* ==================== Top Bar (Mobile) ==================== */}
      <header className="lg:hidden fixed top-0 inset-x-0 z-40 px-3 pt-3 pb-2">
  <div className="bg-ivory-soft/90 backdrop-blur-xl rounded-full shadow-lg shadow-black/[0.04] px-3 py-2 flex items-center justify-between border border-border-soft/70">
    {/* Logo */}
    <Link
      href="/"
      className="flex items-center gap-2.5"
      onClick={() => setIsOpen(false)}
    >
      <div className="w-9 h-9 bg-forest rounded-xl flex items-center justify-center shadow-sm">
        <Leaf className="w-4 h-4 text-ivory" />
      </div>
      <div className="flex flex-col leading-tight">
        <span className="font-black text-[11px] text-charcoal">
          نووان
        </span>
        <span className="text-[9px] text-stone-400 font-medium">
          پنل مدیریت
        </span>
      </div>
    </Link>

    {/* Menu Toggle */}
    <button
      onClick={() => setIsOpen(true)}
      className="w-10 h-10 rounded-full bg-emerald-50 hover:bg-emerald-100 flex items-center justify-center text-forest transition-colors active:scale-95"
      aria-label="باز کردن منوی مدیریت"
      aria-expanded={isOpen}
      aria-controls="admin-mobile-drawer"
    >
      <Menu className="w-5 h-5" />
    </button>
  </div>
</header>
      {/* ==================== Overlay ==================== */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-stone-900/40 backdrop-blur-sm animate-fade"
          onClick={() => setIsOpen(false)}
          aria-hidden
        />
      )}

      {/* ==================== Drawer ==================== */}
      <aside
        id="admin-mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="منوی مدیریت"
        className={`lg:hidden fixed top-0 bottom-0 right-0 z-50 w-72 max-w-[85vw] p-3 transition-transform duration-300 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="h-full flex flex-col bg-ivory-soft/95 backdrop-blur-xl rounded-[24px] shadow-2xl shadow-black/10 overflow-hidden">
          {/* Header */}
          <div className="px-4 py-3 flex items-center justify-between flex-shrink-0">
            <Link
              href="/"
              className="flex items-center gap-3 flex-1"
              onClick={() => setIsOpen(false)}
            >
              <div className="w-10 h-10 bg-forest rounded-2xl flex items-center justify-center shadow-sm flex-shrink-0">
                <Leaf className="w-5 h-5 text-ivory" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-black text-sm text-charcoal leading-tight">
                  نووان
                </p>
                <p className="text-[10px] text-stone-400 font-medium mt-0.5">
                  پنل مدیریت
                </p>
              </div>
            </Link>

            <button
              onClick={() => setIsOpen(false)}
              className="w-10 h-10 rounded-full bg-cream/50 hover:bg-cream/70 flex items-center justify-center text-stone-500 transition-colors active:scale-95 flex-shrink-0"
              aria-label="بستن منو"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Nav */}
          <nav className="flex-1 min-h-0 px-3 pb-3 overflow-y-auto overscroll-contain slim-scrollbar">
            <p className="text-[10px] font-bold text-stone-400 px-3 mb-2 mt-2 tracking-wide">
              منوی اصلی
            </p>

            <div className="space-y-0.5">
              {menuItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== '/admin' && pathname.startsWith(item.href))
                const Icon = item.icon

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`group relative flex items-center gap-2.5 px-3 py-2 rounded-2xl transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-l from-emerald-50 to-emerald-50/30 shadow-[0_4px_16px_-6px_rgba(38,63,55,0.18)]'
                        : 'hover:bg-cream/60'
                    }`}
                  >
                    <span
                      className={`absolute right-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-l-full bg-forest transition-all duration-300 ${
                        isActive
                          ? 'opacity-100 scale-y-100'
                          : 'opacity-0 scale-y-0'
                      }`}
                    />

                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'bg-forest shadow-[0_4px_10px_-2px_rgba(38,63,55,0.45)]'
                          : 'bg-cream/50 group-hover:bg-ivory-soft group-hover:shadow-sm'
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 transition-colors ${
                          isActive
                            ? 'text-ivory'
                            : 'text-stone-500 group-hover:text-forest'
                        }`}
                      />
                    </div>

                    <span
                      className={`font-bold text-xs transition-colors ${
                        isActive
                          ? 'text-forest'
                          : 'text-stone-600 group-hover:text-forest'
                      }`}
                    >
                      {item.label}
                    </span>

                    {isActive && (
                      <ChevronLeft className="w-3.5 h-3.5 text-forest mr-auto" />
                    )}
                  </Link>
                )
              })}
            </div>
          </nav>

          {/* Logout */}
          <div className="p-3 pt-2 flex-shrink-0">
            <form action={logoutAdmin}>
              <button
                type="submit"
                className="group w-full flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-plum-50/60 hover:bg-plum-50 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 bg-ivory-soft shadow-sm">
                  <LogOut className="w-4 h-4 text-burgundy" />
                </div>
                <span className="font-bold text-xs text-burgundy">
                  خروج از حساب
                </span>
              </button>
            </form>
          </div>
        </div>
      </aside>
    </>
  )
}