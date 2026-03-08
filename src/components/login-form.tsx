"use client"

import { useState } from "react" // 1. เพิ่ม useState
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

import { loginWithCredentials } from "@/lib/actions" 
import { signIn } from "next-auth/react" 

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  // 2. สร้าง State เพื่อเก็บข้อความ Error
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  // 3. สร้างฟังก์ชันครอบ Server Action อีกที
  const handleLogin = async (formData: FormData) => {
    setErrorMessage(null) // เคลียร์ Error เก่าก่อน
    const result = await loginWithCredentials(formData)
    
    // ถ้า result มีค่าส่งกลับมา (แปลว่าเป็นข้อความ Error)
    if (result) {
      setErrorMessage(result)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0">
        <CardContent className="grid p-0 md:grid-cols-2">
          
          {/* 4. เปลี่ยนมาเรียกใช้ handleLogin แทน */}
          <form action={handleLogin} className="p-6 md:p-8">
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Welcome back</h1>
                <p className="text-balance text-muted-foreground">
                  Login to your account
                </p>
              </div>

              {/* 5. จุดแสดงข้อความ Error สีแดง */}
              {errorMessage && (
                <div className="rounded-md bg-red-50 p-3 text-sm text-red-600 text-center font-medium">
                  {errorMessage}
                </div>
              )}

              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input id="email" name="email" type="email" placeholder="m@example.com" required />
              </Field>

              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input id="password" name="password" type="password" required />
              </Field>

              <Field>
                <Button type="submit" className="w-full">Login</Button>
              </Field>
              
              <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
                Or continue with
              </FieldSeparator>

              <div className="grid grid-cols-1 gap-4">
                <Button
                  variant="outline"
                  type="button"
                  className="w-full"
                  onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="mr-2 h-4 w-4">
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  Login with Google
                </Button>
              </div>

              <FieldDescription className="text-center">
                Don&apos;t have an account? <a href="/register" className="underline text-blue-600">Sign up</a>
              </FieldDescription>
            </FieldGroup>
          </form>

          <div className="relative hidden bg-muted md:block">
            <img
              src="/images/logo.png"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.2]"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}