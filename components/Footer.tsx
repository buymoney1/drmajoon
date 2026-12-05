import Link from 'next/link'
import { Leaf, Send, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-[#EFE7DC] text-[#2C3E35] mt-16 border-t border-[#C2B8AE]/40">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* برند */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-9 h-9 rounded-xl bg-[#2C3E35] flex items-center justify-center shadow-sm">
                <Leaf className="w-5 h-5 text-[#EAE0D5]" />
              </span>
              <span className="font-black text-xl tracking-tight">نووان</span>
            </div>
            <p className="text-sm text-stone-600 leading-relaxed">
              طبیعت، سلامت، زندگی. با ما سلامتی را به خانه خود بیاورید.
            </p>
          </div>

          {/* لینک‌ها */}
          <div>
            <h4 className="font-bold mb-4 text-stone-900">دسترسی سریع</h4>
            <ul className="space-y-2 text-sm text-stone-600">
              <li><Link href="/about" className="hover:text-[#4D3541] transition-colors">درباره ما</Link></li>
              <li><Link href="/shop" className="hover:text-[#4D3541] transition-colors">فروشگاه</Link></li>
              <li><Link href="/articles" className="hover:text-[#4D3541] transition-colors">مقالات</Link></li>
              <li><Link href="/contact" className="hover:text-[#4D3541] transition-colors">تماس با ما</Link></li>
            </ul>
          </div>

          {/* خدمات مشتریان */}
          <div>
            <h4 className="font-bold mb-4 text-stone-900">خدمات مشتریان</h4>
            <ul className="space-y-2 text-sm text-stone-600">
              <li><Link href="/faq" className="hover:text-[#4D3541] transition-colors">سوالات متداول</Link></li>
              <li><Link href="/shipping" className="hover:text-[#4D3541] transition-colors">رویه ارسال</Link></li>
              <li><Link href="/returns" className="hover:text-[#4D3541] transition-colors">بازگشت کالا</Link></li>
              <li><Link href="/privacy" className="hover:text-[#4D3541] transition-colors">حریم خصوصی</Link></li>
            </ul>
          </div>

          {/* تماس */}
          <div>
            <h4 className="font-bold mb-4 text-stone-900">تماس با ما</h4>
            <ul className="space-y-3 text-sm text-stone-600">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#4D3541]" />
                ۰۲۱-۱۲۳۴۵۶۷۸
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#4D3541]" />
                info@nuvaan.ir
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#4D3541]" />
                تهران، خیابان ولیعصر
              </li>
            </ul>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-10 h-10 bg-white hover:bg-[#2C3E35] text-[#2C3E35] hover:text-[#EAE0D5] border border-[#C2B8AE]/50 rounded-full flex items-center justify-center transition-colors">
                <Send className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#C2B8AE]/40 mt-8 pt-6 text-center text-sm text-stone-500">
          © ۱۴۰۳ نووان. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  )
}
