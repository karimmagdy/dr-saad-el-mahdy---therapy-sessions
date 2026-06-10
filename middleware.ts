import { type NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  // Admin route protection (Stage 2)
  if (request.nextUrl.pathname.startsWith('/admin/bookings')) {
    const adminSession = request.cookies.get('admin_session')
    if (!adminSession || adminSession.value !== '1') {
      return NextResponse.redirect(new URL('/admin', request.url))
    }
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/bookings/:path*'],
}
