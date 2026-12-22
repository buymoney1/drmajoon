'use client'

import { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import Image from 'next/image'
import { toast } from 'sonner'
import {
  Image as ImageIcon,
  X,
  Check,
  Search,
  Sparkles,
  Upload,
  Loader2,
} from 'lucide-react'
import { uploadMedia } from '@/app/actions/media'

// ==================== Types ====================
type Media = {
  id: string
  url: string
  originalName: string
}

// ==================== Decorative SVG ====================
function DecorativeCircle({
  className = '',
  size = 20,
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

// ==================== Main ====================
export default function MediaPicker({
  media,
  onSelect,
  onClose,
  selectedUrl,
  onUploaded,
  multiSelect = false,
  onSelectMultiple,
}: {
  media: Media[]
  onSelect: (url: string) => void
  onClose: () => void
  selectedUrl?: string
  onUploaded?: (item: Media) => void
  multiSelect?: boolean
  onSelectMultiple?: (urls: string[]) => void
}) {
  const [search, setSearch] = useState('')
  const [pickedUrls, setPickedUrls] = useState<string[]>([])
  const [items, setItems] = useState<Media[]>(media)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isDragOver, setIsDragOver] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleEsc)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const filtered = items.filter((m) =>
    m.originalName.toLowerCase().includes(search.toLowerCase())
  )

  // ===== Upload directly from the picker =====
  async function handleUpload(files: FileList | null) {
    if (!files || files.length === 0) return

    setIsUploading(true)
    setUploadProgress(0)

    const added: Media[] = []
    let firstUrl: string | null = null
    let errorCount = 0

    for (let i = 0; i < files.length; i++) {
      const formData = new FormData()
      formData.append('file', files[i])
      formData.append('alt', '')

      try {
        const result = await uploadMedia(formData)
        if (result.success && result.media) {
          const item: Media = {
            id: result.media.id,
            url: result.media.url,
            originalName: result.media.originalName,
          }
          added.push(item)
          onUploaded?.(item)
          if (!firstUrl) firstUrl = item.url
        } else {
          errorCount++
          toast.error(result.error || 'خطا در آپلود')
        }
      } catch {
        errorCount++
      }

      setUploadProgress(Math.round(((i + 1) / files.length) * 100))
    }

    if (added.length > 0) {
      setItems((prev) => [...added, ...prev])
      setSearch('')
      toast.success(
        `${added.length.toLocaleString('fa-IR')} تصویر با موفقیت آپلود شد`
      )
    }
    if (errorCount > 0) {
      toast.error(
        `${errorCount.toLocaleString('fa-IR')} تصویر آپلود نشد`
      )
    }

    setIsUploading(false)
    setUploadProgress(0)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }

    // Select the first uploaded image right away so it can be used
    if (multiSelect) {
      if (added.length > 0) {
        setPickedUrls((prev) =>
          Array.from(new Set([...prev, ...added.map((a) => a.url)]))
        )
      }
    } else if (firstUrl) {
      onSelect(firstUrl)
    }
  }

  function openFileDialog() {
    if (!isUploading) fileInputRef.current?.click()
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
    handleUpload(e.dataTransfer.files)
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    if (!isUploading) setIsDragOver(true)
  }

  function handleDragLeave(e: React.DragEvent) {
    e.preventDefault()
    e.stopPropagation()
    setIsDragOver(false)
  }

  if (typeof document === 'undefined') return null

  const modalContent = (
    <div
      className="fixed inset-0 z-[9999] bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-fade"
      onClick={onClose}
      dir="rtl"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="کتابخانه رسانه"
        className="bg-ivory-soft rounded-[20px] sm:rounded-[24px] shadow-2xl shadow-black/20 max-w-4xl w-full max-h-[85dvh] overflow-hidden flex flex-col animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
          multiple
          onChange={(e) => handleUpload(e.target.files)}
          className="hidden"
        />

        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-border-soft/60 flex items-center justify-between gap-3 bg-ivory-soft">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 bg-emerald-50 rounded-2xl flex items-center justify-center shadow-sm">
                <ImageIcon className="w-4 h-4 text-forest" />
              </div>
              <DecorativeCircle
                size={16}
                className="absolute -top-1 -right-1.5 text-[#B69A70]/60"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-black text-sm text-charcoal">
                کتابخانه رسانه
              </h3>
              <p className="text-[10px] text-stone-400 font-medium mt-0.5">
                {items.length.toLocaleString('fa-IR')} تصویر موجود
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={openFileDialog}
              disabled={isUploading}
              className="inline-flex items-center justify-center gap-1.5 min-h-10 px-3 sm:px-3.5 rounded-full bg-forest hover:bg-burgundy text-ivory text-[10px] sm:text-[11px] font-bold transition-all active:scale-95 disabled:opacity-60"
            >
              {isUploading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span className="hidden xs:inline">
                {isUploading ? 'در حال آپلود' : 'آپلود تصویر'}
              </span>
              <span className="xs:hidden">{isUploading ? '...' : 'آپلود'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-cream/50 hover:bg-cream/70 flex items-center justify-center text-stone-500 transition-colors active:scale-95"
              aria-label="بستن"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Upload progress */}
        {isUploading && (
          <div className="px-4 sm:px-5 pt-3">
            <div className="flex items-center justify-between gap-2 text-[10px] font-bold text-forest mb-1.5">
              <span className="inline-flex items-center gap-1.5">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                در حال آپلود تصویر...
              </span>
              <span className="font-mono">
                {uploadProgress.toLocaleString('fa-IR')}٪
              </span>
            </div>
            <div className="w-full h-1.5 bg-cream/70 rounded-full overflow-hidden">
              <div
                className="h-full bg-forest transition-all duration-300 rounded-full"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Search */}
        {items.length > 0 && (
          <div className="px-4 sm:px-5 pt-4">
            <div className="relative">
              <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 pointer-events-none" />
              <input
                type="text"
                placeholder="جستجو در نام فایل..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-10 pr-10 pl-4 bg-cream/45 rounded-2xl text-xs outline-none placeholder:text-stone-300 text-stone-700 transition-all focus:bg-ivory-soft focus:shadow-sm"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-burgundy transition-colors"
                  aria-label="پاک کردن جستجو"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Content */}
        <div
          className={`flex-1 min-h-0 overflow-y-auto slim-scrollbar p-4 sm:p-5 transition-colors ${
            isDragOver ? 'bg-emerald-50/50' : ''
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          {items.length === 0 ? (
            <button
              type="button"
              onClick={openFileDialog}
              disabled={isUploading}
              className="group w-full text-center py-12 sm:py-16 rounded-2xl border-2 border-dashed border-border-soft/70 hover:border-forest/40 hover:bg-emerald-50/40 transition-all disabled:opacity-60"
            >
              <div className="w-16 h-16 bg-cream/70 group-hover:bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors">
                <Upload className="w-6 h-6 text-forest" />
              </div>
              <p className="text-xs font-bold text-charcoal mb-1">
                هنوز تصویری آپلود نشده است
              </p>
              <p className="text-[10px] text-stone-400 font-medium">
                برای آپلود، کلیک کنید یا تصویر را همین‌جا رها کنید
              </p>
            </button>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 sm:py-16">
              <div className="w-16 h-16 bg-cream/70 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-stone-300" />
              </div>
              <p className="text-xs text-stone-400 font-medium mb-4">
                تصویری با این نام پیدا نشد
              </p>
              <button
                type="button"
                onClick={openFileDialog}
                disabled={isUploading}
                className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 rounded-full bg-forest hover:bg-burgundy text-ivory text-[11px] font-bold transition-all active:scale-95 disabled:opacity-60"
              >
                {isUploading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Upload className="w-3.5 h-3.5" />
                )}
                آپلود تصویر جدید
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 xs:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {/* Upload tile */}
              <button
                type="button"
                onClick={openFileDialog}
                disabled={isUploading}
                className="group aspect-square rounded-2xl border-2 border-dashed border-border-soft/80 hover:border-forest/50 hover:bg-emerald-50/50 flex flex-col items-center justify-center gap-1.5 text-stone-400 hover:text-forest transition-all disabled:opacity-60"
              >
                <span className="w-10 h-10 rounded-2xl bg-cream/70 group-hover:bg-emerald-50 flex items-center justify-center transition-colors">
                  {isUploading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                </span>
                <span className="text-[10px] font-bold">آپلود جدید</span>
              </button>

              {filtered.map((item) => {
                const isSelected = multiSelect
                  ? pickedUrls.includes(item.url)
                  : selectedUrl === item.url
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (multiSelect) {
                        setPickedUrls((prev) =>
                          prev.includes(item.url)
                            ? prev.filter((u) => u !== item.url)
                            : [...prev, item.url]
                        )
                      } else {
                        onSelect(item.url)
                      }
                    }}
                    className={`group relative aspect-square rounded-2xl overflow-hidden transition-all duration-300 ${
                      isSelected
                        ? 'ring-2 ring-[#263F37] ring-offset-2 shadow-[0_8px_20px_-8px_rgba(38,63,55,0.4)]'
                        : 'hover:shadow-[0_8px_20px_-8px_rgba(38,63,55,0.2)]'
                    }`}
                  >
                    <Image
                      src={item.url}
                      alt={item.originalName}
                      fill
                      sizes="150px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      unoptimized
                    />

                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent transition-opacity duration-300 ${
                        isSelected
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100'
                      }`}
                    />

                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 bg-forest rounded-full flex items-center justify-center shadow-lg shadow-emerald-900/40">
                        <Check
                          className="w-3.5 h-3.5 text-ivory"
                          strokeWidth={3}
                        />
                      </div>
                    )}

                    <div className="absolute bottom-2 inset-x-2">
                      <p className="text-[9px] font-bold text-ivory truncate text-right">
                        {item.originalName}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-3.5 sm:p-4 border-t border-border-soft/60 bg-cream/60 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 text-[10px] text-stone-400 font-medium">
            <Sparkles className="w-3 h-3 text-[#B69A70]" />
            {multiSelect
              ? 'برای انتخاب چند تصویر روی آن‌ها کلیک کنید'
              : 'برای انتخاب روی تصویر کلیک کنید — یا تصویر جدید آپلود کنید'}
          </div>
          {multiSelect ? (
            <button
              type="button"
              onClick={() => {
                onSelectMultiple?.(pickedUrls)
                onClose()
              }}
              disabled={pickedUrls.length === 0}
              className="inline-flex items-center justify-center gap-1.5 min-h-10 px-4 rounded-full bg-forest hover:bg-burgundy text-ivory text-[11px] font-bold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Check className="w-3.5 h-3.5" strokeWidth={3} />
              افزودن{pickedUrls.length > 0 ? ` (${pickedUrls.length.toLocaleString('fa-IR')})` : ''}
            </button>
          ) : (
            selectedUrl && (
              <div className="flex items-center gap-1.5 text-[10px] font-bold text-forest bg-emerald-50 px-2.5 py-1 rounded-full">
                <Check className="w-3 h-3" strokeWidth={3} />
                تصویر انتخاب شده
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}
