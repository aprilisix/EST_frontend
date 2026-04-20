"use client"
import dynamic from "next/dynamic"

const AnnouncementClient = dynamic(
  () => import("@/components/announcement/AnnouncementClient"),
  { ssr: false }
)

export default function AnnouncementPage() {
  return <AnnouncementClient />
}