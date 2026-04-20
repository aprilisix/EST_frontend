"use client"
import dynamic from "next/dynamic"

const PNRButton = dynamic(() => import("./PNRButton"), { ssr: false })

export default function PNRButtonWrapper({
  pnr,
  perNo,
  system,
  mode,
}: {
  pnr:    string
  perNo:  string
  system: string
  mode:   "cancel" | "change"
}) {
  return <PNRButton pnr={pnr} perNo={perNo} system={system} mode={mode} />
}