import { use } from "react"
import CompanionFormClientWrapper from "@/components/companion/CompanionFormClientWrapper"
import {
  mockCompanionList,
  mockCompanionLogs,
  titleOptions,
} from "@/data/companionData"

interface Props {
  searchParams: Promise<{ txId?: string }>
}

export default function CompanionFormPage({ searchParams }: Props) {
  const { txId = "" } = use(searchParams)

  const obj = mockCompanionList.find((c) => c.txId === txId) ?? mockCompanionList[0]
  const logs = mockCompanionLogs.filter((l) => l.companionTxId === obj.txId)

  return (
    <CompanionFormClientWrapper
      obj={obj}
      logs={logs}
      titles={titleOptions}
    />
  )
}