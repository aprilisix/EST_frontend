"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"

declare const flatpickr: any

// Shared ใช้ได้ทั้ง Cancel และ Change Flight
export default function FlightListSearchForm({
  defaultIssueMonth,
  defaultStrNo,
}: {
  defaultIssueMonth?: string
  defaultStrNo?:      string
}) {
  const router   = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (typeof flatpickr !== "undefined") {
      flatpickr(".month-year-picker", {
        enableTime:    false,
        disableMobile: true,
        dateFormat:    "m/Y",
        plugins:       [],
      })
    }
  }, [])

  const handleSearch = () => {
    const issueMonth = (document.getElementById("issueMonth") as HTMLInputElement)?.value ?? ""
    const strNo      = (document.getElementById("strNo")      as HTMLInputElement)?.value ?? ""
    const params     = new URLSearchParams()
    if (issueMonth) params.set("issueMonth", issueMonth)
    if (strNo)      params.set("strNo",      strNo)
    params.set("page", "1")
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flight-search-input-section">
      <div className="input-group">
        <label><span>Issue Month</span></label>
        <input
          type="text"
          className="month-year-picker"
          placeholder="Select Month"
          name="issueMonth"
          id="issueMonth"
          defaultValue={defaultIssueMonth ?? ""}
          suppressHydrationWarning
        />
      </div>
      <div className="input-group">
        <label><span>STR Number (Optional)</span></label>
        <input
          type="text"
          placeholder="Enter STR Number"
          name="strNo"
          id="strNo"
          defaultValue={defaultStrNo ?? ""}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>
      <div className="input-group">
        <button
          type="button"
          className="button primary"
          style={{ marginTop: 27 }}
          onClick={handleSearch}
        >
          Search
        </button>
      </div>
    </div>
  )
}