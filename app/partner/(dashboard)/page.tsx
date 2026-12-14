import { redirect } from 'next/navigation'
import {
  ShoppingCart,
  TrendingUp,
  Clock,
  CheckCircle2,
  Link2,
  Share2,
} from 'lucide-react'
import { getCurrentAffiliate } from '@/lib/affiliate-auth'
import { prisma } from '@/lib/prisma'
import { getBaseUrl } from '@/lib/base-url'
import CopyLink from '@/components/CopyLink'

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; className: string }> = {
    PENDING: { label: 'در انتظار پرداخت', className: 'bg-amber-50 text-amber-700' },
    PAID: { label: 'پرداخت شده', className: 'bg-emerald-50 text-forest' },
    SHIPPED: { label: 'ارسال شده', className: 'bg-sky-50 text-sky-700' },
    DELIVERED: { label: 'تحویل داده شده', className: 'bg-cream/70 text-stone-600' },
  }
  const info = map[status] || map.PENDING
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${info.className}`}
    >
      {info.label}
    </span>
  )
}

export default async function PartnerDashboard() {
  const affiliate = await getCurrentAffiliate()
  if (!affiliate) redirect('/partner/login')

  const baseUrl = await getBaseUrl()
  const shortLink = `${baseUrl}/r/${affiliate.code}`
  const refLink = `${baseUrl}/?ref=${affiliate.code}`

  const orders = await prisma.order.findMany({
    where: { affiliateId: affiliate.id },
    orderBy: { createdAt: 'desc' },
  })

  const paidOrders = orders.filter((o) =>
    ['PAID', 'SHIPPED', 'DELIVERED'].includes(o.status)
  )
  const totalSales = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0)
  const pendingCount = orders.filter((o) => o.status === 'PENDING').length

  const stats = [
    { label: 'کل سفارش‌ها', value: orders.length, icon: ShoppingCart },
    { label: 'سفارش‌های موفق', value: paidOrders.length, icon: CheckCircle2 },
    { label: 'در انتظار پرداخت', value: pendingCount, icon: Clock },
  ]

  return (
    <div className="space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-charcoal mb-1">
          داشبورد همکاری
        </h1>
        <p className="text-xs text-stone-400 font-medium">
          لینک اختصاصی خود را در بایو اینستاگرام قرار دهید تا فروش‌های شما ثبت شود
        </p>
      </div>

      {/* Referral Link */}
      <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center">
            <Link2 className="w-4 h-4 text-forest" />
          </div>
          <div>
            <h2 className="font-black text-sm text-charcoal">لینک اختصاصی شما</h2>
            <p className="text-[10px] text-stone-400 font-medium">
              هر خریدی که از این لینک انجام شود به نام شما ثبت می‌شود
            </p>
          </div>
        </div>

        <CopyLink link={shortLink} />

        <div className="flex items-start gap-2 mt-3 text-[10px] text-stone-400 font-medium min-w-0">
          <Share2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
          <span className="min-w-0 break-anywhere">
            لینک جایگزین:{' '}
            <span dir="ltr" className="font-mono text-stone-500 break-all">
              {refLink}
            </span>
          </span>
        </div>
      </div>

      {/* Stats + Revenue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1 relative bg-gradient-to-br from-[#263F37] to-[#1B2E28] text-ivory rounded-[24px] p-5 sm:p-6 overflow-hidden shadow-[0_8px_30px_-8px_rgba(38,63,55,0.4)]">
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#B69A70]/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <p className="text-emerald-100/70 text-[11px] font-medium">
                مجموع فروش موفق
              </p>
              <TrendingUp className="w-5 h-5 text-emerald-100/80" />
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <p className="text-2xl xs:text-3xl font-black break-words min-w-0">
                {totalSales.toLocaleString('fa-IR')}
              </p>
              <span className="text-xs text-emerald-100/70 font-medium">تومان</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((s) => {
            const Icon = s.icon
            return (
              <div
                key={s.label}
                className="bg-ivory-soft/85 backdrop-blur-xl rounded-[20px] shadow-[0_4px_20px_-8px_rgba(0,0,0,0.06)] p-4 flex items-center gap-3"
              >
                <div className="w-11 h-11 bg-emerald-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-forest" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-stone-400 font-medium mb-0.5">
                    {s.label}
                  </p>
                  <p className="text-lg font-black text-charcoal">
                    {s.value.toLocaleString('fa-IR')}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Orders */}
      <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden">
        <div className="p-5 border-b border-border-soft/60">
          <h2 className="font-black text-sm text-charcoal">سفارش‌های شما</h2>
          <p className="text-[10px] text-stone-400 font-medium mt-0.5">
            {orders.length.toLocaleString('fa-IR')} سفارش از طریق لینک شما
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-14 px-6">
            <div className="w-16 h-16 bg-cream/70 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-6 h-6 text-stone-300" />
            </div>
            <p className="text-xs text-stone-400 font-medium">
              هنوز سفارشی از طریق لینک شما ثبت نشده است
            </p>
          </div>
        ) : (
          <>
            <p className="sm:hidden px-5 pt-3 text-[10px] text-stone-400 font-medium">
              برای مشاهده کامل جدول، آن را افقی بکشید.
            </p>
            <div className="overflow-x-auto slim-scrollbar">
            <table className="w-full text-right min-w-[560px]">
              <caption className="sr-only">سفارش‌های ثبت‌شده از طریق لینک همکار</caption>
              <thead>
                <tr className="text-[10px] text-stone-400 font-bold bg-cream/60">
                  <th className="p-4 font-bold">مشتری</th>
                  <th className="p-4 font-bold">مبلغ</th>
                  <th className="p-4 font-bold">تاریخ</th>
                  <th className="p-4 font-bold">وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-border-soft/60 hover:bg-emerald-50/30 transition-colors"
                  >
                    <td className="p-4">
                      <p className="font-bold text-xs text-charcoal">
                        {order.customerName}
                      </p>
                    </td>
                    <td className="p-4">
                      <div className="flex items-baseline gap-1">
                        <span className="font-black text-xs text-forest">
                          {order.totalPrice.toLocaleString('fa-IR')}
                        </span>
                        <span className="text-[10px] text-stone-400">تومان</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-flex items-center text-[10px] font-bold text-stone-500 bg-cream/50 px-2.5 py-1 rounded-full">
                        {new Date(order.createdAt).toLocaleDateString('fa-IR', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </td>
                    <td className="p-4">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
