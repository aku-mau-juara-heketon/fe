import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { jwtVerify } from 'jose'

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('accessToken')?.value
  const loginUrl = new URL('/login', request.url)

  if (!token) {
    return NextResponse.redirect(loginUrl)
  }

  try {
    const secret = new TextEncoder().encode(process.env.JWT_SECRET)
    await jwtVerify(token, secret)
    
    return NextResponse.next()
  } catch (error) {
    const response = NextResponse.redirect(loginUrl)
    response.cookies.delete('accessToken')
    return response
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile'], 
}