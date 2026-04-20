"use client"

import dynamic from "next/dynamic"
import type { PriorityInfoItem } from "@/data/priorityData"

const PriorityPageClient = dynamic(() => import("@/components/priority/PriorityPageClient"), {
  ssr: false,
})

interface Props {
  initialItems: PriorityInfoItem[]
  isSuperAdmin: boolean
}

export default function PriorityClientWrapper({ initialItems, isSuperAdmin }: Props) {
  return (
    <PriorityPageClient
      initialItems={initialItems}
      isSuperAdmin={isSuperAdmin}
    />
  )
}