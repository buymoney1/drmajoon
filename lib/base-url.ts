// lib/base-url.ts
// آدرس پایه سایت را برمی‌گرداند؛ اولویت با متغیر محیطی، سپس هدرهای درخواست.
import { headers } from 'next/headers'

export async function getBaseUrl(): Promise<string> {
  const envUrl = process.env.NEXT_PUBLIC_BASE_URL
  if (envUrl) return envUrl.replace(/\/+$/, '')

  try {
    const h = await headers()
    const host = h.get('host')
    if (host) {
      const proto = h.get('x-forwarded-proto') || 'http'
      return `${proto}://${host}`
    }
  } catch {
    // خارج از محدوده درخواست (مثلاً اسکریپت)
  }

  return 'http://localhost:3000'
}

/** آدرس کامل ورود اطلاعات پرداخت (callback) برای یک سفارش */
export function buildCallbackUrl(baseUrl: string, orderId: string): string {
  return `${baseUrl}/api/payment/verify?orderId=${encodeURIComponent(orderId)}`
}
