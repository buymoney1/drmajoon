'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { ArrowRight, Save, Loader2 } from 'lucide-react'
import { updateAffiliate } from '@/app/actions/affiliate'

type AffiliateProps = {
  id: string
  name: string
  username: string
  phone: string | null
  code: string
}

export default function EditAffiliateForm({ affiliate }: { affiliate: AffiliateProps }) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    const res = await updateAffiliate(affiliate.id, formData)
    if (res?.error) {
      toast.error(res.error)
      setIsSubmitting(false)
      return
    }
    toast.success('اطلاعات همکار به‌روزرسانی شد')
    setIsSubmitting(false)
    router.refresh()
  }

  return (
    <form
      action={handleSubmit}
      className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6"
    >
      <h2 className="font-black text-sm text-charcoal pb-3 border-b border-border-soft/60 mb-5 flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#B69A70]" />
        اطلاعات همکار
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            نام و نام خانوادگی
          </label>
          <input
            name="name"
            required
            defaultValue={affiliate.name}
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none text-stone-700 focus:bg-ivory-soft focus:shadow-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            نام کاربری
          </label>
          <input
            name="username"
            required
            defaultValue={affiliate.username}
            dir="ltr"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none text-stone-700 focus:bg-ivory-soft focus:shadow-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            کد لینک
          </label>
          <input
            name="code"
            defaultValue={affiliate.code}
            dir="ltr"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none text-stone-700 focus:bg-ivory-soft focus:shadow-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            شماره تماس
          </label>
          <input
            name="phone"
            defaultValue={affiliate.phone || ''}
            dir="ltr"
            placeholder="اختیاری"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm font-mono"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            رمز عبور جدید
          </label>
          <input
            name="password"
            type="password"
            minLength={6}
            placeholder="برای تغییر رمز پر کنید — خالی بگذارید تا تغییر نکند"
            dir="ltr"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 mt-5">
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
              <Save className="w-4 h-4" />
              ذخیره تغییرات
            </>
          )}
        </button>

        <Link
          href="/admin/affiliates"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-stone-500 hover:text-stone-700 hover:bg-cream/70 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          بازگشت
        </Link>
      </div>
    </form>
  )
}
