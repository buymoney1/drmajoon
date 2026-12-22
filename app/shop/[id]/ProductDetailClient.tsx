'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

import ProductCard from '@/components/ProductCard'
import { useCart } from '@/contexts/CartContext'
import { toast } from 'sonner'
import {
  ShoppingCart,
  Truck,
  Shield,
  Award,
  Minus,
  Plus,
  Star,
  ChevronLeft,
  Sparkles,
} from 'lucide-react'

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

// ==================== Feature Badge ====================
function FeatureBadge({
  icon: Icon,
  label,
}: {
  icon: any
  label: string
}) {
  return (
    <div className="group text-center">
      <div className="w-11 h-11 bg-cream/70 group-hover:bg-forest rounded-2xl flex items-center justify-center mx-auto mb-2 transition-all duration-500 group-hover:scale-105">
        <Icon className="w-5 h-5 text-burgundy group-hover:text-gold-soft transition-colors" />
      </div>
      <p className="text-[10px] sm:text-[11px] text-stone-500 font-bold">
        {label}
      </p>
    </div>
  )
}

// ==================== Main Component ====================
export default function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: any
  relatedProducts: any[]
}) {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()
  const router = useRouter()

  const gallery: string[] =
    Array.isArray(product.images) && product.images.filter(Boolean).length > 0
      ? product.images.filter(Boolean)
      : product.image
        ? [product.image]
        : []
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const activeImage = gallery[activeImageIndex] || gallery[0]

  const optionGroups: { title: string; values: string[] }[] = Array.isArray(
    product.options
  )
    ? product.options
        .filter(
          (g: any) =>
            g &&
            typeof g.title === 'string' &&
            g.title.trim() &&
            Array.isArray(g.values) &&
            g.values.length > 0
        )
        .map((g: any) => ({
          title: String(g.title).trim(),
          values: g.values.map((v: any) => String(v)),
        }))
    : []
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string>
  >({})

  const handleAddToCart = () => {
    const missingGroup = optionGroups.find(
      (group) => !selectedOptions[group.title]
    )
    if (missingGroup) {
      toast.error(`لطفاً گزینه «${missingGroup.title}» را انتخاب کنید`)
      return
    }

    const chosenOptions = optionGroups.map((group) => ({
      title: group.title,
      value: selectedOptions[group.title],
    }))

    addToCart({
      type: 'product',
      name: product.name,
      image: activeImage || product.image,
      price: product.price,
      quantity,
      productId: product.id,
      selectedOptions: chosenOptions,
    })

    const optionsText = chosenOptions
      .map((o) => `${o.title}: ${o.value}`)
      .join(' • ')

    toast.success(
      `${quantity.toLocaleString('fa-IR')} عدد ${product.name} به سبد اضافه شد`,
      {
        description: `${optionsText ? optionsText + ' • ' : ''}مبلغ: ${(product.price * quantity).toLocaleString('fa-IR')} تومان`,
        action: {
          label: 'مشاهده سبد',
          onClick: () => router.push('/cart'),
        },
      }
    )
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-ivory selection:bg-burgundy/20 selection:text-charcoal relative"
    >
      {/* ===== Background Texture ===== */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.014]"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 35%, #263F37 1px, transparent 1px),
                            radial-gradient(circle at 75% 65%, #563D48 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* ===== Background Blurs ===== */}
      <div className="fixed top-0 right-0 w-[60%] h-[60%] bg-forest/[0.045] rounded-full blur-[150px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
      <div className="fixed bottom-0 left-0 w-[50%] h-[50%] bg-burgundy/[0.035] rounded-full blur-[130px] pointer-events-none translate-y-1/4 -translate-x-1/4" />



      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 sm:pb-16 relative z-10">
        {/* ==================== Breadcrumb ==================== */}
        <nav className="flex items-center gap-1.5 text-[11px] sm:text-xs text-stone-400 mb-5 sm:mb-6 flex-wrap">
          <Link href="/" className="hover:text-burgundy transition-colors">
            خانه
          </Link>
          <span className="text-stone-300">/</span>
          <Link
            href="/shop"
            className="hover:text-burgundy transition-colors"
          >
            فروشگاه
          </Link>
          <span className="text-stone-300">/</span>
          <span className="text-stone-500 truncate max-w-[140px] sm:max-w-[240px]">
            {product.name}
          </span>
        </nav>

        {/* ==================== Main Grid ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 mb-10 sm:mb-12">
          {/* ========== Image ========== */}
          <div className="bg-ivory-soft/80 backdrop-blur-xl rounded-[24px] sm:rounded-[28px] p-3 sm:p-4 border border-border-soft/70 shadow-[0_16px_44px_-30px_rgba(41,39,39,0.35)]">
            <div className="relative h-[260px] xs:h-[320px] sm:h-96 md:h-[420px] lg:h-[500px] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-cream group">
              {activeImage ? (
                <Image
                  src={activeImage}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[900ms] group-hover:scale-105"
                  unoptimized
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-stone-300">
                  <Sparkles className="w-10 h-10" />
                  <span className="text-xs font-medium">بدون تصویر</span>
                </div>
              )}

              {/* Category Badge */}
              <span className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 bg-ivory/92 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold text-burgundy flex items-center gap-1.5 shadow-sm border border-white/60">
                <Sparkles className="w-3.5 h-3.5 text-gold-dark" />
                {product.category}
              </span>

              {/* Decorative circle */}
              <DecorativeCircle
                size={28}
                className="absolute bottom-4 left-4 text-ivory/40 hidden sm:block"
              />
            </div>

            {/* Gallery thumbnails */}
            {gallery.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto slim-scrollbar pb-1">
                {gallery.map((url, index) => (
                  <button
                    key={`${url}-${index}`}
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-cream/70 transition-all ${
                      index === activeImageIndex
                        ? 'ring-2 ring-forest ring-offset-2'
                        : 'opacity-70 hover:opacity-100'
                    }`}
                    aria-label={`تصویر ${(index + 1).toLocaleString('fa-IR')}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt={`${product.name} - تصویر ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ========== Info ========== */}
          <div className="bg-ivory-soft/80 backdrop-blur-xl rounded-[24px] sm:rounded-[28px] p-4 xs:p-5 sm:p-7 lg:p-8 border border-border-soft/70 shadow-[0_16px_44px_-30px_rgba(41,39,39,0.35)]">
            {/* Title */}
            <span className="eyebrow text-[9px] text-gold-dark">NUVAN SELECTION</span>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-charcoal mb-3 mt-1 leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-5">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-3.5 h-3.5 fill-gold text-gold"
                  />
                ))}
              </div>
              <span className="text-[11px] text-stone-500 font-medium">
                (۵ از ۵)
              </span>
            </div>

            {/* Description */}
            <p className="text-stone-600 text-[13px] sm:text-sm leading-loose mb-5 sm:mb-6 text-right sm:text-justify font-medium">
              {product.description}
            </p>

            {/* ===== Price Card ===== */}
            <div className="relative overflow-hidden bg-cream/60 rounded-2xl p-4 sm:p-5 mb-5 sm:mb-6 border border-gold/25">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold/50 to-transparent" />
              <p className="text-[11px] text-stone-500 font-medium mb-1">
                قیمت محصول
              </p>
              <div className="flex items-end gap-2">
                <p className="text-2xl sm:text-3xl font-black text-forest">
                  {product.price.toLocaleString('fa-IR')}
                </p>
                <span className="text-xs text-stone-500 font-medium mb-1">
                  تومان
                </span>
              </div>
            </div>

            {/* ===== Product Options ===== */}
            {optionGroups.length > 0 && (
              <div className="mb-5 sm:mb-6 space-y-4">
                {optionGroups.map((group) => {
                  const selectedValue = selectedOptions[group.title]
                  return (
                    <div key={group.title}>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <label className="text-xs font-black text-stone-700">
                          {group.title}{' '}
                          <span className="text-burgundy">*</span>
                        </label>
                        {selectedValue ? (
                          <span className="text-[10px] font-bold text-forest bg-emerald-50 px-2.5 py-1 rounded-full">
                            انتخاب: {selectedValue}
                          </span>
                        ) : (
                          <span className="text-[10px] font-medium text-stone-400">
                            انتخاب الزامی
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {group.values.map((value) => {
                          const isSelected = selectedValue === value
                          return (
                            <button
                              key={value}
                              type="button"
                              onClick={() =>
                                setSelectedOptions((prev) => ({
                                  ...prev,
                                  [group.title]: value,
                                }))
                              }
                              className={`min-h-10 px-4 rounded-2xl text-[11px] font-bold border transition-all active:scale-95 ${
                                isSelected
                                  ? 'bg-forest text-ivory border-forest shadow-[0_6px_16px_-8px_rgba(38,63,55,0.7)]'
                                  : 'bg-cream/60 text-stone-600 border-border-soft/70 hover:border-forest/40 hover:bg-emerald-50/60'
                              }`}
                              aria-pressed={isSelected}
                            >
                              {value}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {/* ===== Quantity ===== */}
            <div className="mb-6">
              <label className="block text-xs font-black text-stone-700 mb-3">
                تعداد مورد نیاز
              </label>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  aria-label="کاهش تعداد"
                  className="w-11 h-11 rounded-2xl bg-cream/70 hover:bg-cream flex items-center justify-center text-stone-600 border border-border-soft/50 transition-all disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-14 sm:w-16 text-center font-black text-lg text-charcoal" aria-live="polite">
                  {quantity.toLocaleString('fa-IR')}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="افزایش تعداد"
                  className="w-11 h-11 rounded-2xl bg-cream/70 hover:bg-forest hover:text-ivory flex items-center justify-center text-forest border border-border-soft/50 transition-all active:scale-95"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Total Preview */}
            <div className="flex items-center justify-between mb-5 px-1">
              <span className="text-xs text-stone-500 font-medium">
                جمع این محصول:
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-black text-forest text-base">
                  {(product.price * quantity).toLocaleString('fa-IR')}
                </span>
                <span className="text-[10px] text-stone-500 font-medium">
                  تومان
                </span>
              </div>
            </div>

            {/* ===== Add to Cart ===== */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="group relative w-full overflow-hidden text-ivory py-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.98] bg-forest hover:bg-burgundy shadow-[0_14px_30px_-14px_rgba(38,63,55,0.8)] hover:shadow-[0_16px_34px_-14px_rgba(86,61,72,0.7)] mb-6"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
              <ShoppingCart className="w-4 h-4 relative z-10" />
              <span className="relative z-10">افزودن به سبد خرید</span>
            </button>

            {/* ===== Features ===== */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-stone-100">
              <FeatureBadge icon={Truck} label="ارسال سریع" />
              <FeatureBadge icon={Shield} label="ضمانت اصالت" />
              <FeatureBadge icon={Award} label="کیفیت تضمینی" />
            </div>
          </div>
        </div>

        {/* ==================== Related Products ==================== */}
        {relatedProducts.length > 0 && (
          <section className="pt-8 border-t border-stone-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <DecorativeCircle
                  size={24}
                  className="text-gold/50 hidden sm:block"
                />
                <h2 className="text-lg sm:text-xl font-black text-charcoal">
                  محصولات مرتبط
                </h2>
              </div>
              <Link
                href="/shop"
                className="group inline-flex items-center gap-1.5 text-[11px] font-bold text-forest hover:text-ivory bg-emerald-50 hover:bg-forest px-3.5 py-2 rounded-full transition-all"
              >
                مشاهده همه
                <ChevronLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
              </Link>
            </div>

            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

    </div>
  )
}