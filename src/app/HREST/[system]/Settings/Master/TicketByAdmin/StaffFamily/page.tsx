
import { Suspense } from "react"
import StaffFamilyFormClient from "@/components/ticket-by-admin/staff-family/StaffFamilyFormClient"

interface Props {
  searchParams: Promise<{ action?: string; txid?: string }>
}

export default async function StaffFamilyPage({ searchParams }: Props) {
  const { action = "add", txid } = await searchParams
  return (
    <Suspense>
      <StaffFamilyFormClient action={action} txid={txid} />
    </Suspense>
  )
}