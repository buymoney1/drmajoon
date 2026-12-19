'use server'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { unlink } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import { randomBytes } from 'crypto'

// مسیر فایل‌های قدیمی (قبل از انتقال به دیتابیس) — فقط برای پاکسازی در لوکال
const LEGACY_UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads')
// حداکثر ۴ مگابایت (محدودیت بدنه‌ی درخواست در Vercel 4.5MB است)
const MAX_FILE_SIZE = 4 * 1024 * 1024
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml']

async function removeLegacyFile(url: string, filename: string) {
  // فقط فایل‌های ذخیره‌شده در دیسک (نسخه‌های قدیمی) را حذف کن
  if (!url.startsWith('/uploads/')) return
  try {
    const filePath = path.join(LEGACY_UPLOAD_DIR, filename)
    if (existsSync(filePath)) {
      await unlink(filePath)
    }
  } catch {
    // روی سرورهای read-only (مثل Vercel) نادیده گرفته می‌شود
  }
}

// ===== آپلود تصویر =====
export async function uploadMedia(formData: FormData) {
  try {
    const file = formData.get('file') as File | null
    const alt = (formData.get('alt') as string) || ''

    if (!file) {
      return { error: 'فایلی انتخاب نشده است' }
    }

    // بررسی حجم
    if (file.size > MAX_FILE_SIZE) {
      return { error: 'حجم فایل نباید بیشتر از ۴ مگابایت باشد' }
    }

    // بررسی نوع فایل
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { error: 'فرمت فایل پشتیبانی نمی‌شود. فقط JPG، PNG، WebP، GIF و SVG مجاز هستند' }
    }

    // ساخت نام یکتا
    const ext = file.name.split('.').pop() || 'jpg'
    const timestamp = Date.now()
    const randomStr = Math.random().toString(36).substring(2, 10)
    const filename = `${timestamp}-${randomStr}.${ext}`

    // تبدیل فایل به Buffer
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    // شناسه ObjectId سازگار با MongoDB (برای ساخت URL یکتا قبل از ذخیره)
    const id = randomBytes(12).toString('hex')
    const url = `/api/media/${id}`

    // ذخیره فایل در دیتابیس (روی Vercel فایل‌سیستم قابل نوشتن و پایدار نیست)
    const media = await prisma.media.create({
      data: {
        id,
        filename,
        originalName: file.name,
        url,
        mimeType: file.type,
        size: file.size,
        alt: alt || null,
        data: buffer,
      },
      select: {
        id: true,
        url: true,
        filename: true,
        originalName: true,
        size: true,
      },
    })

    revalidatePath('/admin/media')

    return {
      success: true,
      media,
    }
  } catch (error) {
    console.error('Upload error:', error)
    return { error: 'خطا در آپلود فایل' }
  }
}

// ===== حذف تصویر =====
export async function deleteMedia(id: string) {
  try {
    const media = await prisma.media.findUnique({
      where: { id },
      select: { id: true, url: true, filename: true },
    })
    if (!media) {
      return { error: 'فایل پیدا نشد' }
    }

    // حذف فایل قدیمی از دیسک (در صورت وجود)
    await removeLegacyFile(media.url, media.filename)

    // حذف از دیتابیس
    await prisma.media.delete({ where: { id } })

    revalidatePath('/admin/media')
    return { success: true }
  } catch (error) {
    console.error('Delete error:', error)
    return { error: 'خطا در حذف فایل' }
  }
}

// ===== ویرایش متادیتا =====
export async function updateMedia(id: string, formData: FormData) {
  try {
    const alt = (formData.get('alt') as string) || null

    await prisma.media.update({
      where: { id },
      data: { alt },
    })

    revalidatePath('/admin/media')
    return { success: true }
  } catch (error) {
    console.error('Update error:', error)
    return { error: 'خطا در ویرایش فایل' }
  }
}

// ===== حذف چند فایل =====
export async function deleteMultipleMedia(ids: string[]) {
  try {
    for (const id of ids) {
      const media = await prisma.media.findUnique({
        where: { id },
        select: { id: true, url: true, filename: true },
      })
      if (!media) continue

      await removeLegacyFile(media.url, media.filename)

      await prisma.media.delete({ where: { id } })
    }

    revalidatePath('/admin/media')
    return { success: true }
  } catch (error) {
    console.error('Bulk delete error:', error)
    return { error: 'خطا در حذف فایل‌ها' }
  }
}
