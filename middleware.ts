import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// کوکی لینک اختصاصی همکار — حداکثر ۲ هفته اعتبار دارد
const REF_COOKIE = 'ref_code'
const REF_MAX_AGE = 60 * 60 * 24 * 14 // 2 weeks

function setRefCookie(response: NextResponse, code: string) {
  response.cookies.set(REF_COOKIE, code, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: REF_MAX_AGE,
    path: '/',
    sameSite: 'lax',
  })
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const searchParams = request.nextUrl.searchParams

  // ==================== Admin auth ====================
  const isAdminRoute = pathname.startsWith('/admin')
  const isAdminLogin = pathname === '/admin/login'
  const adminCookie = request.cookies.get('admin_auth')?.value

  if (isAdminRoute && !isAdminLogin && !adminCookie) {
    return NextResponse.redirect(new URL('/admin/login', request.url))
  }
  if (isAdminLogin && adminCookie) {
    return NextResponse.redirect(new URL('/admin', request.url))
  }

  // ==================== Partner auth ====================
  const isPartnerRoute = pathname.startsWith('/partner')
  const isPartnerLogin = pathname === '/partner/login'
  const partnerCookie = request.cookies.get('partner_auth')?.value

  if (isPartnerRoute && !isPartnerLogin && !partnerCookie) {
    return NextResponse.redirect(new URL('/partner/login', request.url))
  }
  if (isPartnerLogin && partnerCookie) {
    return NextResponse.redirect(new URL('/partner', request.url))
  }

  // ==================== Customer (account) auth ====================
  const isAccountRoute = pathname.startsWith('/account')
  const isAccountPublic = pathname === '/account/login' || pathname === '/account/register'
  const customerCookie = request.cookies.get('customer_auth')?.value

  if (isAccountRoute && !isAccountPublic && !customerCookie) {
    return NextResponse.redirect(new URL('/account/login', request.url))
  }
  if (isAccountPublic && customerCookie) {
    return NextResponse.redirect(new URL('/account', request.url))
  }

  // ==================== Referral capture ====================
  // لینک کوتاه اختصاصی: /r/CODE  →  ثبت کوکی و هدایت به صفحه اصلی
  if (pathname.startsWith('/r/')) {
    const code = decodeURIComponent(pathname.slice(3)).split('/')[0]
    if (code) {
      const url = request.nextUrl.clone()
      url.pathname = '/'
      url.search = ''
      const response = NextResponse.redirect(url)
      setRefCookie(response, code)
      return response
    }
  }

  // لینک با پارامتر: /?ref=CODE
  const refQuery = searchParams.get('ref')
  if (refQuery && refQuery.trim()) {
    const response = NextResponse.next()
    setRefCookie(response, refQuery.trim())
    return response
  }

  return NextResponse.next()
}

export const config = {
  // همه صفحات به‌جز API، فایل‌های استاتیک و favicon
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
