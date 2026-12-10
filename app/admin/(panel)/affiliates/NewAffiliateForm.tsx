'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { UserPlus, Loader2 } from 'lucide-react'
import { createAffiliate } from '@/app/actions/affiliate'

export default function NewAffiliateForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    const res = await createAffiliate(formData)

    if (res?.error) {
      toast.error(res.error)
      setIsSubmitting(false)
      return
    }

    toast.success('همکار جدید ساخته شد — لینک در جدول آماده کپی است')
    const form = document.getElementById('new-affiliate-form') as HTMLFormElement | null
    form?.reset()
    setIsSubmitting(false)
    router.refresh()
  }

  return (
    <form
      id="new-affiliate-form"
      action={handleSubmit}
      className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6"
    >
      <div className="flex items-center gap-2 mb-5">
        <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center">
          <UserPlus className="w-4 h-4 text-forest" />
        </div>
        <div>
          <h2 className="font-black text-sm text-charcoal">افزودن همکار جدید</h2>
          <p className="text-[10px] text-stone-400 font-medium">
            برای هر فرد یک نام کاربری و رمز عبور بسازید تا وارد پنل خودش شود
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            نام و نام خانوادگی <span className="text-burgundy">*</span>
          </label>
          <input
            name="name"
            required
            placeholder="مثلاً: سارا احمدی"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            نام کاربری <span className="text-burgundy">*</span>
          </label>
          <input
            name="username"
            required
            placeholder="sara"
            dir="ltr"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            رمز عبور <span className="text-burgundy">*</span>
          </label>
          <input
            name="password"
            required
            minLength={6}
            placeholder="حداقل ۶ کاراکتر"
            dir="ltr"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            شماره تماس
          </label>
          <input
            name="phone"
            placeholder="اختیاری"
            dir="ltr"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm font-mono"
          />
        </div>

        <div>
          <label className="block text-[11px] font-bold text-stone-600 mb-1.5">
            کد لینک
          </label>
          <input
            name="code"
            placeholder="اختیاری — خودکار ساخته می‌شود"
            dir="ltr"
            className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm font-mono"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 bg-forest hover:bg-burgundy text-ivory py-3 rounded-2xl text-xs font-bold transition-colors active:scale-[0.98] disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                در حال ساخت...
              </>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                ساخت همکار
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  )
}
