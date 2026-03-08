import type { NextAuthConfig } from "next-auth"

export const authConfig = {
  pages: {
    signIn: "/login", // ถ้ายังไม่ Login ให้เด้งมาหน้านี้
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard")
      
      if (isOnDashboard) {
        // ถ้าเข้าหน้า Dashboard ต้อง Login ก่อน
        if (isLoggedIn) return true
        return false // ย้ายไปหน้า Login อัตโนมัติ
      } else if (isLoggedIn) {
        // ถ้าล็อกอินแล้วและพยายามเข้าหน้า Login หรือ Register ให้ดีดไป Dashboard
        const isAuthRoute = nextUrl.pathname.startsWith("/login") || nextUrl.pathname.startsWith("/register")
        if (isAuthRoute) {
          return Response.redirect(new URL("/dashboard", nextUrl))
        }
      }
      
      return true
    },
  },
  providers: [], // ปล่อยว่างไว้ก่อนเพื่อหลบปัญหา Edge Runtime
} satisfies NextAuthConfig