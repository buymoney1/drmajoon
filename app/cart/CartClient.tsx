'use client'

import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShoppingCart,
  ShieldCheck,
  ArrowRight,
  Package,
  AlertCircle,
  BookOpen,
} from 'lucide-react'
import { toast } from 'sonner'

// ==================== Types ====================
type LiveProduct = {
  id: string
  name: string
  price: number
  image: string
  category: string
}

// ==================== Decorative SVG ====================
function DecorativeCircle({
  className = '',
  size = 24,
}: {
  className?: string
  size?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="4 3"
        className="opacity-40"
      />
      <circle
        cx="20"
        cy="20"
        r="10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        className="opacity-60"
      />
    </svg>
  )
}

// ==================== Cart Item ====================
function CartItem({
  item,
  onRemove,
  onUpdateQuantity,
  priceChanged,
}: {
  item: any
  onRemove: () => void
  onUpdateQuantity: (qty: number) => void
  priceChanged?: boolean
}) {
  return (
    <div className="group bg-ivory-soft/85 backdrop-blur-sm rounded-[24px] p-3.5 sm:p-4 border border-border-soft/70 shadow-[0_6px_24px_-18px_rgba(41,39,39,0.2)] hover:shadow-[0_14px_36px_-22px_rgba(38,63,55,0.3)] hover:border-gold/40 transition-all duration-300">
      <div className="flex gap-3 sm:gap-4">
        {/* Image */}
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden flex-shrink-0 bg-cream/70">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="96px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              unoptimized
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center text-stone-300">
              <Package className="w-6 h-6" />
            </div>
          )}
          <span className="absolute top-1.5 right-1.5 sm:hidden text-[9px] font-black px-1.5 py-0.5 rounded-full bg-burgundy text-ivory">
            محصول
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top Row */}
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-1.5 flex-wrap min-w-0">
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-plum-50 text-burgundy">
                <Package className="w-2.5 h-2.5" />
                محصول
              </span>
            </div>

            <button
              onClick={onRemove}
              className="w-8 h-8 flex items-center justify-center text-stone-400 hover:text-burgundy hover:bg-plum-50 rounded-full transition-colors flex-shrink-0 -mt-1.5 -mr-1.5"
              title="حذف از سبد"
              aria-label={`حذف ${item.name} از سبد`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          {/* Title */}
          <h3 className="font-bold text-charcoal text-xs sm:text-sm line-clamp-2 leading-relaxed mb-1">
            {item.name}
          </h3>

          {/* Selected options */}
          {Array.isArray(item.selectedOptions) &&
            item.selectedOptions.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-2">
                {item.selectedOptions.map(
                  (opt: { title: string; value: string }, idx: number) => (
                    <span
                      key={`${opt.title}-${opt.value}-${idx}`}
                      className="inline-flex items-center text-[9px] sm:text-[10px] font-bold text-stone-600 bg-cream/70 px-2 py-0.5 rounded-full"
                    >
                      {opt.title}: {opt.value}
                    </span>
                  )
                )}
              </div>
            )}

          {/* Price change alert */}
          {priceChanged && (
            <div className="flex items-start gap-1.5 bg-gold/10 border border-gold/20 rounded-xl p-2 mb-2">
              <AlertCircle className="w-3 h-3 text-gold-dark flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-stone-600 font-medium leading-relaxed">
                قیمت این محصول به‌روز شده است
              </p>
            </div>
          )}

          {/* Bottom Row */}
          <div className="flex flex-wrap items-end justify-between gap-x-2 gap-y-2 mt-auto pt-2.5 border-t border-border-soft/60">
            {/* Quantity */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onUpdateQuantity(item.quantity - 1)}
                disabled={item.quantity <= 1}
                aria-label="کاهش تعداد"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-cream/70 hover:bg-cream flex items-center justify-center text-stone-600 border border-border-soft/50 transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-7 text-center font-black text-xs text-charcoal">
                {item.quantity.toLocaleString('fa-IR')}
              </span>
              <button
                onClick={() => onUpdateQuantity(item.quantity + 1)}
                aria-label="افزایش تعداد"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-emerald-50 hover:bg-forest hover:text-ivory flex items-center justify-center text-forest border border-border-soft/50 transition-all active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Price */}
            <div className="text-left mr-auto">
              <p className="text-[10px] text-stone-400 font-medium mb-0.5">
                {item.price.toLocaleString('fa-IR')} ×{' '}
                {item.quantity.toLocaleString('fa-IR')}
              </p>
              <div className="flex items-baseline gap-1 justify-end">
                <p className="font-black text-sm sm:text-base text-forest">
                  {(item.price * item.quantity).toLocaleString('fa-IR')}
                </p>
                <span className="text-[10px] text-stone-400 font-medium">
                  تومان
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ==================== Main ====================
export default function CartClient({
  products = [],
}: {
  products?: LiveProduct[]
}) {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    clearCart,
    updateItemPrice,
  } = useCart()
  const router = useRouter()
  const [priceChanges, setPriceChanges] = useState<Record<string, boolean>>({})

  // ==================== Sync Prices with Live Data ====================
  useEffect(() => {
    if (!cart || cart.length === 0) return
    if (!Array.isArray(products)) return

    const changes: Record<string, boolean> = {}
    let hasChanges = false

    cart.forEach((item) => {
      if (!item) return

      let livePrice: number | null = null

      if (item.productId) {
        const live = products.find((p) => p.id === item.productId)
        if (live && live.price !== item.price) {
          livePrice = live.price
        }
      }

      if (livePrice !== null) {
        updateItemPrice(item.id, livePrice)
        changes[item.id] = true
        hasChanges = true
      }
    })

    if (hasChanges) {
      setPriceChanges(changes)
      toast.info('قیمت برخی محصولات به‌روز شد', {
        description: 'قیمت‌های جدید بر اساس قیمت‌های فعلی فروشگاه محاسبه شدند',
        duration: 5000,
      })

      setTimeout(() => setPriceChanges({}), 5000)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart.length, products.length])

  // ==================== Check for Unavailable Items ====================
  useEffect(() => {
    if (!cart || cart.length === 0) return
    if (!Array.isArray(products)) return

    const unavailableIds: string[] = []

    cart.forEach((item) => {
      if (!item) return

      if (item.productId) {
        const exists = products.find((p) => p.id === item.productId)
        if (!exists) unavailableIds.push(item.id)
      }
    })

    if (unavailableIds.length > 0) {
      unavailableIds.forEach((id) => removeFromCart(id))
      toast.error('برخی محصولات از سبد حذف شدند', {
        description:
          'این محصولات دیگر در فروشگاه موجود نیستند و از سبد شما حذف شدند',
        duration: 6000,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cart.length, products.length])

  const handleRemove = (id: string, name: string) => {
    removeFromCart(id)
    toast.success(`«${name}» از سبد حذف شد`)
  }

  const handleClearCart = () => {
    if (confirm('آیا مطمئن هستید که می‌خواهید کل سبد را پاک کنید؟')) {
      clearCart()
      toast.success('سبد خرید خالی شد')
    }
  }

  const handleCheckout = () => {
    if (!cart || cart.length === 0) {
      toast.error('سبد خرید خالی است')
      return
    }
    router.push('/checkout')
  }

  const totalPrice = getTotalPrice()
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  // ==================== Empty State ====================
  if (!cart || cart.length === 0) {
    return (
      <div
        dir="rtl"
        className="min-h-screen bg-ivory selection:bg-burgundy/20 flex flex-col relative"
      >
        <div
          className="fixed inset-0 pointer-events-none opacity-[0.012]"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 35%, #263F37 1px, transparent 1px),
                              radial-gradient(circle at 75% 65%, #563D48 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
          }}
        />
        <div className="fixed top-0 right-0 w-[60%] h-[60%] bg-forest/[0.045] rounded-full blur-[150px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
        <div className="fixed bottom-0 left-0 w-[50%] h-[50%] bg-burgundy/[0.035] rounded-full blur-[130px] pointer-events-none translate-y-1/4 -translate-x-1/4" />

        <div className="flex-1 flex items-center justify-center px-4 py-20 relative z-10">
          <div className="max-w-md w-full text-center bg-ivory-soft/85 backdrop-blur-xl rounded-[32px] p-8 sm:p-10 border border-border-soft/70 shadow-[0_20px_60px_-36px_rgba(41,39,39,0.35)]">
            <div className="relative w-20 h-20 mx-auto mb-6">
              <div className="w-20 h-20 bg-cream/80 rounded-[24px] flex items-center justify-center">
                <ShoppingBag
                  className="w-9 h-9 text-burgundy"
                  strokeWidth={1.5}
                />
              </div>
              <DecorativeCircle
                size={28}
                className="absolute -top-2 -right-2 text-gold/50"
              />
            </div>

            <h1 className="text-xl sm:text-2xl font-black text-charcoal mb-3">
              سبد خرید شما خالی است
            </h1>
            <p className="text-stone-500 text-xs sm:text-sm mb-8 leading-relaxed">
              هنوز هیچ محصولی به سبد خرید اضافه نکرده‌اید. بیایید شروع کنیم!
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/shop"
                className="group inline-flex items-center justify-center gap-2 min-h-12 bg-forest hover:bg-forest-dark text-ivory px-6 py-3.5 rounded-full text-sm font-bold transition-all shadow-[0_8px_20px_-6px_rgba(38,63,55,0.5)] hover:-translate-y-0.5 active:translate-y-0"
              >
                <ShoppingCart className="w-4 h-4" />
                مشاهده فروشگاه
              </Link>
              <Link
                href="/articles"
                className="inline-flex items-center justify-center gap-2 min-h-12 bg-transparent border border-burgundy/25 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-ivory px-6 py-3.5 rounded-full text-sm font-bold transition-all"
              >
                <BookOpen className="w-4 h-4" />
                مقالات آموزشی
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ==================== Cart ====================
  return (
    <div
      dir="rtl"
      className="min-h-screen bg-ivory selection:bg-burgundy/20 selection:text-charcoal relative"
    >
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.012]"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 35%, #263F37 1px, transparent 1px),
                            radial-gradient(circle at 75% 65%, #563D48 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
      <div className="fixed top-0 right-0 w-[60%] h-[60%] bg-forest/[0.045] rounded-full blur-[150px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
      <div className="fixed bottom-0 left-0 w-[50%] h-[50%] bg-burgundy/[0.035] rounded-full blur-[130px] pointer-events-none translate-y-1/4 -translate-x-1/4" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 sm:pb-16 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-stone-500 hover:text-burgundy text-[11px] font-bold mb-3 transition-colors group bg-ivory-soft/70 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5 rotate-180 group-hover:-translate-x-1 transition-transform" />
              ادامه خرید
            </Link>
            <h1 className="text-2xl sm:text-3xl font-black text-charcoal mb-1">
              سبد خرید
            </h1>
            <p className="text-xs text-stone-400 font-medium">
              {totalItems.toLocaleString('fa-IR')} آیتم در سبد شما
            </p>
          </div>

          <button
            onClick={handleClearCart}
            className="self-start sm:self-center inline-flex items-center gap-2 text-[11px] font-bold text-burgundy hover:text-burgundy-dark hover:bg-plum-50 px-3.5 py-2 rounded-full transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            خالی کردن سبد
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-3">
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={() => handleRemove(item.id, item.name)}
                onUpdateQuantity={(qty) => updateQuantity(item.id, qty)}
                priceChanged={priceChanges[item.id]}
              />
            ))}
          </div>

          {/* Summary */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-ivory-soft/90 backdrop-blur-xl rounded-[28px] border border-border-soft/70 shadow-[0_18px_50px_-34px_rgba(41,39,39,0.3)] overflow-hidden">
              <div className="p-5 border-b border-border-soft/60">
                <h2 className="font-black text-sm sm:text-base text-charcoal flex items-center gap-2.5">
                  <div className="w-9 h-9 bg-cream/80 rounded-xl flex items-center justify-center">
                    <ShoppingCart className="w-4 h-4 text-[#263F37]" />
                  </div>
                  خلاصه سفارش
                </h2>
              </div>

              <div className="p-5 space-y-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-500 font-medium">
                    تعداد آیتم‌ها
                  </span>
                  <span className="font-bold text-charcoal">
                    {cart.length.toLocaleString('fa-IR')} مورد
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-500 font-medium">جمع سبد</span>
                  <span className="font-bold text-charcoal">
                    {totalPrice.toLocaleString('fa-IR')} تومان
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-stone-500 font-medium">هزینه ارسال</span>
                  <span className="font-bold text-stone-400 text-[10px]">
                    در مرحله بعد
                  </span>
                </div>

                <div className="pt-3.5 border-t border-border-soft/60">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-black text-stone-700">
                      مبلغ قابل پرداخت
                    </span>
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-black text-lg sm:text-xl text-forest">
                        {totalPrice.toLocaleString('fa-IR')}
                      </span>
                      <span className="text-[10px] text-stone-400 font-medium">
                        تومان
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="group relative w-full overflow-hidden text-ivory min-h-12 py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] bg-forest hover:bg-burgundy shadow-[0_14px_30px_-14px_rgba(38,63,55,0.8)] mt-2"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
                  <ArrowRight className="w-4 h-4 rotate-180 relative z-10" />
                  <span className="relative z-10">ادامه و پرداخت</span>
                </button>

                <div className="flex items-start gap-2.5 bg-cream/50 border border-gold/20 rounded-2xl p-3.5">
                  <ShieldCheck className="w-4 h-4 text-burgundy flex-shrink-0 mt-0.5" />
                  <p className="text-[11px] text-stone-500 leading-relaxed font-medium">
                    قیمت‌ها به‌صورت لحظه‌ای از فروشگاه به‌روز می‌شوند. سفارش
                    شما پس از تایید ارسال می‌شود.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}