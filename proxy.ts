import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname
  // public paths 
  const isPublicPath = path === "/login" || path === "/signup"
  // extracting tokens
  const token = request.cookies.get("token")?.value || '' // ? optional if found then return token if not return "" empty

  // if the path is public and user has token , redirect to /
  if (isPublicPath && token) {
    return NextResponse.redirect(new URL('/', request.nextUrl))
  }

  // if user dont have token and is not on public path then redirect to login page
  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL("/login", request.nextUrl))
  }
}
// matching paths
export const config = {
  matcher: [
    '/',
    '/profile',
    '/login',
    '/signup'
  ],
}

// public paths -> login  signup , if somebody has token then he cannot go to login and signup page.
// protected paths -> not logged in  user , should not see profile page

