import Link from 'next/link'
import {
  Users,
  UserPlus,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  ShoppingCart,
  TrendingUp,
  Phone,
} from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { getBaseUrl } from '@/lib/base-url'
import { deleteAffiliate, toggleAffiliateStatus } from '@/app/actions/affiliate'
import CopyLink from '@/components/CopyLink'
import NewAffiliateForm from './NewAffiliateForm'

function DecorativeCircle({ className = '', size = 24 }: any) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className}>
      <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" className="opacity-40" />
      <circle cx="20" cy="20" r="10" stroke="currentColor" strokeWidth="2" className="opacity-60" />
    </svg>
  )
}

export default async function AffiliatesPage() {
  const baseUrl = await getBaseUrl()

  const affiliates = await prisma.affiliate.findMany({
    orderBy: { createdAt: 'desc' },
  })

  const withStats = await Promise.all(
    affiliates.map(async (affiliate) => {
      const orders = await prisma.order.findMany({
        where: { affiliateId: affiliate.id },
        select: { totalPrice: true, status: true },
      })
      const paid = orders.filter((o) =>
        ['PAID', 'SHIPPED', 'DELIVERED'].includes(o.status)
      )
      return {
        ...affiliate,
        ordersCount: orders.length,
        sales: paid.reduce((sum, o) => sum + o.totalPrice, 0),
      }
    })
  )

  return (
    <div dir="rtl" className="relative max-w-6xl mx-auto space-y-5">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="relative hidden sm:block">
            <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center shadow-sm">
              <Users className="w-4 h-4 text-forest" />
            </div>
            <DecorativeCircle size={18} className="absolute -top-1 -right-1.5 text-[#B69A70]/60" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-charcoal">همکاران (افرلیت)</h1>
        </div>
        <p className="text-xs sm:text-sm text-stone-400 font-medium">
          {affiliates.length.toLocaleString('fa-IR')} همکار ثبت شده — برای هر فرد لینک اختصاصی بسازید
        </p>
      </div>

      {/* Create form */}
      <NewAffiliateForm />

      {/* List */}
      {withStats.length === 0 ? (
        <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-8 sm:p-12 text-center">
          <div className="w-16 h-16 bg-cream/70 rounded-2xl flex items-center justify-center mx-auto mb-5">
            <UserPlus className="w-6 h-6 text-stone-300" />
          </div>
          <h2 className="text-base font-black text-charcoal mb-2">هنوز همکاری ثبت نشده</h2>
          <p className="text-xs text-stone-400 font-medium">
            با فرم بالا اولین همکار و لینک اختصاصی او را بسازید
          </p>
        </div>
      ) : (
        <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden">
          {withStats.map((affiliate) => (
            <div
              key={affiliate.id}
              className="border-t border-border-soft/60 first:border-t-0 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center gap-4"
            >
              {/* Info */}
              <div className="flex items-center gap-3 lg:w-56 flex-shrink-0">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center flex-shrink-0">
                  <span className="font-black text-sm text-forest">
                    {affiliate.name[0]}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="font-bold text-xs text-charcoal line-clamp-1">
                    {affiliate.name}
                  </p>
                  <p className="text-[10px] text-stone-400 font-mono" dir="ltr">
                    @{affiliate.username}
                  </p>
                  {affiliate.phone && (
                    <p className="inline-flex items-center gap-1 text-[10px] text-stone-400 font-mono" dir="ltr">
                      <Phone className="w-2.5 h-2.5" />
                      {affiliate.phone}
                    </p>
                  )}
                </div>
              </div>

              {/* Link */}
              <div className="flex-1 min-w-0">
                <CopyLink link={`${baseUrl}/r/${affiliate.code}`} />
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 flex-shrink-0">
                <div className="text-center">
                  <div className="inline-flex items-center gap-1 text-[10px] text-stone-400 font-medium mb-0.5">
                    <ShoppingCart className="w-3 h-3" />
                    سفارش
                  </div>
                  <p className="text-sm font-black text-charcoal">
                    {affiliate.ordersCount.toLocaleString('fa-IR')}
                  </p>
                </div>
                <div className="text-center">
                  <div className="inline-flex items-center gap-1 text-[10px] text-stone-400 font-medium mb-0.5">
                    <TrendingUp className="w-3 h-3" />
                    فروش
                  </div>
                  <p className="text-sm font-black text-forest">
                    {affiliate.sales.toLocaleString('fa-IR')}
                  </p>
                </div>
              </div>

              {/* Status + actions */}
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    affiliate.isActive
                      ? 'bg-emerald-50 text-forest'
                      : 'bg-cream/70 text-stone-500'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      affiliate.isActive ? 'bg-forest' : 'bg-stone-400'
                    }`}
                  />
                  {affiliate.isActive ? 'فعال' : 'غیرفعال'}
                </span>

                <Link
                  href={`/admin/affiliates/${affiliate.id}`}
                  className="w-8 h-8 rounded-xl bg-cream/50 hover:bg-emerald-50 flex items-center justify-center text-stone-500 hover:text-forest transition-all active:scale-95"
                  title="ویرایش"
                >
                  <Edit className="w-3.5 h-3.5" />
                </Link>

                <form
                  action={async () => {
                    'use server'
                    await toggleAffiliateStatus(affiliate.id, affiliate.isActive)
                  }}
                >
                  <button
                    type="submit"
                    className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all active:scale-95 ${
                      affiliate.isActive
                        ? 'bg-amber-50 hover:bg-amber-100 text-amber-600'
                        : 'bg-emerald-50 hover:bg-emerald-100 text-forest'
                    }`}
                    title={affiliate.isActive ? 'غیرفعال کردن' : 'فعال کردن'}
                  >
                    {affiliate.isActive ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                </form>

                <form
                  action={async () => {
                    'use server'
                    await deleteAffiliate(affiliate.id)
                  }}
                >
                  <button
                    type="submit"
                    className="w-8 h-8 rounded-xl bg-cream/50 hover:bg-plum-50 flex items-center justify-center text-stone-500 hover:text-burgundy transition-all active:scale-95"
                    title="حذف"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
