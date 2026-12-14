'use client'

import { useState, useMemo } from 'react'
import ProductCard from '@/components/ProductCard'
import {
  Search,
  X,
  PackageSearch,
  Hash,
  ChevronDown,
  ArrowUpDown,
} from 'lucide-react'

// ==================== Types ====================
type Product = {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
}

// ==================== Decorative SVG ====================
function DecorativeLine({ className = '' }: { className?: string }) {
  return (
    <svg
      width="80"
      height="6"
      viewBox="0 0 80 6"
      fill="none"
      className={className}
    >
      <path
        d="M0,3 Q20,6 40,3 Q60,0 80,3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
        className="opacity-40"
      />
    </svg>
  )
}

// ==================== Main ====================
export default function ShopClient({
  products,
  categories,
}: {
  products: Product[]
  categories: string[]
}) {
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<'newest' | 'cheapest' | 'expensive'>(
    'newest'
  )

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      )
    }

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory)
    }

    if (sortBy === 'cheapest') {
      result.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'expensive') {
      result.sort((a, b) => b.price - a.price)
    }

    return result
  }, [products, search, selectedCategory, sortBy])

  const hasActiveFilter = !!(search || selectedCategory)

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

      {/* ==================== Hero (Compact) ==================== */}
      <section className="pt-6 sm:pt-10 pb-3 sm:pb-5 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto text-center">
          <span className="eyebrow inline-block text-[9px] text-gold-dark mb-2">COLLECTION</span>
          <h1 className="text-2xl xs:text-3xl md:text-4xl lg:text-5xl font-black text-charcoal mb-2 sm:mb-3 leading-[1.15] tracking-tight">
            فروشگاه{' '}
            <span className="relative inline-block">
              <span className="relative z-10 text-burgundy">نووان</span>
              <DecorativeLine className="absolute -bottom-1 sm:-bottom-2 right-0 text-gold w-16 sm:w-20" />
            </span>
          </h1>

          <p className="text-stone-500 text-[11px] xs:text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto">
            محصولات طبیعی و گیاهان دارویی اصل، مستقیم از دل طبیعت به خانه شما
          </p>
        </div>
      </section>

      {/* ==================== Search + Sort Bar (Compact) ==================== */}
      <section className="px-4 sm:px-6 pb-3 sm:pb-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[22px] sm:rounded-full border border-border-soft/70 shadow-[0_10px_30px_-24px_rgba(41,39,39,0.3)] p-2 flex flex-col xs:flex-row items-stretch xs:items-center gap-2">
            {/* Search */}
            <div className="relative flex-1 min-w-0">
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold-dark pointer-events-none" />
              <input
                type="text"
                inputMode="search"
                placeholder="جستجو..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-11 pr-10 sm:pr-11 pl-10 sm:pl-11 bg-cream/50 rounded-full text-sm outline-none placeholder:text-stone-400 text-charcoal transition-all focus:bg-ivory focus:ring-2 focus:ring-gold/25"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 text-stone-400 hover:text-burgundy hover:bg-plum-50 rounded-full transition-colors"
                  aria-label="پاک کردن جستجو"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="relative flex-shrink-0">
              <ArrowUpDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gold-dark pointer-events-none hidden sm:block" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="مرتب‌سازی محصولات"
                className="w-full xs:w-auto appearance-none h-11 pr-3.5 sm:pr-10 pl-8 sm:pl-4 bg-cream/50 hover:bg-cream rounded-full text-xs font-bold text-stone-600 outline-none cursor-pointer transition-colors"
              >
                <option value="newest">جدیدترین</option>
                <option value="cheapest">ارزان‌ترین</option>
                <option value="expensive">گران‌ترین</option>
              </select>
              <ChevronDown className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== Category Chips (Compact) ==================== */}
      <section className="px-4 sm:px-6 pb-4 sm:pb-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto slim-scrollbar pb-1.5 -mx-1 px-1">
            {/* All */}
            <button
              onClick={() => setSelectedCategory(null)}
              aria-pressed={!selectedCategory}
              className={`flex-shrink-0 inline-flex items-center gap-1 min-h-9 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-[11px] font-bold transition-all duration-300 whitespace-nowrap ${
                !selectedCategory
                  ? 'bg-forest text-ivory shadow-[0_8px_18px_-10px_rgba(38,63,55,0.9)]'
                  : 'bg-ivory-soft/85 backdrop-blur-sm text-stone-500 hover:bg-ivory hover:text-burgundy border border-border-soft/60 shadow-sm'
              }`}
            >
              <Hash className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              همه
              <span
                className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                  !selectedCategory
                    ? 'bg-white/20'
                    : 'bg-stone-100 text-stone-500'
                }`}
              >
                {products.length.toLocaleString('fa-IR')}
              </span>
            </button>

            {/* Categories */}
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat).length
              const isActive = selectedCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={isActive}
                  className={`flex-shrink-0 inline-flex items-center gap-1 min-h-9 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full text-[11px] font-bold transition-all duration-300 whitespace-nowrap ${
                    isActive
                      ? 'bg-forest text-ivory shadow-[0_8px_18px_-10px_rgba(38,63,55,0.9)]'
                      : 'bg-ivory-soft/85 backdrop-blur-sm text-stone-500 hover:bg-ivory hover:text-burgundy border border-border-soft/60 shadow-sm'
                  }`}
                >
                  {cat}
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20'
                        : 'bg-stone-100 text-stone-500'
                    }`}
                  >
                    {count.toLocaleString('fa-IR')}
                  </span>
                </button>
              )
            })}

            {/* Clear filter chip */}
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="flex-shrink-0 inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-full text-[10px] font-bold text-burgundy hover:text-burgundy-dark bg-plum-50 hover:bg-plum-100 transition-colors whitespace-nowrap"
              >
                <X className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                پاک کردن
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ==================== Products Grid ==================== */}
      <section className="px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 sm:py-20">
              <div className="w-14 h-14 sm:w-16 sm:h-16 bg-stone-100 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-5">
                <PackageSearch className="w-5 h-5 sm:w-6 sm:h-6 text-stone-300" />
              </div>
              <h2 className="text-base sm:text-lg font-bold text-stone-800 mb-2">
                محصولی یافت نشد
              </h2>
              <p className="text-stone-400 text-[11px] sm:text-xs mb-5 sm:mb-6">
                فیلترها را تغییر دهید یا عبارت دیگری جستجو کنید.
              </p>
              {hasActiveFilter && (
                <button
                  onClick={() => {
                    setSearch('')
                    setSelectedCategory(null)
                  }}
                  className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold text-forest hover:text-ivory bg-emerald-50 hover:bg-forest px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full transition-all"
                >
                  <X className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  پاک کردن فیلترها
                </button>
              )}
            </div>
          ) : (
            <>
              {/* Count + Active chips */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4 px-0.5">
                <p className="text-[10px] sm:text-xs text-stone-400 font-medium flex-shrink-0">
                  نمایش{' '}
                  <span className="text-stone-700 font-bold">
                    {filteredProducts.length.toLocaleString('fa-IR')}
                  </span>{' '}
                  محصول
                </p>

                {hasActiveFilter && (
                  <div className="flex items-center gap-1.5 flex-wrap justify-end">
                    {selectedCategory && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-burgundy bg-plum-50 px-2 py-0.5 sm:py-1 rounded-full">
                        <Hash className="w-2.5 h-2.5" />
                        {selectedCategory}
                        <button
                          onClick={() => setSelectedCategory(null)}
                          className="hover:text-burgundy transition-colors"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </span>
                    )}
                    {search && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-stone-500 bg-stone-100 px-2 py-0.5 sm:py-1 rounded-full">
                        "{search}"
                        <button
                          onClick={() => setSearch('')}
                          className="hover:text-burgundy transition-colors"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  )
}