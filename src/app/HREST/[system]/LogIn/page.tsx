import { Suspense } from "react"
import LoginClientWrapper from "@/components/auth/LoginClientWrapper"

export default async function LoginPage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params

  return (
    <Suspense>
      <LoginClientWrapper system={system} />
    </Suspense>
  )
}