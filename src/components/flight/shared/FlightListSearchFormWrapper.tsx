"use client"
import dynamic from "next/dynamic"

const FlightListSearchForm = dynamic(() => import("./FlightListSearchForm"), { ssr: false })

export default function FlightListSearchFormWrapper({
  defaultIssueMonth,
  defaultStrNo,
}: {
  defaultIssueMonth?: string
  defaultStrNo?:      string
}) {
  return (
    <FlightListSearchForm
      defaultIssueMonth={defaultIssueMonth}
      defaultStrNo={defaultStrNo}
    />
  )
}