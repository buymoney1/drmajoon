import Link from 'next/link'
import { CheckCircle2, ShoppingBag, Home } from 'lucide-react'

export default function CheckoutSuccessPage() {
  return (
    <div dir="rtl" className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[28px] shadow-[0_18px_50px_-34px_rgba(41,39,39,0.3)] max-w-md w-full p-8 text-center">
        <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-10 h-10 text-forest" />
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-charcoal mb-2">
          پرداخت با موفقیت انجام شد
        </h1>
        <p className="text-xs text-stone-500 font-medium leading-relaxed mb-6">
          از خرید شما سپاسگزاریم. سفارش شما ثبت شده و در اسرع وقت پیگیری می‌شود.
        </p>
        <div className="flex items-center gap-2 justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-forest hover:bg-burgundy text-ivory px-5 py-3 rounded-full text-xs font-bold transition-colors active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            ادامه خرید
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-cream/60 hover:bg-cream text-stone-600 px-5 py-3 rounded-full text-xs font-bold transition-colors"
          >
            <Home className="w-4 h-4" />
            صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  )
}
