// src/app/page.tsx


import Link from 'next/link'
import Image from 'next/image'
import { prisma } from '@/lib/prisma'
import {
  ArrowLeft,
  Sparkles,
  Leaf,
  Award,
  Truck,
  ShieldCheck,
  Star,
  Users,
  Package,
  Heart,
  BookOpen,
  Clock,
  ChevronDown,
  Quote,
  Plus,
  Minus,
  MessageCircle,
  TrendingUp,
  MapPin,
} from 'lucide-react'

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

// ==================== Section Header ====================
function SectionHeader({
  badge,
  badgeIcon: BadgeIcon,
  title,
  highlighted,
  description,
  href,
}: {
  badge?: string
  badgeIcon?: any
  title: string
  highlighted?: string
  description?: string
  href?: string
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4 mb-6 sm:mb-8 md:mb-10">
      <div className="min-w-0">
        {badge && BadgeIcon && (
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-ivory-soft/80 backdrop-blur-sm border border-gold/30 rounded-full shadow-[0_2px_10px_-2px_rgba(41,39,39,0.06)] mb-3 sm:mb-4">
            <BadgeIcon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-burgundy" />
            <span className="text-[10px] sm:text-[11px] font-bold text-burgundy">
              {badge}
            </span>
          </div>
        )}
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black text-charcoal mb-2 leading-tight tracking-tight">
          {title}{' '}
          {highlighted && (
            <span className="relative inline-block">
              <span className="relative z-10 text-burgundy">
                {highlighted}
              </span>
              <DecorativeLine className="absolute -bottom-1.5 right-0 text-gold w-16 sm:w-20" />
            </span>
          )}
        </h2>
        {description && (
          <p className="text-stone-500 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl">
            {description}
          </p>
        )}
      </div>
      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-1.5 min-h-9 text-[11px] sm:text-xs font-bold text-forest hover:text-ivory bg-emerald-50 hover:bg-forest px-3.5 py-2 rounded-full transition-all duration-300 whitespace-nowrap self-start sm:self-auto flex-shrink-0"
        >
          مشاهده همه
          <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
        </Link>
      )}
    </div>
  )
}

// ==================== Feature Card ====================
function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: any
  title: string
  description: string
}) {
  return (
    <div className="group text-center p-5 sm:p-6 md:p-8 rounded-[20px] sm:rounded-[24px] bg-ivory-soft/80 backdrop-blur-xl border border-border-soft/60 shadow-[0_6px_24px_-18px_rgba(41,39,39,0.18)] hover:shadow-[0_20px_46px_-24px_rgba(38,63,55,0.32)] hover:border-gold/40 hover:-translate-y-1 transition-all duration-500">
      <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 mx-auto bg-cream/80 group-hover:bg-forest rounded-2xl flex items-center justify-center mb-4 sm:mb-5 shadow-sm transition-all duration-500 group-hover:scale-105">
        <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-forest group-hover:text-gold-soft transition-colors duration-500" />
      </div>
      <h3 className="font-black text-sm sm:text-base md:text-lg mb-2 text-charcoal">
        {title}
      </h3>
      <p className="text-stone-500 text-[11px] sm:text-xs md:text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}

// ==================== Stat Card ====================
function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: any
  value: string
  label: string
}) {
  return (
    <div className="text-center">
      <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto bg-cream/70 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-2.5 sm:mb-3 shadow-sm">
        <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-burgundy" />
      </div>
      <p className="text-xl sm:text-2xl md:text-3xl font-black text-forest mb-1">
        {value}
      </p>
      <p className="text-[10px] sm:text-[11px] md:text-xs text-stone-400 font-medium">
        {label}
      </p>
    </div>
  )
}

