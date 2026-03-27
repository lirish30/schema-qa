import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Only protect /app routes
  if (pathname.startsWith('/app')) {
    const sessionCookie = request.cookies.get('schema_qa_test_session')?.value
    
    // Check if valid seeded user exists
    const validUsers = ['developer@example.com', 'analyst@example.com']
    if (!sessionCookie || !validUsers.includes(sessionCookie)) {
      const loginUrl = new URL('/login', request.url)
      // Pass original URL to return back after login
      loginUrl.searchParams.set('callbackUrl', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }
  
  return NextResponse.next()
}

// Ensure middleware runs only on specified paths
export const config = {
  matcher: ['/app/:path*'],
}
