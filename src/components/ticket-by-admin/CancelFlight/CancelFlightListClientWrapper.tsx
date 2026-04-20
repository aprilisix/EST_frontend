"use client"
// src/components/ticket-by-admin/CancelFlight/CancelFlightListClientWrapper.tsx
import dynamic from "next/dynamic"

const CancelFlightListClient = dynamic(
  () => import("./CancelFlightListClient"),
  { ssr: false }
)

export { CancelFlightListClient as default }