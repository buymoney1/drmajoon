'use client'

import { useState } from 'react'
import { Image as ImageIcon, Check, Star, Plus, Upload, Link as LinkIcon, Trash2 } from 'lucide-react'
import MediaPicker from '@/components/admin/MediaPicker'

type Media = {
  id: string
  url: string
  originalName: string
}

export default function ProductImagesField({
  images,
  onChange,
  media,
  onUploaded,
}: {
  images: string[]
  onChange: (images: string[]) => void
  media: Media[]
  onUploaded?: (item: Media) => void
}) {
  const [isPickerOpen, setIsPickerOpen] = useState(false)
  const [showUrlInput, setShowUrlInput] = useState(false)
  const [urlValue, setUrlValue] = useState('')

  function addImages(urls: string[]) {
    const next = [...images]
    for (const url of urls) {
      const clean = url.trim()
      if (clean && !next.includes(clean)) next.push(clean)
    }
    onChange(next)
  }

  function removeImage(index: number) {
    onChange(images.filter((_, i) => i !== index))
  }

  function setMainImage(index: number) {
    if (index === 0) return
    const next = [...images]
    const [picked] = next.splice(index, 1)
    onChange([picked, ...next])
  }

  function handleAddUrl() {
    if (!urlValue.trim()) return
    addImages([urlValue])
    setUrlValue('')
    setShowUrlInput(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-2 mb-2">
        <label className="block text-[11px] font-bold text-stone-600">
          تصاویر محصول <span className="text-burgundy">*</span>
        </label>
        {images.length > 0 && (
          <span className="text-[10px] font-bold text-stone-400">
            {images.length.toLocaleString('fa-IR')} تصویر
          </span>
        )}
      </div>

      <p className="text-[10px] text-stone-400 font-medium mb-3">
        می‌توانید چند تصویر اضافه کنید. اولین تصویر به عنوان تصویر اصلی محصول نمایش داده می‌شود.
      </p>

      {images.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
          {images.map((url, index) => (
            <div
              key={`${url}-${index}`}
              className={`group relative aspect-square rounded-2xl overflow-hidden bg-cream/70 shadow-sm border-2 transition-all ${
                index === 0 ? 'border-gold/70' : 'border-transparent'
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`تصویر ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {index === 0 && (
                <span className="absolute top-2 right-2 inline-flex items-center gap-1 bg-forest text-ivory text-[9px] font-bold px-2 py-1 rounded-full shadow-sm">
                  <Star className="w-2.5 h-2.5 fill-gold-soft text-gold-soft" />
                  تصویر اصلی
                </span>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-0 sm:group-hover:opacity-100 transition-opacity pointer-events-none" />

              {/* حذف تصویر — همیشه نمایان (به‌خصوص موبایل) */}
              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute top-2 left-2 z-10 w-8 h-8 rounded-full bg-burgundy hover:bg-burgundy-dark active:scale-90 text-ivory flex items-center justify-center transition-all shadow-lg shadow-black/25"
                title="حذف تصویر"
                aria-label="حذف تصویر"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>

              {/* تعیین به عنوان تصویر اصلی */}
              {index !== 0 && (
                <button
                  type="button"
                  onClick={() => setMainImage(index)}
                  className="absolute bottom-2 left-2 z-10 inline-flex items-center gap-1 h-8 px-2.5 rounded-full bg-ivory-soft/95 hover:bg-ivory text-forest text-[9px] font-bold shadow-md transition-all active:scale-95 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                  title="تعیین به عنوان تصویر اصلی"
                >
                  <Check className="w-3 h-3" strokeWidth={3} />
                  اصلی
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="mb-3 rounded-2xl border-2 border-dashed border-border-soft/70 bg-cream/30 py-8 text-center">
          <div className="w-12 h-12 bg-cream/80 rounded-2xl flex items-center justify-center mx-auto mb-2">
            <ImageIcon className="w-5 h-5 text-stone-300" />
          </div>
          <p className="text-[11px] font-bold text-stone-500">هنوز تصویری اضافه نشده است</p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setIsPickerOpen(true)}
          className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-full bg-forest hover:bg-burgundy text-ivory text-[11px] font-bold transition-all active:scale-95"
        >
          <Upload className="w-3.5 h-3.5" />
          افزودن از کتابخانه / آپلود
        </button>
        <button
          type="button"
          onClick={() => setShowUrlInput((v) => !v)}
          className="inline-flex items-center gap-1.5 min-h-10 px-4 rounded-full bg-cream/70 hover:bg-cream text-stone-600 text-[11px] font-bold transition-all active:scale-95"
        >
          <LinkIcon className="w-3.5 h-3.5" />
          افزودن با لینک
        </button>
      </div>

      {showUrlInput && (
        <div className="mt-3 flex items-center gap-2">
          <div className="relative flex-1">
            <LinkIcon className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-300 pointer-events-none" />
            <input
              type="url"
              value={urlValue}
              onChange={(e) => setUrlValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddUrl()
                }
              }}
              placeholder="https://example.com/image.jpg"
              className="w-full h-10 pr-10 pl-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 focus:bg-ivory-soft focus:shadow-sm font-mono"
              dir="ltr"
            />
          </div>
          <button
            type="button"
            onClick={handleAddUrl}
            disabled={!urlValue.trim()}
            className="inline-flex items-center justify-center gap-1 min-h-10 px-4 rounded-full bg-forest text-ivory text-[11px] font-bold transition-all active:scale-95 disabled:opacity-50"
          >
            <Plus className="w-3.5 h-3.5" />
            افزودن
          </button>
        </div>
      )}

      {isPickerOpen && (
        <MediaPicker
          media={media}
          onUploaded={onUploaded}
          multiSelect
          onSelectMultiple={(urls) => addImages(urls)}
          onSelect={() => {}}
          onClose={() => setIsPickerOpen(false)}
        />
      )}
    </div>
  )
}
