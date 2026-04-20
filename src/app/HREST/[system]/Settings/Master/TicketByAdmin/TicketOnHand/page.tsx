import { Suspense } from "react"
import TicketOnHandAdminClient from "@/components/ticket-by-admin/TicketOnHandAdminClient"

interface Props {
  searchParams: Promise<{ perno?: string }>
}
export default function TicketOnHandAdminPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <TicketOnHandAdminClient />
    </Suspense>
  )
}