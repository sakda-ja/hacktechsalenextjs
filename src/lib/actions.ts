"use server"

import { signIn, signOut } from "@/auth"
import { AuthError } from "next-auth"
import { db } from "@/db"
import { users } from "@/db/schema"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"

// 1. สำหรับสมัครสมาชิก
export async function registerUser(formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  const hashedPassword = await bcrypt.hash(password, 10)
  
  await db.insert(users).values({
    id: crypto.randomUUID(),
    name,
    email,
    password: hashedPassword,
  })
  
  redirect("/login")
}

// 2. สำหรับ Login ด้วยรหัสผ่าน
export async function loginWithCredentials(formData: FormData) {
  try {
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirectTo: "/dashboard",
    })
  } catch (error: any) {
    // ปล่อยให้ระบบ Redirect ทำงาน
    if (error?.message?.includes('NEXT_REDIRECT') || error?.digest?.includes('NEXT_REDIRECT')) {
      throw error;
    }

    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return "อีเมลหรือรหัสผ่านไม่ถูกต้อง"
        default:
          return "เกิดข้อผิดพลาดในการเข้าสู่ระบบ"
      }
    }
    
    throw error
  }
}

// 3. สำหรับ Login ด้วย Google
export async function loginWithGoogle() {
  await signIn("google", { redirectTo: "/dashboard" })
}

// 4. สำหรับ Logout
export async function logout() {
  await signOut({ redirectTo: "/login" })
}