'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import {
  ArrowRight,
  Save,
  Image as ImageIcon,
  Package,
  AlertCircle,
  Loader2,
  Sparkles,
  Link as LinkIcon,
  Check,
  X,
  FolderOpen,
} from 'lucide-react'
import { updateProduct } from '@/app/actions/product'
import MediaPicker from '@/components/admin/MediaPicker'

// ==================== Types ====================
type Category = {
  id: string
  name: string
  slug: string
  isActive: boolean
}

type Media = {
  id: string
  url: string
  originalName: string
}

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

// ==================== Image Field ====================
function ImageField({
  value,
  onChange,
  media,
  onUploaded,
}: {
  value: string
  onChange: (url: string) => void
  media: Media[]
  onUploaded?: (item: Media) => void
}) {
  const [mode, setMode] = useState<'picker' | 'url'>('picker')
  const [isPickerOpen, setIsPickerOpen] = useState(false)

  return (
    <div>
      <label className="block text-[11px] font-bold text-stone-600 mb-2">
        تصویر محصول <span className="text-burgundy">*</span>
      </label>

      {/* Mode Toggle */}
      <div className="flex items-center gap-2 mb-3">
        <div className="inline-flex bg-cream/70 p-1 rounded-full">
          <button
            type="button"
            onClick={() => setMode('picker')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold transition-all ${
              mode === 'picker'
                ? 'bg-ivory-soft text-forest shadow-sm'
                : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            <ImageIcon className="w-3 h-3" />
            کتابخانه
          </button>
          <button
            type="button"
            onClick={() => setMode('url')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold transition-all ${
              mode === 'url'
                ? 'bg-ivory-soft text-forest shadow-sm'
                : 'text-stone-500 hover:text-stone-700'
            }`}
          >
            <LinkIcon className="w-3 h-3" />
            لینک دستی
          </button>
        </div>
      </div>

      {/* Picker Mode */}
      {mode === 'picker' && (
        <button
          type="button"
          onClick={() => setIsPickerOpen(true)}
          className="group w-full flex items-center gap-3 p-3.5 bg-cream/45 hover:bg-emerald-50/60 rounded-2xl transition-all active:scale-[0.99] text-right"
        >
          <div className="w-11 h-11 bg-cream/70 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105 shadow-sm">
            <FolderOpen className="w-5 h-5 text-forest" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-xs text-charcoal mb-0.5 group-hover:text-forest transition-colors">
              انتخاب از کتابخانه رسانه
            </p>
            <p className="text-[10px] text-stone-400 font-medium">
              {media.length > 0
                ? `${media.length.toLocaleString('fa-IR')} تصویر موجود — کلیک کنید`
                : 'هنوز تصویری آپلود نشده است'}
            </p>
          </div>
          {value && (
            <div className="flex items-center gap-1 text-[10px] font-bold text-forest bg-ivory-soft px-2.5 py-1.5 rounded-full shadow-sm flex-shrink-0">
              <Check className="w-3 h-3" strokeWidth={3} />
              انتخاب شده
            </div>
          )}
        </button>
      )}

      {/* URL Mode */}
      {mode === 'url' && (
        <div className="relative">
          <LinkIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-300 pointer-events-none" />
          <input
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="w-full h-11 pr-10 pl-10 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 transition-all focus:bg-ivory-soft focus:shadow-sm font-mono"
            dir="ltr"
          />
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-burgundy transition-colors"
              aria-label="پاک کردن"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      {/* Hidden Input */}
      <input type="hidden" name="image" value={value} required />

      {/* Preview */}
      {value && (
        <div className="mt-4 relative w-full h-48 sm:h-56 rounded-[20px] overflow-hidden bg-cream/70 shadow-sm group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="پیش‌نمایش"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              ;(e.target as HTMLImageElement).style.display = 'none'
            }}
          />
          <button
            type="button"
            onClick={() => onChange('')}
            className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-ivory-soft/90 backdrop-blur-md flex items-center justify-center text-burgundy hover:bg-ivory-soft transition-all shadow-sm"
            title="حذف تصویر"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="flex items-center gap-2 mt-3 text-[10px] text-stone-400 font-medium">
        <Sparkles className="w-3 h-3 text-[#B69A70]" />
        <span>
          {mode === 'picker'
            ? 'برای انتخاب تصویر، دکمه بالا را بزنید'
            : 'آدرس کامل تصویر را وارد کنید یا به حالت «کتابخانه» برگردید'}
        </span>
      </div>

      {/* Picker Modal */}
      {isPickerOpen && (
        <MediaPicker
          media={media}
          selectedUrl={value}
          onUploaded={onUploaded}
          onSelect={(url) => {
            onChange(url)
            setIsPickerOpen(false)
          }}
          onClose={() => setIsPickerOpen(false)}
        />
      )}
    </div>
  )
}

// ==================== Main ====================
export default function EditProductForm({
  product,
  categories,
  media = [],
}: {
  product: any
  categories: Category[]
  media?: Media[]
}) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [imageUrl, setImageUrl] = useState(product.image || '')
  const [mediaList, setMediaList] = useState<Media[]>(media)

  function addUploadedMedia(item: Media) {
    setMediaList((prev) =>
      prev.some((m) => m.id === item.id) ? prev : [item, ...prev]
    )
  }

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true)
    try {
      const result = await updateProduct(product.id, formData)

      if (result?.error) {
        toast.error(result.error)
        setIsSubmitting(false)
        return
      }

      // ✅ موفق — پیام و هدایت
      toast.success('محصول با موفقیت ویرایش شد')
      router.push('/admin/products')
      router.refresh()
    } catch (error: any) {
      // اگه redirect از سرور بود → نادیده بگیر
      if (error?.digest?.startsWith('NEXT_REDIRECT')) return

      console.error('updateProduct error:', error)
      toast.error('خطا در ویرایش محصول')
      setIsSubmitting(false)
    }
  }

  return (
    <div dir="rtl" className="max-w-3xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6 sm:mb-8">
        <Link
          href="/admin/products"
          className="w-9 h-9 rounded-full bg-ivory-soft/70 backdrop-blur-sm flex items-center justify-center text-stone-500 hover:text-forest hover:bg-ivory-soft transition-all shadow-sm"
          title="بازگشت"
        >
          <ArrowRight className="w-4 h-4" />
        </Link>

        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="relative flex-shrink-0">
            <div className="w-11 h-11 bg-emerald-50 rounded-2xl flex items-center justify-center shadow-sm">
              <Package className="w-5 h-5 text-forest" />
            </div>
            <DecorativeCircle
              size={20}
              className="absolute -top-1.5 -right-2 text-[#B69A70]/60"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-black text-charcoal">
              ویرایش محصول
            </h1>
            <p className="text-[11px] sm:text-xs text-stone-400 font-medium line-clamp-1">
              {product.name}
            </p>
          </div>
        </div>
      </div>

      <form action={handleSubmit} className="space-y-4 sm:space-y-5">
        {/* Main Info */}
        <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6 space-y-5">
          <h2 className="font-black text-sm text-charcoal pb-3 border-b border-border-soft/60 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B69A70]" />
            اطلاعات اصلی
          </h2>

          <div>
            <label className="block text-[11px] font-bold text-stone-600 mb-2">
              نام محصول <span className="text-burgundy">*</span>
            </label>
            <input
              name="name"
              type="text"
              required
              defaultValue={product.name}
              className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 transition-all focus:bg-ivory-soft focus:shadow-sm"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-600 mb-2">
              توضیحات
            </label>
            <textarea
              name="description"
              rows={4}
              defaultValue={product.description}
              className="w-full px-4 py-3 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 transition-all focus:bg-ivory-soft focus:shadow-sm resize-none leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="block text-[11px] font-bold text-stone-600 mb-2">
                قیمت (تومان) <span className="text-burgundy">*</span>
              </label>
              <input
                name="price"
                type="number"
                required
                min={0}
                defaultValue={product.price}
                className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none text-stone-700 transition-all focus:bg-ivory-soft focus:shadow-sm font-mono tracking-wider"
                dir="ltr"
              />
              <div className="flex items-start gap-1.5 mt-2 text-[10px] text-amber-700 bg-amber-50/70 rounded-xl p-2.5">
                <Sparkles className="w-3 h-3 text-[#B69A70] flex-shrink-0 mt-0.5" />
                <span className="font-medium leading-relaxed">
                  قیمت را برای <b>۱ کیلوگرم</b> وارد کنید. قیمت نهایی بر اساس
                  وزن انتخابی کاربر محاسبه می‌شود.
                </span>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-600 mb-2">
                دسته‌بندی <span className="text-burgundy">*</span>
              </label>
              <select
                name="category"
                required
                defaultValue={product.category}
                className="w-full h-11 px-4 bg-cream/45 rounded-2xl text-xs outline-none text-stone-700 transition-all focus:bg-ivory-soft focus:shadow-sm cursor-pointer appearance-none"
              >
                <option value="">انتخاب کنید...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>

              {categories.length === 0 && (
                <div className="flex items-start gap-2 mt-2 text-[10px] text-amber-700 bg-amber-50/70 rounded-xl p-2.5">
                  <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                  <span className="font-medium">
                    هنوز دسته‌بندی‌ای ثبت نشده.{' '}
                    <Link
                      href="/admin/categories/new"
                      className="underline font-bold"
                    >
                      افزودن دسته‌بندی جدید
                    </Link>
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6">
          <h2 className="font-black text-sm text-charcoal pb-3 border-b border-border-soft/60 mb-5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B69A70]" />
            تصویر محصول
          </h2>

          <ImageField
            value={imageUrl}
            onChange={setImageUrl}
            media={mediaList}
            onUploaded={addUploadedMedia}
          />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={isSubmitting || !imageUrl}
            className="group relative inline-flex items-center gap-2 overflow-hidden text-ivory px-6 py-3 rounded-full text-xs font-bold transition-all active:scale-[0.98] bg-forest hover:bg-burgundy shadow-[0_8px_20px_-8px_rgba(38,63,55,0.6)] hover:shadow-[0_10px_25px_-8px_rgba(38,63,55,0.7)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin relative z-10" />
                <span className="relative z-10">در حال ذخیره...</span>
              </>
            ) : (
              <>
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
                <Save className="w-4 h-4 relative z-10" />
                <span className="relative z-10">ذخیره تغییرات</span>
              </>
            )}
          </button>

          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-bold text-stone-500 hover:text-stone-700 hover:bg-cream/70 transition-colors"
          >
            انصراف
          </Link>
        </div>
      </form>
    </div>
  )
}