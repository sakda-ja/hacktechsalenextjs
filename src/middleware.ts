import NextAuth from "next-auth"
import { authConfig } from "./auth.config"

// ดึงเฉพาะตัวจัดการ Middleware จาก config ที่เราตั้งไว้
export default NextAuth(authConfig).auth

export const config = {
  // กั้นทุกหน้ายกเว้นพวกไฟล์ระบบ (api, _next, รูปภาพ)
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}