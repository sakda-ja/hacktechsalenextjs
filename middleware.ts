import NextAuth from "next-auth"
import { authConfig } from "./src/auth.config"

export default NextAuth(authConfig).auth

export const config = {
  // ควบคุมว่า routes ไหนบ้างจะเข้า Middleware 
  // การกำหนด matcher ว่าจะไม่ให้ middleware ทำงานกับหน้าไหนบ้าง เช่น api, ไฟล์ภาพ หรือ static อื่นๆ
  matcher: ['/((?!api|_next/static|_next/image|.*\\.png$|.*\\.jpeg$|.*\\.jpg$|.*\\.svg$).*)'],
}
