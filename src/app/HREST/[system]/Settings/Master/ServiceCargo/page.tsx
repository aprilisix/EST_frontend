// app/HREST/[system]/Settings/Master/ServiceCargo/page.tsx
import { Suspense } from "react"
import ServiceCargoClientWrapper from "@/components/service-cargo/ServiceCargoClientWrapper"
export default function ServiceCargoPage() {
  return <Suspense><ServiceCargoClientWrapper /></Suspense>
}