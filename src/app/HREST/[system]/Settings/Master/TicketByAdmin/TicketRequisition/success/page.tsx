import { Suspense } from "react"
import TicketRequisitionSuccessClient from "@/components/ticket-by-admin/TicketRequisitionSuccessClient"

interface Props {
  searchParams: Promise<{ pnr?: string; strNo?: string; perNo?: string; tickets?: string }>
}
export default async function TicketRequisitionSuccessPage({ searchParams }: Props) {
  const { pnr = "", strNo = "", perNo = "", tickets = "" } = await searchParams
  return (
    <Suspense>
      <TicketRequisitionSuccessClient
        pnr={pnr} strNo={strNo} perNo={perNo}
        tickets={tickets ? tickets.split(",") : []}
      />
    </Suspense>
  )
}