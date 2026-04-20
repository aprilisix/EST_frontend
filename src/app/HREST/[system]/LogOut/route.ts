import { NextRequest, NextResponse } from "next/server"

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ system: string }> }
) {
  const { system } = await params

  const response = NextResponse.redirect(
    new URL(`/HREST/${system}/LogIn`, request.url)
  )

  // ลบ cookies
  response.cookies.delete("session")
  response.cookies.delete("auth_token")

  return response
}