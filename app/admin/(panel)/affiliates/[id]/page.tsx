import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Users, ShoppingCart, TrendingUp } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { getBaseUrl } from '@/lib/base-url'
import CopyLink from '@/components/CopyLink'
import EditAffiliateForm from './EditAffiliateForm'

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

export default async function AffiliateDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const baseUrl = await getBaseUrl()

  const affiliate = await prisma.affiliate.findUnique({ where: { id } })
  if (!affiliate) notFound()

  const orders = await prisma.order.findMany({
    where: { affiliateId: affiliate.id },
    orderBy: { createdAt: 'desc' },
  })

  const paidOrders = orders.filter((o) =>
    ['PAID', 'SHIPPED', 'DELIVERED'].includes(o.status)
  )
  const totalSales = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0)

  return (
    <div dir="rtl" className="relative max-w-4xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          href="/admin/affiliates"
          className="w-9 h-9 rounded-full bg-ivory-soft/70 backdrop-blur-sm flex items-center justify-center text-stone-500 hover:text-forest hover:bg-ivory-soft transition-all shadow-sm"
        >
          <ArrowRight className="w-4 h-4" />
        </Link>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-emerald-50 rounded-2xl flex items-center justify-center shadow-sm">
            <Users className="w-5 h-5 text-forest" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-charcoal">
              {affiliate.name}
            </h1>
            <p className="text-[11px] text-stone-400 font-mono" dir="ltr">
              @{affiliate.username}
            </p>
          </div>
        </div>
      </div>

      {/* Stats + link */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[20px] shadow-[0_4px_20px_-8px_rgba(0,0,0,0.06)] p-4 flex items-center gap-3">
          <div className="w-11 h-11 bg-emerald-50 rounded-2xl flex items-center justify-center flex-shrink-0">
            <ShoppingCart className="w-5 h-5 text-forest" />
          </div>
          <div>
            <p className="text-[11px] text-stone-400 font-medium mb-0.5">کل سفارش‌ها</p>
            <p className="text-lg font-black text-charcoal">
              {orders.length.toLocaleString('fa-IR')}
            </p>
          </div>
        </div>

        <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[20px] shadow-[0_4px_20px_-8px_rgba(0,0,0,0.06)] p-4 flex items-center gap-3">
          <div className="w-11 h-11 bg-emerald-50 rounded-2xl flex items-center justify-center flex-shrink-0">
            <TrendingUp className="w-5 h-5 text-forest" />
          </div>
          <div>
            <p className="text-[11px] text-stone-400 font-medium mb-0.5">فروش موفق</p>
            <p className="text-lg font-black text-forest">
              {totalSales.toLocaleString('fa-IR')}
            </p>
          </div>
        </div>

        <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[20px] shadow-[0_4px_20px_-8px_rgba(0,0,0,0.06)] p-3">
          <p className="text-[10px] text-stone-400 font-medium mb-1.5 px-1">لینک اختصاصی</p>
          <CopyLink link={`${baseUrl}/r/${affiliate.code}`} />
        </div>
      </div>

      {/* Edit form */}
      <EditAffiliateForm
        affiliate={{
          id: affiliate.id,
          name: affiliate.name,
          username: affiliate.username,
          phone: affiliate.phone,
          code: affiliate.code,
        }}
      />

      {/* Orders */}
      <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden">
        <div className="p-5 border-b border-border-soft/60">
          <h2 className="font-black text-sm text-charcoal">سفارش‌های این همکار</h2>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12 px-6">
            <p className="text-xs text-stone-400 font-medium">هنوز سفارشی ثبت نشده است</p>
          </div>
        ) : (
          <>
            <p className="sm:hidden px-4 pt-3 text-[10px] text-stone-400 font-medium">
              برای مشاهده کامل جدول، آن را افقی بکشید.
            </p>
            <div className="overflow-x-auto slim-scrollbar">
            <table className="w-full text-right min-w-[520px]">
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
                  <tr key={order.id} className="border-t border-border-soft/60 hover:bg-emerald-50/30 transition-colors">
                    <td className="p-4">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="font-bold text-xs text-charcoal hover:text-forest transition-colors"
                      >
                        {order.customerName}
                      </Link>
                    </td>
                    <td className="p-4">
                      <span className="font-black text-xs text-forest">
                        {order.totalPrice.toLocaleString('fa-IR')}
                      </span>
                      <span className="text-[10px] text-stone-400 mr-1">تومان</span>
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
