import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("❌ FATAL: JWT_SECRET env missing");
}

const secret = new TextEncoder().encode(JWT_SECRET);

export async function proxy(request: NextRequest) {
    const path = request.nextUrl.pathname;
    const token = request.cookies.get("token")?.value;

    // public routes
    const publicPaths = ["/login", "/register"];
    const isPublic = publicPaths.some((p) => path.startsWith(p));

    if (isPublic && token) {
        const url = new URL("/dashboard", request.url);
        return NextResponse.redirect(url);
    }

    if (path === "/dashboard" || path === "/") {
        return NextResponse.redirect(new URL("/dashboard/overview", request.url));
    }

    // ✅ المسارات التي تحتاج صلاحيات
    const isProtected = path.startsWith("/dashboard");

    // ✅ لا يوجد توكن + محاولة دخول لمسار محمي
    if (isProtected && !token) {
        console.log("❌ No token → redirecting to /login");
        const url = new URL("/login", request.url);
        return NextResponse.redirect(url);
    }

    // ✅ عند وجود توكن → تحقق منه
    if (isProtected && token) {
        try {
            const { payload } = await jwtVerify(token, secret);
            console.log("✅ valid token:", payload);

            return NextResponse.next();
        } catch (err) {
            console.log("❌ invalid token:", err);

            const url = new URL("/login", request.url);
            const res = NextResponse.redirect(url);

            // احذف الكوكيز الفاسد
            res.cookies.delete("token");

            return res;
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/', '/dashboard/:path*', '/login', '/register'],
};