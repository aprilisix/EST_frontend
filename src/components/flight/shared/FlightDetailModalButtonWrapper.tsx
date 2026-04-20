"use client"
import dynamic from "next/dynamic"
import type { StrHistoryListModel } from "@/data/mockFlightCancelChange"

const FlightDetailModalButton = dynamic(
  () => import("./FlightDetailModalButton"),
  { ssr: false }
)

export default function FlightDetailModalButtonWrapper({
  result,
  system,
  mode,
}: {
  result: StrHistoryListModel
  system: string
  mode:   "cancel" | "change"
}) {
  return <FlightDetailModalButton result={result} system={system} mode={mode} />
}