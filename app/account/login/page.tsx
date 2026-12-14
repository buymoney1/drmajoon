'use client'

import { useState } from 'react'
import Link from 'next/link'
import { toast } from 'sonner'
import { Leaf, Lock, User, Loader2, LogIn } from 'lucide-react'
import { loginCustomer } from '@/app/actions/customer'

export default function AccountLogin() {
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(formData: FormData) {
    setError('')
    setIsSubmitting(true)
    const res = await loginCustomer(formData)
    if (res?.error) {
      setError(res.error)
      toast.error(res.error)
      setIsSubmitting(false)
    }
  }

  return (
    <div
      dir="rtl"
      className="min-h-[70vh] flex items-center justify-center bg-ivory px-4 py-8 sm:py-12 relative overflow-hidden selection:bg-burgundy/20"
    >
      <div className="fixed top-0 right-0 w-[60%] h-[60%] bg-forest/[0.045] rounded-full blur-[150px] pointer-events-none -translate-y-1/4 translate-x-1/4" />
      <div className="fixed bottom-0 left-0 w-[50%] h-[50%] bg-burgundy/[0.035] rounded-full blur-[130px] pointer-events-none translate-y-1/4 -translate-x-1/4" />

      <div className="relative bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] sm:rounded-[28px] border border-border-soft/60 shadow-[0_18px_50px_-34px_rgba(41,39,39,0.3)] w-full max-w-md p-5 xs:p-6 sm:p-8 z-10">
        <div className="text-center mb-7">
          <div className="w-16 h-16 bg-cream/70 rounded-2xl flex items-center justify-center mx-auto shadow-sm mb-4">
            <Leaf className="w-7 h-7 text-forest" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-charcoal mb-1">
            ورود به حساب کاربری
          </h1>
          <p className="text-[11px] text-stone-400 font-medium">
            مشاهده سفارش‌ها و اطلاعات پروفایل شما
          </p>
        </div>

        <form action={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold text-stone-600 mb-2">
              نام کاربری یا شماره تلفن
            </label>
            <div className="relative">
              <User className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-300 pointer-events-none" />
              <input
                name="identifier"
                type="text"
                required
                className="w-full h-11 pr-10 pl-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 transition-all focus:bg-ivory-soft focus:shadow-sm"
                dir="ltr"
                placeholder="username - 09xxxxxxxxx"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-600 mb-2">
              رمز عبور
            </label>
            <div className="relative">
              <Lock className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-300 pointer-events-none" />
              <input
                name="password"
                type="password"
                required
                className="w-full h-11 pr-10 pl-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 transition-all focus:bg-ivory-soft focus:shadow-sm"
                dir="ltr"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && (
            <div role="alert" className="bg-plum-50 text-burgundy text-[11px] font-bold p-3 rounded-2xl text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full min-h-12 text-ivory py-3.5 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] bg-forest hover:bg-burgundy shadow-[0_8px_20px_-8px_rgba(38,63,55,0.6)] disabled:opacity-70 mt-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                در حال ورود...
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                ورود
              </>
            )}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-border-soft/60 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <Link
            href="/account/register"
            className="text-[11px] font-bold text-forest hover:text-burgundy transition-colors"
          >
            حساب ندارید؟ ثبت‌نام کنید
          </Link>
          <Link
            href="/"
            className="text-[11px] font-bold text-stone-500 hover:text-forest transition-colors"
          >
            بازگشت به فروشگاه
          </Link>
        </div>
      </div>
    </div>
  )
}
