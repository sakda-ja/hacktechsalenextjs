import NextAuth from "next-auth"
import { DrizzleAdapter } from "@auth/drizzle-adapter"
import { db } from "@/db"
import Google from "next-auth/providers/google"
import Credentials from "next-auth/providers/credentials"
import { users } from "./db/schema"
import bcrypt from "bcryptjs"
import { eq } from "drizzle-orm"
import { authConfig } from "./auth.config"

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig, // ดึงกฎจากไฟล์ auth.config.ts มาใช้
  adapter: DrizzleAdapter(db),
  session: { strategy: "jwt" },
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null

        // หา User ใน Database
        const [user] = await db.select().from(users).where(eq(users.email, credentials.email as string))

        // ถ้าไม่เจอ User หรือ User นี้ไม่มีรหัสผ่าน
        if (!user || !user.password) return null 

        // เช็ครหัสผ่านด้วย bcrypt
        const isPasswordCorrect = await bcrypt.compare(
          credentials.password as string,
          user.password
        )

        if (isPasswordCorrect) return user
        return null
      }
    })
  ],
})