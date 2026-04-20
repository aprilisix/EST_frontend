
import { Suspense } from "react"
import TicketRequisitionClient from "@/components/ticket-by-admin/TicketRequisitionClient"

interface Props {
  searchParams: Promise<{ perno?: string }>
}
export default async function TicketRequisitionPage({ searchParams }: Props) {
  const { perno = "" } = await searchParams
  return <Suspense><TicketRequisitionClient perno={perno} /></Suspense>
}