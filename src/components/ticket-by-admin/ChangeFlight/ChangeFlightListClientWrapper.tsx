"use client"
import dynamic from "next/dynamic"

const ChangeFlightListClient = dynamic(
  () => import("./ChangeFlightListClient"),
  { ssr: false }
)

export { ChangeFlightListClient as default }