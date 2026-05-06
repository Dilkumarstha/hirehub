import { NextResponse } from 'next/server';

export function middleware(request) {
    const authCookie = request.cookies.get('job_portal_auth')?.value;
    const path = request.nextUrl.pathname;

    // Company Protected Routes (also accessible by employees)
    if (path.startsWith('/company/dashboard') || path.startsWith('/company/jobs') || path.startsWith('/company/applicants')) {
        if (!authCookie) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        try {
            const auth = JSON.parse(authCookie);
            if (auth.role !== 'company' && auth.role !== 'employee') {
                return NextResponse.redirect(new URL('/', request.url));
            }
        } catch (e) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Seeker Protected Routes
    if (path.startsWith('/seeker/dashboard') || path.startsWith('/seeker/saved-jobs')) {
        if (!authCookie) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
        try {
            const auth = JSON.parse(authCookie);
            if (auth.role !== 'seeker') {
                return NextResponse.redirect(new URL('/', request.url));
            }
        } catch (e) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/company/dashboard',
        '/company/jobs/:path*',
        '/company/applicants/:path*',
        '/seeker/dashboard',
        '/seeker/saved-jobs'
    ],
};
