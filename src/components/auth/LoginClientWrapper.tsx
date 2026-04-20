"use client"
// src/components/auth/LoginClientWrapper.tsx
import dynamic from "next/dynamic"

const LoginClient = dynamic(() => import("./LoginClient"), { ssr: false })

export default function LoginClientWrapper({ system }: { system: string }) {
  return <LoginClient system={system} />
}