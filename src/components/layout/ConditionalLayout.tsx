"use client"
import { usePathname } from "next/navigation"
import Header from "./Header"
import Footer from "./Footer"

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const isAuthPage = /\/(LogIn|LogOut)(\/|$)/i.test(pathname)

  return (
    <>
      {!isAuthPage && <Header />}
      <main className={isAuthPage ? "" : "main-content"}>
        {children}
      </main>
      {!isAuthPage && <Footer />}
    </>
  )
}