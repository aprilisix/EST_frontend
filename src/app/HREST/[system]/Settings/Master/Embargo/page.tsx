// app/HREST/[system]/Settings/Master/Embargo/page.tsx
import { Suspense } from "react"
import EmbargoClientWrapper from "@/components/embargo/EmbargoClientWrapper"
export default function EmbargoPage() {
  return <Suspense><EmbargoClientWrapper /></Suspense>
}