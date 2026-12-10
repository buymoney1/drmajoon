// lib/password.ts
// هش و بررسی رمز عبور با استفاده از ماژول داخلی crypto (بدون وابستگی اضافه)
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto'

const KEY_LENGTH = 64

/** رمز عبور را هش می‌کند و به شکل "salt:hash" برمی‌گرداند */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex')
  const derived = scryptSync(password, salt, KEY_LENGTH).toString('hex')
  return `${salt}:${derived}`
}

/** رمز عبور ورودی را با مقدار هش‌شده مقایسه می‌کند */
export function verifyPassword(password: string, stored: string): boolean {
  if (!stored || !stored.includes(':')) return false
  const [salt, key] = stored.split(':')
  if (!salt || !key) return false

  const keyBuffer = Buffer.from(key, 'hex')
  if (keyBuffer.length !== KEY_LENGTH) return false

  const derived = scryptSync(password, salt, KEY_LENGTH)
  return timingSafeEqual(derived, keyBuffer)
}
