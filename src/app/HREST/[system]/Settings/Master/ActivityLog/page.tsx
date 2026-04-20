// app/HREST/[system]/Settings/Master/ActivityLog/page.tsx
import { Suspense } from "react"
import ActivityLogClientWrapper from "@/components/activity-log/ActivityLogClientWrapper"
export default function ActivityLogPage() {
  return (
    <main className="master-data-container">
      <div id="loading-container" />
      <Suspense><ActivityLogClientWrapper /></Suspense>
    </main>
  )
}