// ==================== FAQ Item ====================
function FAQItem({
  question,
  answer,
}: {
  question: string
  answer: string
}) {
  return (
    <details className="group bg-ivory-soft/80 backdrop-blur-xl rounded-[18px] sm:rounded-[20px] border border-border-soft/60 shadow-[0_6px_24px_-18px_rgba(41,39,39,0.16)] overflow-hidden transition-all duration-300 open:border-gold/45 open:shadow-[0_18px_40px_-24px_rgba(38,63,55,0.28)]">
      <summary className="flex items-center justify-between gap-3 p-3.5 sm:p-4 md:p-5 cursor-pointer list-none">
        <span className="font-bold text-[11px] sm:text-xs md:text-sm text-stone-800 group-open:text-forest transition-colors">
          {question}
        </span>
        <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-cream group-open:bg-forest flex items-center justify-center transition-colors">
          <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-burgundy group-open:text-ivory group-open:hidden transition-all" />
          <Minus className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-ivory hidden group-open:block transition-all" />
        </span>
      </summary>
      <div className="px-3.5 sm:px-4 md:px-5 pb-3.5 sm:pb-4 md:pb-5 text-[10px] sm:text-[11px] md:text-xs text-stone-500 leading-relaxed">
        {answer}
      </div>
    </details>
  )
}

