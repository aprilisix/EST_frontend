"use client"
import dynamic from "next/dynamic"
import type { StrHistorySegmentModel } from "@/data/mockFlightCancelChange"

const CancelFlightFormClient = dynamic(() => import("./CancelFlightFormClient"), { ssr: false })

export default function CancelFlightFormClientWrapper({
  system, pnr, txid, perNo, segments, formAction,
}: {
  system:     string
  pnr:        string
  txid:       string
  perNo:      string
  segments:   StrHistorySegmentModel[]
  formAction: string
}) {
  return (
    <CancelFlightFormClient
      system={system} pnr={pnr} txid={txid}
      perNo={perNo} segments={segments} formAction={formAction}
    />
  )
}