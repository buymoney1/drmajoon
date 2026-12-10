// lib/customer-auth.ts
// خواندن مشتری (کاربر حساب کاربری) وارد شده از روی کوکی
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'

export const CUSTOMER_COOKIE = 'customer_auth'

export async function getCurrentCustomer() {
  const store = await cookies()
  const id = store.get(CUSTOMER_COOKIE)?.value
  if (!id) return null

  const customer = await prisma.customer.findUnique({ where: { id } })
  if (!customer || !customer.isActive || !customer.username || !customer.passwordHash) {
    return null
  }
  return customer
}
