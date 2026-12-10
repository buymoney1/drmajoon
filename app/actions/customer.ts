'use server'

// app/actions/customer.ts
// ورود مشتریان به حساب کاربری و مدیریت دسترسی از طرف ادمین
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { hashPassword, verifyPassword } from '@/lib/password'
import { CUSTOMER_COOKIE } from '@/lib/customer-auth'

type ActionResult = { success?: boolean; error?: string }

// ==================== Customer Login ====================
// ورود با نام کاربری یا شماره تلفن + رمز عبور
export async function loginCustomer(formData: FormData) {
  const identifier = ((formData.get('identifier') as string) || '').trim()
  const password = (formData.get('password') as string) || ''

  if (!identifier || !password) {
    return { error: 'نام کاربری و رمز عبور را وارد کنید' }
  }

  try {
    // شناسه می‌تواند نام کاربری یا شماره تلفن باشد
    const customer = await prisma.customer.findFirst({
      where: {
        OR: [
          { username: identifier },
          { username: identifier.toLowerCase() },
          { phone: identifier },
        ],
      },
    })

    if (
      !customer ||
      !customer.isActive ||
      !customer.passwordHash ||
      !verifyPassword(password, customer.passwordHash)
    ) {
      return { error: 'نام کاربری یا رمز عبور اشتباه است' }
    }

    const cookieStore = await cookies()
    cookieStore.set(CUSTOMER_COOKIE, customer.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
      sameSite: 'lax',
    })

    redirect('/account')
  } catch (error: any) {
    // redirect() throws internally; re-throw it so Next can handle it
    if (error?.digest?.includes('NEXT_REDIRECT')) throw error
    console.error('loginCustomer error:', error)
    return { error: 'خطا در اتصال به سرور. دوباره تلاش کنید.' }
  }
}

export async function logoutCustomer() {
  const cookieStore = await cookies()
  cookieStore.delete(CUSTOMER_COOKIE)
  redirect('/account/login')
}

// ==================== Customer Register (self sign-up) ====================
// ثبت‌نام کاربر جدید یا فعال‌سازی حساب برای شماره‌ای که قبلاً سفارش داده
// اما هنوز حساب کاربری ندارد
function isValidPhone(phone: string): boolean {
  return /^09\d{9}$/.test(phone)
}

export async function registerCustomer(formData: FormData) {
  const name = ((formData.get('name') as string) || '').trim()
  const phone = ((formData.get('phone') as string) || '').trim()
  const password = (formData.get('password') as string) || ''
  const confirm = (formData.get('confirm') as string) || ''
  const usernameInput = ((formData.get('username') as string) || '').trim().toLowerCase()

  if (!name || !phone || !password) {
    return { error: 'نام، شماره تلفن و رمز عبور را وارد کنید' }
  }
  if (!isValidPhone(phone)) {
    return { error: 'شماره تلفن باید با ۰۹ شروع شده و ۱۱ رقم باشد' }
  }
  if (password.length < 6) {
    return { error: 'رمز عبور باید حداقل ۶ کاراکتر باشد' }
  }
  if (confirm && password !== confirm) {
    return { error: 'رمز عبور و تکرار آن یکسان نیستند' }
  }

  try {
    // نام کاربری: ورودی کاربر یا به‌صورت پیش‌فرض خود شماره تلفن
    const username = usernameInput || phone

    // یکتا بودن نام کاربری در بین مشتریان
    const usernameTaken = await prisma.customer.findFirst({
      where: { username },
    })
    if (usernameTaken && usernameTaken.phone !== phone) {
      return { error: 'این نام کاربری قبلاً استفاده شده است' }
    }

    const existing = await prisma.customer.findUnique({ where: { phone } })

    let customer
    if (existing) {
      // اگر قبلاً حساب دارد، اجازه ثبت‌نام دوباره نده
      if (existing.passwordHash) {
        return { error: 'این شماره قبلاً ثبت‌نام کرده است. وارد شوید.' }
      }
      // شماره قبلاً سفارش داده ولی حساب ندارد → فعال‌سازی حساب
      customer = await prisma.customer.update({
        where: { id: existing.id },
        data: {
          name: existing.name || name,
          username,
          passwordHash: hashPassword(password),
        },
      })
    } else {
      // مشتری کاملاً جدید
      customer = await prisma.customer.create({
        data: {
          name,
          phone,
          province: '',
          city: '',
          address: '',
          username,
          passwordHash: hashPassword(password),
          source: 'register',
        },
      })
    }

    const cookieStore = await cookies()
    cookieStore.set(CUSTOMER_COOKIE, customer.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
      sameSite: 'lax',
    })

    redirect('/account')
  } catch (error: any) {
    if (error?.digest?.includes('NEXT_REDIRECT')) throw error
    console.error('registerCustomer error:', error)
    return { error: 'خطا در ثبت‌نام. دوباره تلاش کنید.' }
  }
}

// ==================== Admin: Set customer credentials ====================
// ادمین برای هر مشتری یک نام کاربری و رمز عبور می‌سازد تا بتواند وارد شود
export async function setCustomerCredentials(
  customerId: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    const username = ((formData.get('username') as string) || '').trim().toLowerCase()
    const password = (formData.get('password') as string) || ''

    if (!username) {
      return { error: 'نام کاربری را وارد کنید' }
    }

    // نام کاربری باید یکتا باشد (در بین مشتریان و همکاران)
    const usernameTaken = await prisma.customer.findFirst({
      where: { username, NOT: { id: customerId } },
    })
    if (usernameTaken) {
      return { error: 'این نام کاربری قبلاً استفاده شده است' }
    }

    if (password && password.length < 6) {
      return { error: 'رمز عبور باید حداقل ۶ کاراکتر باشد' }
    }

    const customer = await prisma.customer.findUnique({ where: { id: customerId } })
    if (!customer) return { error: 'مشتری یافت نشد' }

    // اگر رمز جدید داده نشده و قبلاً رمز داشته، همان را نگه دار
    if (!password && !customer.passwordHash) {
      return { error: 'برای ایجاد حساب، رمز عبور را هم وارد کنید' }
    }

    await prisma.customer.update({
      where: { id: customerId },
      data: {
        username,
        ...(password ? { passwordHash: hashPassword(password) } : {}),
      },
    })

    revalidatePath(`/admin/customers/${customerId}`)
    revalidatePath('/admin/customers')
    return { success: true }
  } catch (error: any) {
    console.error('setCustomerCredentials error:', error)
    return { error: 'خطا در ذخیره اطلاعات. دوباره تلاش کنید.' }
  }
}

// ==================== Admin: Toggle customer account access ====================
export async function setCustomerAccountStatus(
  customerId: string,
  isActive: boolean
): Promise<ActionResult> {
  try {
    await prisma.customer.update({
      where: { id: customerId },
      data: { isActive },
    })
    revalidatePath(`/admin/customers/${customerId}`)
    revalidatePath('/admin/customers')
    return { success: true }
  } catch (error: any) {
    console.error('setCustomerAccountStatus error:', error)
    return { error: 'خطا در تغییر وضعیت' }
  }
}
