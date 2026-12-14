// src/components/ProductCard.tsx

import Image from 'next/image'
import Link from 'next/link'
import { ShoppingCart, Sparkles, ArrowLeft } from 'lucide-react'

// ==================== Types ====================
type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
}

// ==================== Component ====================
export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col bg-ivory-soft/80 backdrop-blur-xl rounded-[20px] sm:rounded-[22px] border border-border-soft/70 shadow-[0_6px_24px_-16px_rgba(41,39,39,0.18)] hover:shadow-[0_22px_50px_-24px_rgba(38,63,55,0.38)] hover:border-gold/40 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
      {/* ==================== Image ==================== */}
      <Link href={`/shop/${product.id}`} className="block">
        <div className="relative aspect-[4/3] bg-cream/70 overflow-hidden">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
              className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
              unoptimized
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-stone-300">
              <Sparkles className="w-6 h-6" />
              <span className="text-[10px] font-medium">بدون تصویر</span>
            </div>
          )}

          {/* Category Badge */}
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 bg-ivory/92 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-burgundy shadow-sm border border-white/60">
            <Sparkles className="w-2.5 h-2.5 text-gold-dark" />
            {product.category}
          </span>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy/30 via-burgundy/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>
      </Link>

      {/* ==================== Content ==================== */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-5 min-w-0">
        {/* Title */}
        <Link href={`/shop/${product.id}`} className="min-w-0">
          <h3 className="font-bold text-xs sm:text-sm mb-1.5 text-charcoal group-hover:text-forest transition-colors line-clamp-1 leading-relaxed">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-[10px] sm:text-[11px] text-stone-500 line-clamp-2 mb-3 min-h-[2.4rem] leading-relaxed font-medium">
          {product.description}
        </p>

        {/* ==================== Footer ==================== */}
        <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-border-soft/60 min-w-0">
          {/* Price */}
          <div className="min-w-0">
            <p className="text-[10px] text-stone-400 font-medium mb-0.5">
              قیمت
            </p>
            <div className="flex items-baseline gap-1">
              <p className="font-black text-xs sm:text-sm text-forest truncate">
                {product.price.toLocaleString('fa-IR')}
              </p>
              <span className="text-[10px] text-stone-400 font-medium flex-shrink-0">
                تومان
              </span>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            href={`/shop/${product.id}`}
            className="group/btn relative flex items-center justify-center gap-1.5 bg-forest hover:bg-burgundy text-ivory min-w-9 h-10 px-3 sm:px-3.5 rounded-full text-[10px] sm:text-[11px] font-bold transition-all duration-500 shadow-[0_6px_16px_-8px_rgba(38,63,55,0.7)] hover:shadow-[0_8px_20px_-8px_rgba(86,61,72,0.6)] active:scale-95 overflow-hidden flex-shrink-0"
            title="مشاهده و خرید"
          >
            {/* Shine effect */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out" />
            <ShoppingCart className="w-3.5 h-3.5 relative z-10" />
            <span className="hidden xs:inline relative z-10">خرید</span>
            <ArrowLeft className="w-3 h-3 relative z-10 opacity-0 -mr-1 group-hover/btn:opacity-100 group-hover/btn:mr-0 transition-all duration-300" />
          </Link>
        </div>
      </div>
    </div>
  )
}
