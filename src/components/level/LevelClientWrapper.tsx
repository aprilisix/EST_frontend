"use client"

import dynamic from "next/dynamic"
import type { StaffLevelItem } from "@/data/levelData"

const LevelPageClient = dynamic(() => import("@/components/level/LevelPageClient"), {
  ssr: false,
})

interface Props {
  initialItems: StaffLevelItem[]
  typeOptions: string[]
  isSuperAdmin: boolean
}

export default function LevelClientWrapper({ initialItems, typeOptions, isSuperAdmin }: Props) {
  return (
    <LevelPageClient
      initialItems={initialItems}
      typeOptions={typeOptions}
      isSuperAdmin={isSuperAdmin}
    />
  )
}