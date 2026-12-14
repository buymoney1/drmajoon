import Link from 'next/link'
import { XCircle, RotateCcw, Home } from 'lucide-react'

export default function CheckoutFailedPage() {
  return (
    <div dir="rtl" className="min-h-[70vh] flex items-center justify-center px-4 py-10">
      <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] sm:rounded-[28px] border border-border-soft/60 shadow-[0_18px_50px_-34px_rgba(41,39,39,0.3)] max-w-md w-full p-6 xs:p-8 text-center">
        <div className="w-20 h-20 bg-plum-50 rounded-3xl flex items-center justify-center mx-auto mb-5">
          <XCircle className="w-10 h-10 text-burgundy" />
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-charcoal mb-2">
          پرداخت ناموفق بود
        </h1>
        <p className="text-xs text-stone-500 font-medium leading-relaxed mb-6">
          متأسفانه پرداخت شما انجام نشد. اگر مبلغی از حساب شما کسر شده باشد، حداکثر
          تا ۷۲ ساعت به‌صورت خودکار بازگشت داده می‌شود.
        </p>
        <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-2.5 justify-center">
          <Link
            href="/cart"
            className="inline-flex items-center justify-center gap-2 min-h-12 bg-forest hover:bg-burgundy text-ivory px-5 py-3 rounded-full text-sm font-bold transition-colors active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            تلاش مجدد
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 min-h-12 bg-cream/60 hover:bg-cream text-stone-600 px-5 py-3 rounded-full text-sm font-bold transition-colors"
          >
            <Home className="w-4 h-4" />
            صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  )
}
