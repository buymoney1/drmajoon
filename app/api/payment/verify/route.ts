import { NextResponse } from 'next/server'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { verifyPayment } from '@/lib/zibal'
import { getBaseUrl } from '@/lib/base-url'

// بازگشت از درگاه پرداخت زیبال
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const trackId = searchParams.get('trackId')
  const success = searchParams.get('success')
  const orderId = searchParams.get('orderId')

  const baseUrl = await getBaseUrl()
  const failUrl = `${baseUrl}/checkout/failed`

  if (!orderId || success !== '1' || !trackId) {
    return NextResponse.redirect(failUrl)
  }

  const order = await prisma.order.findUnique({ where: { id: orderId } })
  if (!order) return NextResponse.redirect(failUrl)

  // اگر قبلاً پرداخت شده، مستقیم به صفحه موفقیت
  if (order.status === 'PAID') {
    return NextResponse.redirect(`${baseUrl}/checkout/success?orderId=${orderId}`)
  }

  const result = await verifyPayment({
    amount: order.totalPrice,
    trackId: Number(trackId),
  })

  if (!result.success) {
    return NextResponse.redirect(failUrl)
  }

  await prisma.order.update({
    where: { id: order.id },
    data: { status: 'PAID' },
  })

  revalidatePath('/admin/orders')
  revalidatePath(`/admin/orders/${order.id}`)
  revalidatePath('/partner')

  return NextResponse.redirect(`${baseUrl}/checkout/success?orderId=${orderId}`)
}