// ==================== Page ====================
export default async function Home() {
  const [topProducts, categories, latestArticles, productsCount] =
    await Promise.all([
      prisma.product.findMany({
        where: { isActive: true },
        take: 3,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.category.findMany({
        where: { isActive: true },
        take: 4,
        orderBy: { order: 'asc' },
      }),
      prisma.article.findMany({
        take: 3,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.count({ where: { isActive: true } }),
    ])

  const stats = [
    { icon: Users, value: '+۲,۰۰۰', label: 'مشتری راضی' },
    {
      icon: Package,
      value: productsCount.toLocaleString('fa-IR'),
      label: 'محصول متنوع',
    },
    { icon: ShieldCheck, value: '۱۰۰٪', label: 'اصالت کالا' },
    { icon: Star, value: '۴.۹', label: 'امتیاز رضایت' },
  ]

  const features = [
    {
      icon: Leaf,
      title: '۱۰۰٪ طبیعی',
      description: 'محصولات اصل با ترکیبات مؤثر و استانداردهای بهداشتی',
    },
    {
      icon: Award,
      title: 'کیفیت تضمینی',
      description: 'با تاییدیه وزارت بهداشت و گواهی کیفیت بین‌المللی',
    },
    {
      icon: Truck,
      title: 'ارسال سریع',
      description: 'ارسال به تمام نقاط کشور با بسته‌بندی ویژه',
    },
  ]

  const testimonials = [
    {
      name: 'سارا محمدی',
      city: 'تهران',
      text: 'سرم کلاژن لاکچری کوین رو چند هفته‌ست استفاده می‌کنم؛ پوستم خیلی صاف‌تر و شاداب‌تر شده. بسته‌بندی و ارسال هم عالی بود.',
      rating: 5,
    },
    {
      name: 'علی رضایی',
      city: 'اصفهان',
      text: 'کرم ضد آفتاب و شامپو مورینگا رو گرفتم، کیفیتشون واقعاً بالاست. اصل بودن محصولات کاملاً مشخصه.',
      rating: 5,
    },
    {
      name: 'مریم حسینی',
      city: 'شیراز',
      text: 'از خرید صابون‌های گیاهی و کرم آلوئه‌ورا خیلی راضی‌ام. سایت خوش‌دست و پیدا کردن محصول مناسب پوست خیلی راحته.',
      rating: 5,
    },
  ]

  const faqs = [
    {
      question: 'چطور محصول مناسب پوستم رو پیدا کنم؟',
      answer:
        'در صفحه فروشگاه می‌تونید محصولات رو بر اساس دسته‌بندی (مراقبت از پوست، مو، آرایشی و...) فیلتر کنید و توضیحات و کاربرد هر محصول رو ببینید. در صورت نیاز هم پشتیبانی راهنماییتون می‌کنه.',
    },
    {
      question: 'ارسال چقدر طول می‌کشه؟',
      answer:
        'ارسال با پست پیشتاز انجام می‌شه و معمولاً بین ۲ تا ۵ روز کاری به دستتون می‌رسه. بسته‌بندی ویژه و محافظت‌شده‌ست.',
    },
    {
      question: 'محصولات تاییدیه دارن؟',
      answer:
        'بله، تمامی محصولات دارای تاییدیه وزارت بهداشت و گواهی کیفیت بین‌المللی هستن. اصل بودن ترکیبات تضمین شده‌ست.',
    },
    {
      question: 'امکان مرجوعی هست؟',
      answer:
        'در صورت آسیب‌دیدگی یا مغایرت با سفارش، امکان مرجوعی وجود داره. کافیه با پشتیبانی تماس بگیرید.',
    },
  ]

  const categoryAccents = [
    'bg-forest text-gold-soft',
    'bg-burgundy text-ivory',
    'bg-cream text-burgundy',
    'bg-gold/25 text-gold-dark',
  ]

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

      {/* ==================== 1. Hero ==================== */}
      <section className="relative pt-6 pb-10 sm:pt-10 sm:pb-14 md:pt-16 md:pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-9 md:gap-10 lg:gap-14 items-center">
            {/* Text */}
            <div className="min-w-0">
              <div className="inline-flex max-w-full items-center gap-2 bg-ivory-soft/80 backdrop-blur-sm border border-gold/35 text-burgundy px-3 sm:px-3.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold mb-5 sm:mb-6 shadow-[0_2px_12px_-4px_rgba(41,39,39,0.1)]">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold-dark flex-shrink-0" />
                <span className="truncate">زیبایی و مراقبت از پوست</span>
                <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                <span className="text-[9px] tracking-[0.2em] text-gold-dark flex-shrink-0">BEAUTY</span>
              </div>

              <h1 className="text-[clamp(1.7rem,6vw,3.25rem)] leading-[1.25] font-black text-charcoal mb-4 sm:mb-5 tracking-tight text-balance">
                سلامتی و زیبایی رو از دل{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 text-burgundy">طبیعت</span>
                  <DecorativeLine className="absolute -bottom-1.5 sm:-bottom-2 right-0 text-gold w-16 sm:w-20" />
                </span>{' '}
                <br className="hidden xs:block" />
                به خانه‌ت بیار
              </h1>

              <p className="text-stone-600 text-sm md:text-base leading-loose mb-6 sm:mb-8 max-w-lg">
                مجموعه‌ای از محصولات آرایشی و بهداشتی اصل و باکیفیت برای
                مراقبت از پوست و مو؛ زیبایی و سلامت رو هر روز تجربه کن.
              </p>

              <div className="flex flex-col xs:flex-row gap-2.5 sm:gap-3">
                <Link
                  href="/shop"
                  className="group inline-flex items-center justify-center gap-2 min-h-12 bg-forest hover:bg-forest-dark text-ivory px-5 sm:px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-300 shadow-[0_12px_28px_-14px_rgba(38,63,55,0.9)] hover:shadow-[0_16px_34px_-14px_rgba(38,63,55,0.9)] hover:-translate-y-0.5 active:translate-y-0"
                >
                  مشاهده محصولات
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/articles"
                  className="inline-flex items-center justify-center gap-2 min-h-12 bg-transparent border border-burgundy/25 text-burgundy hover:border-burgundy hover:bg-burgundy hover:text-ivory px-5 sm:px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-300"
                >
                  مقالات آموزشی
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-7 sm:mt-9 pt-5 sm:pt-6 border-t border-border-soft/70">
                <div className="flex items-center gap-1.5">
                  <div className="flex -space-x-1 space-x-reverse">
                    {['bg-cream', 'bg-plum-200', 'bg-emerald-100', 'bg-gold-soft'].map((tone, i) => (
                      <div
                        key={i}
                        className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full ${tone} border-2 border-ivory`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] sm:text-[11px] text-stone-500 font-medium mr-1">
                    +۲,۰۰۰ مشتری راضی
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-gold text-gold"
                    />
                  ))}
                  <span className="text-[10px] sm:text-[11px] text-stone-500 font-medium mr-1">
                    ۴.۹
                  </span>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="relative min-w-0">
              <div className="relative aspect-[5/4] xs:aspect-[4/3] md:aspect-square max-w-md mx-auto md:max-w-none">
                <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-br from-burgundy/15 via-transparent to-gold/15 rounded-[2rem] sm:rounded-[3rem] blur-3xl" />

                <div className="relative w-full h-full rounded-[1.75rem] sm:rounded-[2rem] md:rounded-[2.5rem] overflow-hidden border border-gold/30 shadow-[0_40px_90px_-40px_rgba(38,63,55,0.45)] bg-cream">
                  <Image
                    src="/images/banner.png"
                    alt="محصولات زیبایی و مراقبت پوست نووان"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy/35 via-transparent to-transparent" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-[inherit]" />
                </div>

                <div className="absolute top-3 right-3 sm:top-6 sm:-right-3 md:right-6 bg-ivory/95 backdrop-blur-md px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl sm:rounded-2xl shadow-[0_14px_30px_-18px_rgba(41,39,39,0.5)] border border-gold/25 flex items-center gap-2">
                  <div className="w-6 h-6 sm:w-7 sm:h-7 bg-cream rounded-lg flex items-center justify-center">
                    <Leaf className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-burgundy" />
                  </div>
                  <div className="leading-tight">
                    <p className="text-[9px] sm:text-[10px] text-stone-400 font-medium">
                      ترکیبات
                    </p>
                    <p className="text-[11px] sm:text-xs font-black text-charcoal">
                      ۱۰۰٪ طبیعی
                    </p>
                  </div>
                </div>

                <div className="hidden sm:flex absolute -bottom-3 left-4 md:left-6 bg-forest text-ivory px-4 py-2.5 rounded-2xl shadow-[0_18px_36px_-18px_rgba(38,63,55,0.9)] items-center gap-2.5">
                  <span className="w-7 h-7 rounded-full bg-ivory/10 border border-gold/30 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-gold-soft" />
                  </span>
                  <div className="leading-tight">
                    <p className="text-[9px] text-ivory/60 tracking-[0.18em]">NUVAN</p>
                    <p className="text-[11px] font-bold text-ivory">انتخاب لوکس طبیعت</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. Stats ==================== */}
      <section className="px-4 sm:px-6 pb-10 sm:pb-12 md:pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="relative overflow-hidden bg-ivory-soft/70 backdrop-blur-xl rounded-[20px] sm:rounded-[24px] border border-border-soft/60 shadow-[0_18px_50px_-34px_rgba(41,39,39,0.3)] p-4 sm:p-6 md:p-8">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold/50 to-transparent" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
              {stats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. Features ==================== */}
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 bg-ivory-soft/80 backdrop-blur-sm border border-gold/30 rounded-full shadow-sm mb-3 sm:mb-4">
              <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-burgundy" />
              <span className="text-[10px] sm:text-[11px] font-bold text-burgundy">
                تعهد ما
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-charcoal mb-2 sm:mb-3">
              چرا نووان؟
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm max-w-lg mx-auto">
              تعهد ما به سلامتی شما با کیفیت، اصالت و اعتماد
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. Top Products ==================== */}
      {topProducts.length > 0 && (
        <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              badge="پرفروش‌ترین‌ها"
              badgeIcon={TrendingUp}
              title="محصولات"
              highlighted="پرفروش"
              description="محصولاتی که بیشترین رضایت مشتریان رو داشتن و هر روز انتخاب می‌شن"
              href="/shop"
            />

            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {topProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/shop/${product.id}`}
                  className="group bg-ivory-soft/80 backdrop-blur-xl rounded-[22px] border border-border-soft/70 shadow-[0_6px_24px_-16px_rgba(41,39,39,0.18)] hover:shadow-[0_22px_50px_-24px_rgba(38,63,55,0.38)] hover:border-gold/40 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="relative aspect-[4/3] bg-cream/70 overflow-hidden">
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                        unoptimized
                      />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-stone-300">
                        <Sparkles className="w-6 h-6" />
                        <span className="text-[10px] font-medium">بدون تصویر</span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1 bg-ivory/92 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-bold text-burgundy shadow-sm border border-white/60">
                        <Sparkles className="w-2.5 h-2.5 text-gold-dark" />
                        {product.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="font-bold text-xs sm:text-sm text-charcoal mb-2 line-clamp-1 group-hover:text-forest transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] text-stone-500 line-clamp-2 mb-4 leading-relaxed">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-border-soft/60">
                      <div className="flex items-baseline gap-1">
                        <p className="font-black text-xs sm:text-sm text-forest">
                          {product.price.toLocaleString('fa-IR')}
                        </p>
                        <span className="text-[10px] text-stone-400 font-medium">
                          تومان
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-burgundy group-hover:text-forest transition-colors">
                        مشاهده
                        <ArrowLeft className="w-3 h-3 group-hover:-translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== 5. Categories ==================== */}
      {categories.length > 0 && (
        <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              badge="دسته‌بندی‌ها"
              badgeIcon={Package}
              title="دسته‌بندی‌های"
              highlighted="محبوب"
              description="محصولات رو بر اساس دسته‌بندی مورد علاقه‌ت مرور کن"
              href="/shop"
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {categories.map((cat, idx) => (
                <Link
                  key={cat.id}
                  href={`/shop?category=${encodeURIComponent(cat.name)}`}
                  className="group relative bg-ivory-soft/80 backdrop-blur-xl rounded-[22px] border border-border-soft/70 shadow-[0_6px_24px_-16px_rgba(41,39,39,0.18)] hover:shadow-[0_22px_50px_-24px_rgba(38,63,55,0.38)] hover:border-gold/40 transition-all duration-500 hover:-translate-y-1 overflow-hidden p-4 sm:p-5 md:p-6"
                >
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shadow-sm transition-transform duration-500 group-hover:scale-105 ${categoryAccents[idx % categoryAccents.length]}`}>
                      <Leaf className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <DecorativeCircle
                      size={20}
                      className="text-gold/60 hidden sm:block"
                    />
                  </div>
                  <h3 className="font-black text-xs sm:text-sm text-charcoal mb-1 group-hover:text-burgundy transition-colors line-clamp-1">
                    {cat.name}
                  </h3>
                  <p className="text-[10px] text-stone-500 font-medium line-clamp-1">
                    {cat.description || 'مشاهده محصولات'}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-[9px] font-bold text-gold-dark opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    مشاهده
                    <ArrowLeft className="w-2.5 h-2.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== 7. Latest Articles ==================== */}
      {latestArticles.length > 0 && (
        <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <SectionHeader
              badge="کتابخانه یادگیری"
              badgeIcon={BookOpen}
              title="مقالات"
              highlighted="آموزشی"
              description="جدیدترین مقالات درباره گیاهان دارویی، سلامتی و سبک زندگی طبیعی"
              href="/articles"
            />

            <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {latestArticles.map((article) => (
                <Link
                  key={article.id}
                  href={`/articles/${article.id}`}
                  className="group bg-ivory-soft/80 backdrop-blur-xl rounded-[22px] border border-border-soft/70 shadow-[0_6px_24px_-16px_rgba(41,39,39,0.18)] hover:shadow-[0_22px_50px_-24px_rgba(38,63,55,0.38)] hover:border-gold/40 transition-all duration-500 hover:-translate-y-1 overflow-hidden"
                >
                  <div className="relative aspect-[16/10] bg-cream/70 overflow-hidden">
                    {article.image ? (
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-cream via-ivory to-plum-50 flex items-center justify-center">
                        <BookOpen className="w-8 h-8 text-gold/70 group-hover:scale-110 transition-transform" />
                      </div>
                    )}
                  </div>
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center gap-1.5 text-[10px] text-stone-400 font-medium mb-2.5">
                      <Clock className="w-3 h-3 text-gold-dark" />
                      {new Date(article.createdAt).toLocaleDateString('fa-IR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </div>
                    <h3 className="font-bold text-xs sm:text-sm text-charcoal mb-2 line-clamp-2 leading-relaxed group-hover:text-burgundy transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-[10px] sm:text-[11px] text-stone-500 line-clamp-2 leading-relaxed">
                      {article.content}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== 8. Testimonials ==================== */}
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 bg-ivory-soft/80 backdrop-blur-sm border border-gold/30 rounded-full shadow-sm mb-3 sm:mb-4">
              <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-burgundy" />
              <span className="text-[10px] sm:text-[11px] font-bold text-burgundy">
                نظرات شما
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-charcoal mb-2 sm:mb-3">
              مشتریان درباره‌مون چی می‌گن؟
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm max-w-lg mx-auto">
              هزاران نفر با نووان سلامتی‌شون رو بهبود دادن
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="group relative bg-ivory-soft/80 backdrop-blur-xl rounded-[22px] border border-border-soft/70 shadow-[0_6px_24px_-16px_rgba(41,39,39,0.18)] p-5 sm:p-6 transition-all duration-500 hover:shadow-[0_22px_50px_-24px_rgba(86,61,72,0.3)] hover:border-gold/40 hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold/0 to-transparent group-hover:via-gold/60 transition-all duration-500" />
                <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-gold/60 mb-3 sm:mb-4" />

                <p className="text-[11px] sm:text-xs text-stone-600 leading-loose mb-4 sm:mb-5">
                  {t.text}
                </p>

                <div className="flex items-center gap-3 pt-3 sm:pt-4 border-t border-border-soft/60">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 bg-forest rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                    <span className="font-black text-xs sm:text-sm text-gold-soft">
                      {t.name[0]}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-[11px] sm:text-xs text-charcoal line-clamp-1">
                      {t.name}
                    </p>
                    <p className="text-[10px] text-stone-500 font-medium flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5 text-gold-dark" />
                      {t.city}
                    </p>
                  </div>
                  <div className="flex gap-0.5 flex-shrink-0">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-gold text-gold"
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 9. FAQ ==================== */}
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 bg-ivory-soft/80 backdrop-blur-sm border border-gold/30 rounded-full shadow-sm mb-3 sm:mb-4">
              <ChevronDown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-burgundy" />
              <span className="text-[10px] sm:text-[11px] font-bold text-burgundy">
                سوالات متداول
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-charcoal mb-2 sm:mb-3">
              هر چیزی که باید بدونی
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm max-w-lg mx-auto">
              پاسخ سوالات پرتکرار مشتریان
            </p>
          </div>

          <div className="space-y-2.5 sm:space-y-3">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} {...faq} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 10. Final CTA ==================== */}
      <section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-burgundy rounded-[24px] sm:rounded-[28px] md:rounded-[32px] p-6 sm:p-8 md:p-14 overflow-hidden border border-burgundy-dark/50 shadow-[0_34px_80px_-40px_rgba(86,61,72,0.65)]">
            <div className="absolute -top-16 right-0 w-56 sm:w-80 h-56 sm:h-80 bg-gold/[0.14] rounded-full blur-[90px]" />
            <div className="absolute -bottom-20 left-0 w-64 sm:w-96 h-64 sm:h-96 bg-forest/35 rounded-full blur-[100px]" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold/60 to-transparent" />

            <div className="relative text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-ivory/[0.08] border border-gold/35 text-gold-soft px-3 py-1.5 rounded-full text-[10px] sm:text-[11px] font-bold mb-4 sm:mb-5">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                سلامتی، انتخاب هوشمندانه
              </div>
              <h2 className="text-xl sm:text-2xl md:text-4xl font-black text-ivory mb-3 sm:mb-4 leading-tight tracking-tight">
                آماده‌ای سلامتی‌ت رو متحول کنی؟
              </h2>
              <p className="text-ivory/70 text-xs sm:text-sm md:text-base mb-6 sm:mb-8 leading-loose">
                همین امروز شروع کن و تفاوت رو در همون هفته‌ی اول حس کن. تضمین
                کیفیت، ارسال سریع، رضایت شما.
              </p>

              <div className="flex flex-col xs:flex-row gap-2.5 sm:gap-3 justify-center">
                <Link
                  href="/shop"
                  className="group inline-flex items-center justify-center gap-2 min-h-12 bg-ivory hover:bg-gold-soft text-burgundy px-5 sm:px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-300 shadow-[0_14px_30px_-16px_rgba(0,0,0,0.7)] hover:-translate-y-0.5 active:translate-y-0"
                >
                  شروع خرید
                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:-translate-x-0.5 transition-transform" />
                </Link>
                <Link
                  href="/articles"
                  className="inline-flex items-center justify-center gap-2 min-h-12 bg-transparent border border-ivory/30 hover:border-ivory/70 hover:bg-ivory/10 text-ivory px-5 sm:px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-300"
                >
                  مقالات آموزشی
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  )
}
