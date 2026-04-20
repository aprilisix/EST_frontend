import { Suspense } from "react"
import TicketByAdminClientWrapper from "@/components/ticket-by-admin/TicketByAdminClientWrapper"
export default function TicketByAdminPage() {
  return <Suspense><TicketByAdminClientWrapper /></Suspense>
}