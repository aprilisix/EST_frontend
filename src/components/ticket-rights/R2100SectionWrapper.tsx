"use client"
import dynamic from "next/dynamic"
import type { TicketRightsModel } from "./types"

const R2100Section = dynamic(() => import("./R2100Section").then(m => ({ default: m.R2100Section })), { ssr: false })

export function R2100SectionWrapper({
  r2100,
  rightsOfYears,
}: {
  r2100: Record<string, TicketRightsModel[]>
  rightsOfYears: string[]
}) {
  return <R2100Section r2100={r2100} rightsOfYears={rightsOfYears} />
}