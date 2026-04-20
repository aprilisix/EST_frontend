"use client"
import dynamic from "next/dynamic"
import type { StrHistorySegmentModel, TicketByAdminEmployee } from "@/data/mockTicketByAdminFlight"

const CancelFlightFormClient = dynamic(
  () => import("./CancelFlightFormClient"),
  { ssr: false }
)

interface Props {
  system:     string
  pnr:        string
  txid:       string
  perNo:      string
  employee:   TicketByAdminEmployee
  segments:   StrHistorySegmentModel[]
  html:       string
  formAction: string
}

export default function CancelFlightFormClientWrapper(props: Props) {
  return <CancelFlightFormClient {...props} />
}