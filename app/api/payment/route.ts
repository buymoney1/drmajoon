import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { createPaymentRequest } from '@/lib/zibal'
import { getBaseUrl, buildCallbackUrl } from '@/lib/base-url'

// ایجاد درخواست پرداخت برای یک سفارش (درگاه زیبال)
export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { orderId } = body

    if (!orderId) {
      return NextResponse.json({ error: 'شناسه سفارش نامعتبر است' }, { status: 400 })
    }

    const order = await prisma.order.findUnique({ where: { id: orderId } })
    if (!order) {
      return NextResponse.json({ error: 'سفارش یافت نشد' }, { status: 404 })
    }

    if (order.status === 'PAID') {
      return NextResponse.json(
        { error: 'این سفارش قبلاً پرداخت شده است' },
        { status: 400 }
      )
    }

    // مبلغ همیشه از سمت سرور خوانده می‌شود تا قابل دستکاری نباشد
    const baseUrl = await getBaseUrl()
    const result = await createPaymentRequest({
      amount: order.totalPrice,
      description: `پرداخت سفارش ${order.id}`,
      callbackUrl: buildCallbackUrl(baseUrl, order.id),
      mobile: order.phone,
      orderId: order.id,
    })

    if (!result.success || !result.url) {
      return NextResponse.json(
        { error: result.error || 'خطا در ایجاد تراکنش' },
        { status: 400 }
      )
    }

    return NextResponse.json({ url: result.url })
  } catch (error) {
    console.error('payment request error:', error)
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 })
  }
}
