'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { KeyRound, Loader2, Save, ShieldCheck, ShieldX } from 'lucide-react'
import { setCustomerCredentials, setCustomerAccountStatus } from '@/app/actions/customer'

type Props = {
  customerId: string
  username: string | null
  hasPassword: boolean
  isActive: boolean
}

export default function SetCredentialsForm({
  customerId,
  username,
  hasPassword,
  isActive,
}: Props) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isToggling, setIsToggling] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    const res = await setCustomerCredentials(customerId, formData)
    if (res?.error) {
      toast.error(res.error)
      setIsSubmitting(false)
      return
    }
    toast.success('حساب کاربری مشتری ذخیره شد')
    setIsSubmitting(false)
    router.refresh()
  }

  async function toggleActive() {
    setIsToggling(true)
    const res = await setCustomerAccountStatus(customerId, !isActive)
    if (res?.error) toast.error(res.error)
    setIsToggling(false)
    router.refresh()
  }

  return (
    <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5">
      <div className="flex items-center justify-between pb-3 border-b border-border-soft/60 mb-4">
        <h2 className="font-black text-sm text-charcoal flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B69A70]" />
          حساب کاربری جهت ورود مشتری
        </h2>

        {hasPassword && (
          <button
            type="button"
            onClick={toggleActive}
            disabled={isToggling}
            className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full transition-colors disabled:opacity-60 ${
              isActive
                ? 'bg-emerald-50 text-forest hover:bg-emerald-100'
                : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
            }`}
          >
            {isActive ? (
              <>
                <ShieldCheck className="w-3 h-3" />
                فعال
              </>
            ) : (
              <>
                <ShieldX className="w-3 h-3" />
                غیرفعال
              </>
            )}
          </button>
        )}
      </div>

      <p className="text-[10px] text-stone-400 font-medium mb-4 leading-relaxed">
        با ساخت نام کاربری و رمز عبور، مشتری می‌تواند وارد{' '}
        <span dir="ltr" className="font-mono text-stone-500">
          /account/login
        </span>{' '}
        شود و سفارش‌ها و پروفایل خود را ببیند.
      </p>

      <form action={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            نام کاربری
          </label>
          <input
            name="username"
            required
            defaultValue={username || ''}
            placeholder="مثلاً: ali"
            dir="ltr"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            رمز عبور {hasPassword ? '(برای تغییر پر کنید)' : ''}
          </label>
          <input
            name="password"
            type="password"
            minLength={6}
            placeholder={hasPassword ? 'خالی = بدون تغییر' : 'حداقل ۶ کاراکتر'}
            dir="ltr"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 bg-forest hover:bg-burgundy text-ivory px-6 py-3 rounded-full text-xs font-bold transition-colors active:scale-[0.98] disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                در حال ذخیره...
              </>
            ) : (
              <>
                {hasPassword ? (
                  <Save className="w-4 h-4" />
                ) : (
                  <KeyRound className="w-4 h-4" />
                )}
                {hasPassword ? 'ذخیره تغییرات' : 'ساخت حساب کاربری'}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}
