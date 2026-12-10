'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { randomBytes } from 'crypto'
import { prisma } from '@/lib/prisma'
import { hashPassword, verifyPassword } from '@/lib/password'
import { PARTNER_COOKIE } from '@/lib/affiliate-auth'

type ActionResult = {
  success?: boolean
  error?: string
  affiliateId?: string
  code?: string
}

// ==================== Helpers ====================
function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9\-_]/g, '')
}

async function makeUniqueCode(seed: string): Promise<string> {
  const base = slugify(seed) || 'partner'
  let code = base
  // در صورت وجود، پسوند تصادفی اضافه کن
  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing = await prisma.affiliate.findUnique({ where: { code } })
    if (!existing) return code
    code = `${base}-${randomBytes(3).toString('hex')}`
  }
}

// ==================== Partner Login ====================
export async function loginAffiliate(formData: FormData) {
  const username = (formData.get('username') as string || '').trim()
  const password = (formData.get('password') as string) || ''

  if (!username || !password) {
    return { error: 'نام کاربری و رمز عبور را وارد کنید' }
  }

  const affiliate = await prisma.affiliate.findUnique({ where: { username } })
  if (!affiliate || !affiliate.isActive || !verifyPassword(password, affiliate.passwordHash)) {
    return { error: 'نام کاربری یا رمز عبور اشتباه است' }
  }

  const cookieStore = await cookies()
  cookieStore.set(PARTNER_COOKIE, affiliate.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
    sameSite: 'lax',
  })

  redirect('/partner')
}

export async function logoutAffiliate() {
  const cookieStore = await cookies()
  cookieStore.delete(PARTNER_COOKIE)
  redirect('/partner/login')
}

// ==================== Admin: Create Affiliate ====================
export async function createAffiliate(formData: FormData): Promise<ActionResult> {
  try {
    const name = (formData.get('name') as string || '').trim()
    const username = (formData.get('username') as string || '').trim()
    const password = (formData.get('password') as string) || ''
    const phone = (formData.get('phone') as string || '').trim()
    const codeInput = (formData.get('code') as string || '').trim()

    if (!name || !username || !password) {
      return { error: 'نام، نام کاربری و رمز عبور اجباری هستند' }
    }
    if (password.length < 6) {
      return { error: 'رمز عبور باید حداقل ۶ کاراکتر باشد' }
    }

    const exists = await prisma.affiliate.findUnique({ where: { username } })
    if (exists) {
      return { error: 'این نام کاربری قبلاً استفاده شده است' }
    }

    let code = slugify(codeInput)
    if (code) {
      const codeTaken = await prisma.affiliate.findUnique({ where: { code } })
      if (codeTaken) {
        return { error: 'این کد لینک قبلاً استفاده شده است' }
      }
    } else {
      code = await makeUniqueCode(username)
    }

    const affiliate = await prisma.affiliate.create({
      data: {
        name,
        username,
        passwordHash: hashPassword(password),
        code,
        phone: phone || null,
      },
    })

    revalidatePath('/admin/affiliates')
    return { success: true, affiliateId: affiliate.id, code: affiliate.code }
  } catch (error: any) {
    console.error('createAffiliate error:', error)
    return { error: error?.message || 'خطا در ساخت همکار' }
  }
}

// ==================== Admin: Update Affiliate ====================
export async function updateAffiliate(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const name = (formData.get('name') as string || '').trim()
    const username = (formData.get('username') as string || '').trim()
    const password = (formData.get('password') as string) || ''
    const phone = (formData.get('phone') as string || '').trim()
    const codeInput = (formData.get('code') as string || '').trim()

    if (!name || !username) {
      return { error: 'نام و نام کاربری اجباری هستند' }
    }

    const current = await prisma.affiliate.findUnique({ where: { id } })
    if (!current) return { error: 'همکار یافت نشد' }

    // یکتا بودن نام کاربری
    const usernameTaken = await prisma.affiliate.findFirst({
      where: { username, NOT: { id } },
    })
    if (usernameTaken) {
      return { error: 'این نام کاربری قبلاً استفاده شده است' }
    }

    // یکتا بودن کد
    let code = current.code
    if (codeInput && codeInput !== current.code) {
      code = slugify(codeInput)
      const codeTaken = await prisma.affiliate.findFirst({
        where: { code, NOT: { id } },
      })
      if (codeTaken) {
        return { error: 'این کد لینک قبلاً استفاده شده است' }
      }
    }

    await prisma.affiliate.update({
      where: { id },
      data: {
        name,
        username,
        phone: phone || null,
        code,
        ...(password ? { passwordHash: hashPassword(password) } : {}),
      },
    })

    revalidatePath('/admin/affiliates')
    revalidatePath(`/admin/affiliates/${id}`)
    revalidatePath('/partner')
    return { success: true }
  } catch (error: any) {
    console.error('updateAffiliate error:', error)
    return { error: error?.message || 'خطا در ویرایش همکار' }
  }
}

// ==================== Admin: Delete Affiliate ====================
export async function deleteAffiliate(id: string): Promise<ActionResult> {
  try {
    const ordersCount = await prisma.order.count({ where: { affiliateId: id } })
    if (ordersCount > 0) {
      return {
        error: `امکان حذف نیست — ${ordersCount} سفارش به این همکار وصل است`,
      }
    }

    await prisma.affiliate.delete({ where: { id } })
    revalidatePath('/admin/affiliates')
    return { success: true }
  } catch (error: any) {
    console.error('deleteAffiliate error:', error)
    return { error: error?.message || 'خطا در حذف همکار' }
  }
}

// ==================== Admin: Toggle Status ====================
export async function toggleAffiliateStatus(
  id: string,
  isActive: boolean
): Promise<ActionResult> {
  try {
    await prisma.affiliate.update({
      where: { id },
      data: { isActive: !isActive },
    })
    revalidatePath('/admin/affiliates')
    return { success: true }
  } catch (error: any) {
    console.error('toggleAffiliateStatus error:', error)
    return { error: error?.message || 'خطا در تغییر وضعیت' }
  }
}
