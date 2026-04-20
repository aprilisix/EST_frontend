"use client"

import dynamic from "next/dynamic"

const LanguageModal     = dynamic(() => import("@/components/my-trip/result/LanguageModal"),     { ssr: false })
const TicketDetailModal = dynamic(() => import("@/components/my-trip/result/TicketDetailModal"), { ssr: false })

export default function ResultModalWrapper({
  baseUrl,
  perNo,
}: {
  baseUrl: string
  perNo:   string
}) {
  return (
    <>
      <LanguageModal />
      <TicketDetailModal baseUrl={baseUrl} perNo={perNo} />
    </>
  )
}