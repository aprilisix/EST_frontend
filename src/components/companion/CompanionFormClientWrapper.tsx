"use client"

import dynamic from "next/dynamic"
import type { RegisterCompanionItem, RegisterCompanionLogItem, TitleOption } from "@/data/companionData"

const CompanionFormClient = dynamic(
  () => import("@/components/companion/CompanionFormClient"),
  { ssr: false }
)

interface Props {
  obj: RegisterCompanionItem
  logs: RegisterCompanionLogItem[]
  titles: TitleOption[]
}

export default function CompanionFormClientWrapper({ obj, logs, titles }: Props) {
  return <CompanionFormClient obj={obj} logs={logs} titles={titles} />
}