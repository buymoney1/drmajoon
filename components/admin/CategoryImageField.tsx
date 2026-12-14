'use client'

import { useState } from 'react'
import {
  Image as ImageIcon,
  Link as LinkIcon,
  Check,
  X,
  FolderOpen,
  Sparkles,
} from 'lucide-react'
import MediaPicker from './MediaPicker'

export type MediaItem = {
  id: string
  url: string
  originalName: string
}

export default function CategoryImageField({
  value,
  onChange,
  media,
  onUploaded,
}: {
  value: string
  onChange: (url: string) => void
  media: MediaItem[]
  onUploaded?: (item: MediaItem) => void
}) {
  const [mode, setMode] = useState<'picker' | 'url'>('picker')
  const [isPickerOpen, setIsPickerOpen] = useState(false)

  return (
    <div>
      <label className="block text-[11px] font-bold text-stone-600 mb-2">
        تصویر دسته‌بندی{' '}
        <span className="text-stone-400 font-medium">(اختیاری)</span>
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
                ? `${media.length.toLocaleString('fa-IR')} تصویر موجود — برای انتخاب یا آپلود کلیک کنید`
                : 'هنوز تصویری آپلود نشده است — از داخل کتابخانه آپلود کنید'}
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
      <input type="hidden" name="image" value={value} />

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
            className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-ivory-soft/90 backdrop-blur-md flex items-center justify-center text-burgundy hover:bg-ivory-soft transition-all shadow-sm"
            title="حذف تصویر"
            aria-label="حذف تصویر"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="flex items-center gap-2 mt-3 text-[10px] text-stone-400 font-medium">
        <Sparkles className="w-3 h-3 text-[#B69A70] flex-shrink-0" />
        <span>
          {mode === 'picker'
            ? 'از کتابخانه انتخاب کنید یا اگر تصویر موردنظر نبود، همان‌جا آپلود کنید'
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
