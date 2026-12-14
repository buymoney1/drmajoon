'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { toast } from 'sonner'

export default function CopyLink({ link }: { link: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      toast.success('لینک کپی شد')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('کپی نشد — لطفاً دستی کپی کنید')
    }
  }

  return (
    <div className="flex items-center gap-2 rounded-2xl bg-cream/60 border border-border-soft/70 p-2 pr-4">
      <span
        dir="ltr"
        className="flex-1 min-w-0 truncate text-[11px] font-mono text-stone-600 text-left"
      >
        {link}
      </span>
      <button
        type="button"
        onClick={handleCopy}
        className="flex-shrink-0 inline-flex items-center justify-center gap-1.5 min-h-10 bg-forest hover:bg-burgundy text-ivory px-3 sm:px-3.5 py-2 rounded-xl text-[11px] font-bold transition-colors active:scale-95"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" />
            کپی شد
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" />
            کپی لینک
          </>
        )}
      </button>
    </div>
  )
}
