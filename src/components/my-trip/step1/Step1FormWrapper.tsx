"use client"

import dynamic from "next/dynamic"
import type { Step1Flags } from "@/data/mockMyTrip"

const Step1Form = dynamic(
  () => import("@/components/my-trip/step1/Step1Form"),
  { ssr: false }
)

export default function Step1FormWrapper({ flags, system }: {
  flags:  Step1Flags
  system: string
}) {
  return <Step1Form flags={flags} system={system} />
}