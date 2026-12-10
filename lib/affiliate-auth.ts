// lib/affiliate-auth.ts
// خواندن همکار (افرلیت) وارد شده از روی کوکی
import { cookies } from 'next/headers'
import { prisma } from '@/lib/prisma'

export const PARTNER_COOKIE = 'partner_auth'

export async function getCurrentAffiliate() {
  const store = await cookies()
  const id = store.get(PARTNER_COOKIE)?.value
  if (!id) return null

  const affiliate = await prisma.affiliate.findUnique({ where: { id } })
  if (!affiliate || !affiliate.isActive) return null
  return affiliate
}
