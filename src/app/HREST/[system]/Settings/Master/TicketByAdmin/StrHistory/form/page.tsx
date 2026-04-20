import { Suspense } from "react"
import StrHistoryFormWrapper from "@/components/ticket-by-admin/StrHistoryFormWrapper"

interface Props {
  searchParams: Promise<{ strNo?: string; perno?: string }>
}

export default async function StrHistoryFormPage({ searchParams }: Props) {
  const { strNo = "", perno = "" } = await searchParams

  return (
    <Suspense>
      <StrHistoryFormWrapper strNo={strNo} perno={perno} />
    </Suspense>
  )
}