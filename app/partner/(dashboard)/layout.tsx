import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Leaf, LogOut } from 'lucide-react'
import { getCurrentAffiliate } from '@/lib/affiliate-auth'
import { logoutAffiliate } from '@/app/actions/affiliate'

export default async function PartnerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const affiliate = await getCurrentAffiliate()
  if (!affiliate) redirect('/partner/login')

  return (
    <div dir="rtl" className="min-h-screen bg-ivory relative">
      {/* Background */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.012]"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 35%, #263F37 1px, transparent 1px),
                            radial-gradient(circle at 75% 65%, #563D48 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
      <div className="fixed top-0 right-0 w-[60%] h-[60%] bg-forest/[0.045] rounded-full blur-[150px] pointer-events-none -translate-y-1/4 translate-x-1/4" />

      <div className="relative z-10 max-w-5xl mx-auto px-3 xs:px-4 py-4 sm:py-6">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 bg-ivory-soft/85 backdrop-blur-xl rounded-[20px] shadow-[0_10px_40px_-30px_rgba(38,63,55,0.5)] border border-border-soft/70 px-4 py-3 mb-6">
          <Link href="/" className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-forest rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
              <Leaf className="w-5 h-5 text-gold-soft" />
            </div>
            <div className="min-w-0">
              <p className="font-black text-sm text-charcoal leading-tight truncate">
                {affiliate.name}
              </p>
              <p className="text-[10px] text-stone-400 font-medium mt-0.5">
                پنل همکاران نووان
              </p>
            </div>
          </Link>

          <form action={logoutAffiliate}>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 min-h-10 text-[11px] font-bold text-burgundy hover:bg-plum-50 px-3.5 py-2 rounded-full transition-colors flex-shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              خروج
            </button>
          </form>
        </div>

        {children}
      </div>
    </div>
  )
}
