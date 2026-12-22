'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

// ==================== Helpers ====================
type ProductOptionGroup = {
  title: string
  values: string[]
}

function parseProductOptions(raw: FormDataEntryValue | null): {
  options: ProductOptionGroup[]
  error?: string
} {
  if (!raw) return { options: [] }

  let parsed: unknown
  try {
    parsed = JSON.parse(String(raw))
  } catch {
    return { options: [], error: 'فرمت گروه‌های گزینه نامعتبر است' }
  }

  if (!Array.isArray(parsed)) {
    return { options: [], error: 'فرمت گروه‌های گزینه نامعتبر است' }
  }

  const options: ProductOptionGroup[] = []
  const seenTitles = new Set<string>()

  for (const item of parsed) {
    if (!item || typeof item !== 'object') continue

    const rawTitle = (item as any).title
    const rawValues = (item as any).values
    const title = typeof rawTitle === 'string' ? rawTitle.trim() : ''
    const values = Array.isArray(rawValues)
      ? Array.from(
          new Set(
            rawValues
              .map((v: any) => String(v ?? '').trim())
              .filter((v: string) => v.length > 0)
          )
        )
      : []

    // گروه کاملاً خالی را نادیده بگیر
    if (!title && values.length === 0) continue

    if (!title) {
      return { options: [], error: 'عنوان همه گروه‌های گزینه را وارد کنید' }
    }
    if (values.length === 0) {
      return {
        options: [],
        error: `برای گروه «${title}» حداقل یک گزینه وارد کنید`,
      }
    }
    if (seenTitles.has(title)) {
      return { options: [], error: `عنوان گروه «${title}» تکراری است` }
    }

    seenTitles.add(title)
    options.push({ title, values })
  }

  return { options }
}

function parseImages(formData: FormData): string[] {
  const primary = String(formData.get('image') || '').trim()
  let list: string[] = []

  try {
    const raw = JSON.parse(String(formData.get('images') || '[]'))
    if (Array.isArray(raw)) {
      list = raw.map((u) => String(u ?? '').trim()).filter(Boolean)
    }
  } catch {
    list = []
  }

  return Array.from(new Set([primary, ...list].filter(Boolean)))
}

// ==================== Create ====================
export async function createProduct(formData: FormData) {
  try {
    const name = String(formData.get('name') || '').trim()
    const description = String(formData.get('description') || '')
    const price = parseInt(String(formData.get('price') || ''))
    const category = String(formData.get('category') || '')
    const images = parseImages(formData)
    const image = images[0] || ''

    if (!name || Number.isNaN(price) || !image || !category) {
      return { error: 'لطفاً تمام فیلدهای اجباری را پر کنید' }
    }

    const { options, error: optionsError } = parseProductOptions(
      formData.get('options')
    )
    if (optionsError) return { error: optionsError }

    await prisma.product.create({
      data: {
        name,
        description,
        price,
        image,
        images,
        category,
        options,
      },
    })

    revalidatePath('/admin/products')
    revalidatePath('/shop')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    console.error('createProduct error:', error)
    return { error: error?.message || 'خطا در افزودن محصول' }
  }
}

// ==================== Update ====================
export async function updateProduct(id: string, formData: FormData) {
  try {
    const name = String(formData.get('name') || '').trim()
    const description = String(formData.get('description') || '')
    const price = parseInt(String(formData.get('price') || ''))
    const category = String(formData.get('category') || '')
    const images = parseImages(formData)
    const image = images[0] || ''

    if (!name || Number.isNaN(price) || !image || !category) {
      return { error: 'لطفاً تمام فیلدهای اجباری را پر کنید' }
    }

    const { options, error: optionsError } = parseProductOptions(
      formData.get('options')
    )
    if (optionsError) return { error: optionsError }

    await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        price,
        image,
        images,
        category,
        options,
      },
    })

    revalidatePath('/admin/products')
    revalidatePath('/shop')
    revalidatePath(`/shop/${id}`)
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    console.error('updateProduct error:', error)
    return { error: error?.message || 'خطا در ویرایش محصول' }
  }
}

// ==================== Delete ====================
export async function deleteProduct(id: string) {
  try {
    await prisma.product.delete({ where: { id } })
    revalidatePath('/admin/products')
    revalidatePath('/shop')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    return { error: error?.message || 'خطا در حذف محصول' }
  }
}

// ==================== Toggle Status ====================
export async function toggleProductStatus(id: string, isActive: boolean) {
  try {
    await prisma.product.update({
      where: { id },
      data: { isActive: !isActive },
    })
    revalidatePath('/admin/products')
    revalidatePath('/shop')
    revalidatePath('/')
    return { success: true }
  } catch (error: any) {
    return { error: error?.message || 'خطا در تغییر وضعیت' }
  }
}
