"use client"

import dynamic from "next/dynamic"
import type { AirportModel } from "@/data/mockInquireFare"

const InquireFareForm = dynamic(
  () => import("@/components/inquire-fare/InquireFareForm"),
  { ssr: false }
)

export default function InquireFareFormWrapper({
  airports,
  system,
}: {
  airports: AirportModel[]
  system: string
}) {
  return <InquireFareForm airports={airports} system={system} />
}