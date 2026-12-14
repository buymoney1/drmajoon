import Link from 'next/link'
import { Leaf, Send, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const year = new Date().toLocaleDateString('fa-IR', { year: 'numeric' })

  return (
    <footer className="relative bg-forest text-ivory mt-12 sm:mt-16 overflow-hidden">
      {/* Decorative brand glow */}
      <div className="absolute -top-24 right-0 w-80 h-80 rounded-full bg-burgundy/25 blur-[110px] pointer-events-none" />
      <div className="absolute -bottom-32 left-0 w-96 h-96 rounded-full bg-gold/10 blur-[130px] pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-l from-transparent via-gold/60 to-transparent" />

      <div className="container relative py-10 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-9 md:gap-8">
          {/* Brand */}
          <div className="xs:col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-10 h-10 rounded-xl bg-ivory/10 border border-gold/30 flex items-center justify-center shadow-sm flex-shrink-0">
                <Leaf className="w-5 h-5 text-gold-soft" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-black text-xl tracking-tight text-ivory">نووان</span>
                <span className="text-[9px] font-semibold tracking-[0.32em] text-gold-soft">NUVAN</span>
              </div>
            </div>
            <p className="text-sm text-ivory/65 leading-relaxed max-w-sm">
              طبیعت، سلامت، زندگی. با ما سلامتی و زیبایی را به خانه خود بیاورید.
            </p>
            <div className="mt-5 flex gap-2.5">
              <a
                href="#"
                aria-label="شبکه‌های اجتماعی"
                className="w-11 h-11 bg-ivory/[0.06] hover:bg-burgundy text-ivory/80 hover:text-ivory border border-ivory/15 hover:border-burgundy rounded-full flex items-center justify-center transition-all duration-300"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="flex items-center gap-2 font-bold mb-4 text-gold-soft text-xs tracking-[0.18em]">
              <span className="w-5 h-px bg-gold/60" />
              دسترسی سریع
            </h4>
            <ul className="space-y-1 text-sm text-ivory/70">
              <li><Link href="/about" className="inline-flex min-h-9 items-center hover:text-gold-soft transition-colors">درباره ما</Link></li>
              <li><Link href="/shop" className="inline-flex min-h-9 items-center hover:text-gold-soft transition-colors">فروشگاه</Link></li>
              <li><Link href="/articles" className="inline-flex min-h-9 items-center hover:text-gold-soft transition-colors">مقالات</Link></li>
              <li><Link href="/contact" className="inline-flex min-h-9 items-center hover:text-gold-soft transition-colors">تماس با ما</Link></li>
            </ul>
          </div>

          {/* Customer service */}
          <div>
            <h4 className="flex items-center gap-2 font-bold mb-4 text-gold-soft text-xs tracking-[0.18em]">
              <span className="w-5 h-px bg-gold/60" />
              خدمات مشتریان
            </h4>
            <ul className="space-y-1 text-sm text-ivory/70">
              <li><Link href="/faq" className="inline-flex min-h-9 items-center hover:text-gold-soft transition-colors">سوالات متداول</Link></li>
              <li><Link href="/shipping" className="inline-flex min-h-9 items-center hover:text-gold-soft transition-colors">رویه ارسال</Link></li>
              <li><Link href="/returns" className="inline-flex min-h-9 items-center hover:text-gold-soft transition-colors">بازگشت کالا</Link></li>
              <li><Link href="/privacy" className="inline-flex min-h-9 items-center hover:text-gold-soft transition-colors">حریم خصوصی</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="flex items-center gap-2 font-bold mb-4 text-gold-soft text-xs tracking-[0.18em]">
              <span className="w-5 h-px bg-gold/60" />
              تماس با ما
            </h4>
            <ul className="space-y-3 text-sm text-ivory/70">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span dir="ltr">۰۲۱-۱۲۳۴۵۶۷۸</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span dir="ltr" className="break-all">info@nuvaan.ir</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold mt-0.5 flex-shrink-0" />
                <span>تهران، خیابان ولیعصر</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ivory/10 mt-9 sm:mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center text-xs text-ivory/45">
          <span>© {year} نووان. تمامی حقوق محفوظ است.</span>
          <span className="flex items-center gap-2">
            <span className="w-8 h-px bg-gold/40" />
            زیبایی از دل طبیعت
          </span>
        </div>
      </div>
    </footer>
  )
}
