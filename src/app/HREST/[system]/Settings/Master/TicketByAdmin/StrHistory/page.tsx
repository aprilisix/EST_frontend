import { Suspense } from "react"
import StrHistoryListClient from "@/components/ticket-by-admin/StrHistoryListClient"

interface Props {
  searchParams: Promise<{ perno?: string }>
}
export default  function StrHistoryPage() {
  return <Suspense fallback={<div>Loading...</div>}>
    <StrHistoryListClient/>
    </Suspense>
}