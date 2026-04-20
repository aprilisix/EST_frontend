"use client"

import dynamic from "next/dynamic"

const LanguageModal = dynamic(
  () => import("@/components/my-trip/result/LanguageModal"),
  { ssr: false }
)

export default function LanguageModalWrapper() {
  return <LanguageModal />
}