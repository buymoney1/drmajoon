import { redirect } from 'next/navigation'
import {
  ShoppingCart,
  TrendingUp,
  Phone,
  MapPin,
  Building2,
  Calendar,
  Package,
  User,
} from 'lucide-react'
import { getCurrentCustomer } from '@/lib/customer-auth'
import { prisma } from '@/lib/prisma'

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

function InfoRow({ icon: Icon, label, value, dir }: any) {
  return (
    <div className="flex items-start gap-2.5 py-2">
      {Icon && (
        <div className="w-7 h-7 rounded-lg bg-cream/50 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Icon className="w-3.5 h-3.5 text-stone-400" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-[10px] text-stone-400 font-medium mb-0.5">{label}</p>
        <p className="text-xs font-bold text-stone-700 break-words" dir={dir}>
          {value}
        </p>
      </div>
    </div>
  )
}

export default async function AccountDashboard() {
  const customer = await getCurrentCustomer()
  if (!customer) redirect('/account/login')

  const orders = await prisma.order.findMany({
    where: { customerId: customer.id },
    orderBy: { createdAt: 'desc' },
    include: { items: true },
  })

  const paidStatuses = ['PAID', 'SHIPPED', 'DELIVERED']
  const paidOrders = orders.filter((o) => paidStatuses.includes(o.status))
  const totalSpent = paidOrders.reduce((sum, o) => sum + o.totalPrice, 0)

  const stats = [
    { label: 'کل سفارش‌ها', value: orders.length, icon: ShoppingCart },
    { label: 'سفارش‌های موفق', value: paidOrders.length, icon: TrendingUp },
    {
      label: 'مجموع خرید',
      value: totalSpent,
      suffix: 'تومان',
      icon: Package,
    },
  ]

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-black text-charcoal mb-1">حساب کاربری من</h1>
        <p className="text-xs text-stone-400 font-medium">
          اطلاعات پروفایل و تاریخچه سفارش‌های شما
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                <p className="text-lg font-black text-charcoal break-words">
                  {s.value.toLocaleString('fa-IR')}
                  {s.suffix && (
                    <span className="text-[10px] text-stone-400 font-medium mr-1">
                      {s.suffix}
                    </span>
                  )}
                </p>
              </div>
            </div>
          )
        })}
      </div>

      {/* Profile */}
      <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] p-5">
        <h2 className="font-black text-sm text-charcoal pb-3 border-b border-border-soft/60 mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B69A70]" />
          اطلاعات من
        </h2>
        <InfoRow icon={User} label="نام" value={customer.name} />
        <InfoRow icon={Phone} label="شماره تماس" value={customer.phone} dir="ltr" />
        <InfoRow
          icon={MapPin}
          label="استان / شهر"
          value={
            customer.province || customer.city
              ? `${customer.province} — ${customer.city}`
              : 'تکمیل نشده (در اولین سفارش ثبت می‌شود)'
          }
        />
        <InfoRow
          icon={Building2}
          label="آدرس"
          value={customer.address || 'تکمیل نشده'}
        />
        {customer.postalCode && (
          <InfoRow
            icon={Building2}
            label="کد پستی"
            value={customer.postalCode}
            dir="ltr"
          />
        )}
      </div>

      {/* Orders */}
      <div className="bg-ivory-soft/85 backdrop-blur-xl rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.03)] overflow-hidden">
        <div className="p-5 border-b border-border-soft/60">
          <h2 className="font-black text-sm text-charcoal">سفارش‌های من</h2>
          <p className="text-[10px] text-stone-400 font-medium mt-0.5">
            {orders.length.toLocaleString('fa-IR')} سفارش ثبت شده
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-14 px-6">
            <div className="w-16 h-16 bg-cream/70 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-6 h-6 text-stone-300" />
            </div>
            <p className="text-xs text-stone-400 font-medium">
              هنوز سفارشی ثبت نکرده‌اید
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border-soft/60">
            {orders.map((order) => (
              <div key={order.id} className="p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <StatusBadge status={order.status} />
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-stone-500 bg-cream/50 px-2.5 py-1 rounded-full">
                      <Calendar className="w-3 h-3" />
                      {new Date(order.createdAt).toLocaleDateString('fa-IR', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 flex-shrink-0">
                    <span className="font-black text-sm text-forest">
                      {order.totalPrice.toLocaleString('fa-IR')}
                    </span>
                    <span className="text-[10px] text-stone-400">تومان</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 text-[11px] bg-cream/40 rounded-xl px-3 py-2"
                    >
                      <span className="font-bold text-stone-600 line-clamp-1">
                        {item.name}
                        {item.weight ? ` — ${item.weight}` : ''}
                        {Array.isArray(item.options) &&
                        (item.options as any[]).length > 0
                          ? ` — ${(item.options as any[])
                              .map((o) => `${o.title}: ${o.value}`)
                              .join('، ')}`
                          : ''}
                      </span>
                      <span className="text-stone-400 font-medium flex-shrink-0">
                        {item.quantity.toLocaleString('fa-IR')} ×{' '}
                        {item.price.toLocaleString('fa-IR')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
