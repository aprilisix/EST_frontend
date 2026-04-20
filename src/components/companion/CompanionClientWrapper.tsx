"use client"
// D:\EST_FE\eticket-frontend\src\components\companion\CompanionClientWrapper.tsx

import dynamic from "next/dynamic"
import type { RegisterCompanionItem } from "@/data/companionData"

const CompanionPageClient = dynamic(
  () => import("@/components/companion/CompanionPageClient"),
  { ssr: false }
)

interface Props {
  initialItems: RegisterCompanionItem[]
}

export default function CompanionClientWrapper({ initialItems }: Props) {
  return <CompanionPageClient initialItems={initialItems} />
}