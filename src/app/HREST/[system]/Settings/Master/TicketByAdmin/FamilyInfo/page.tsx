
import { Suspense } from "react"
import FamilyInfoClient from "@/components/ticket-by-admin/FamilyInfoClient"

interface Props {
  searchParams: Promise<{ perno?: string; page?: string }>
}

export default async function FamilyInfoPage({ searchParams }: Props) {
  const { perno = "" } = await searchParams
  return <Suspense><FamilyInfoClient perno={perno} /></Suspense>
}