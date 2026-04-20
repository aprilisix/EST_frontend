"use client"
import dynamic from "next/dynamic"
import type { StrHistorySegmentModel } from "@/data/mockFlightCancelChange"

const ChangeFlightFormClient = dynamic(() => import("./ChangeFlightFormClient"), { ssr: false })

export default function ChangeFlightFormClientWrapper(props: {
  system:           string
  pnr:              string
  txid:             string
  perNo:            string
  email:            string
  ticketType:       string
  entitlementClass: string
  strStatus:        string
  segments:         StrHistorySegmentModel[]
  formAction:       string
}) {
  return <ChangeFlightFormClient {...props} />
}