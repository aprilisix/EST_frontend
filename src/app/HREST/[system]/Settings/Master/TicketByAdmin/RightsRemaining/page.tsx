import { Suspense } from "react"
import RightsRemainingClient from "@/components/ticket-by-admin/RightsRemainingClient"
 
interface Props {
  searchParams: Promise<{ perno?: string }>
}
 
export default async function RightsRemainingPage({ searchParams }: Props) {
  const { perno = "" } = await searchParams
  return <Suspense><RightsRemainingClient perno={perno} /></Suspense>
}
 