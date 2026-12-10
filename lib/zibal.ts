// lib/zibal.ts
// اتصال به درگاه پرداخت زیبال (Zibal)
import axios from 'axios'

const BASE = 'https://gateway.zibal.ir'
const REQUEST_URL = `${BASE}/v1/request`
const VERIFY_URL = `${BASE}/v1/verify`
const STARTPAY_URL = `${BASE}/start`

function getMerchant(): string {
  const merchant = process.env.ZIBAL_MERCHANT_ID
  if (!merchant) {
    throw new Error('ZIBAL_MERCHANT_ID تنظیم نشده است')
  }
  return merchant
}

export type PaymentRequestResult = {
  success: boolean
  url?: string
  trackId?: number
  error?: string
}

/**
 * درخواست پرداخت ایجاد می‌کند و لینک هدایت به درگاه زیبال را برمی‌گرداند.
 * مبلغ به تومان دریافت می‌شود و برای زیبال به ریال تبدیل می‌گردد.
 */
export async function createPaymentRequest(params: {
  amount: number // تومان
  description: string
  callbackUrl: string
  mobile?: string
  orderId?: string
}): Promise<PaymentRequestResult> {
  const { amount, description, callbackUrl, mobile, orderId } = params

  try {
    const response = await axios.post(
      REQUEST_URL,
      {
        merchant: getMerchant(),
        amount: amount * 10, // ریال
        callbackUrl,
        description,
        ...(orderId ? { orderId } : {}),
        ...(mobile ? { mobile } : {}),
      },
      {
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        timeout: 15000,
      }
    )

    const data = response.data
    if (data?.result === 100 && data?.trackId) {
      return {
        success: true,
        url: `${STARTPAY_URL}/${data.trackId}`,
        trackId: data.trackId,
      }
    }

    return {
      success: false,
      error: data?.message || 'خطا در ایجاد تراکنش',
    }
  } catch (error: any) {
    console.error('zibal createPaymentRequest error:', error?.response?.data || error?.message)
    return { success: false, error: 'خطا در ارتباط با درگاه پرداخت' }
  }
}

export type PaymentVerifyResult = {
  success: boolean
  refId?: string
  alreadyVerified?: boolean
  error?: string
}

/**
 * تراکنش را تایید می‌کند. نتیجه ۱۰۰ = موفق، ۲۰۱ = قبلاً تایید شده.
 */
export async function verifyPayment(params: {
  amount: number // تومان
  trackId: number
}): Promise<PaymentVerifyResult> {
  const { amount, trackId } = params

  try {
    const response = await axios.post(
      VERIFY_URL,
      {
        merchant: getMerchant(),
        amount: amount * 10, // ریال
        trackId,
      },
      {
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        timeout: 15000,
      }
    )

    const data = response.data
    if (data?.result === 100 || data?.result === 201) {
      return {
        success: true,
        refId: String(data.refNumber ?? ''),
        alreadyVerified: data.result === 201,
      }
    }

    return {
      success: false,
      error: data?.message || 'تراکنش ناموفق بود',
    }
  } catch (error: any) {
    console.error('zibal verifyPayment error:', error?.response?.data || error?.message)
    return { success: false, error: 'خطا در تایید تراکنش' }
  }
}
