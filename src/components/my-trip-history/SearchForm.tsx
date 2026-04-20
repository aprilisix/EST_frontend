"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"

declare const $: any
declare const toastr: any

const MONTHS = [
  { value: "-1", label: "Select" },
  { value: "01", label: "January" }, { value: "02", label: "February" },
  { value: "03", label: "March" },   { value: "04", label: "April" },
  { value: "05", label: "May" },     { value: "06", label: "June" },
  { value: "07", label: "July" },    { value: "08", label: "August" },
  { value: "09", label: "September" },{ value: "10", label: "October" },
  { value: "11", label: "November" }, { value: "12", label: "December" },
]

const currentYear = new Date().getFullYear()
const YEARS = [
  { value: "-1",                        label: "Select" },
  { value: String(currentYear),         label: String(currentYear) },
  { value: String(currentYear - 1),     label: String(currentYear - 1) },
  { value: String(currentYear - 2),     label: String(currentYear - 2) },
]

export default function SearchForm({
  defaultMonth,
  defaultYear,
  defaultStrNumber,
}: {
  defaultMonth?:     string
  defaultYear?:      string
  defaultStrNumber?: string
}) {
  const router      = useRouter()
  const pathname    = usePathname()

  const [month,     setMonth]     = useState(defaultMonth     ?? "-1")
  const [year,      setYear]      = useState(defaultYear      ?? "-1")
  const [strNumber, setStrNumber] = useState(defaultStrNumber ?? "")

  // init select2
  useEffect(() => {
    if (typeof $ !== "undefined" && $.fn?.select2) {
      $(".select-2").select2({ minimumResultsForSearch: 10 })
    }
  }, [])

  const handleSearch = () => {
    // select2 ต้องอ่านผ่าน jQuery — getElementById ได้ค่าผิด
    const monthVal = (typeof $ !== "undefined"
      ? $("#issueMonth").val()
      : (document.getElementById("issueMonth") as HTMLSelectElement)?.value
    ) as string ?? "-1"

    const yearVal = (typeof $ !== "undefined"
      ? $("#year").val()
      : (document.getElementById("year") as HTMLSelectElement)?.value
    ) as string ?? "-1"

    const strVal = strNumber

    if ((monthVal !== "-1" && yearVal === "-1") || (monthVal === "-1" && yearVal !== "-1")) {
      if (typeof toastr !== "undefined") {
        toastr.error("Please select both Issue Month and Year")
      } else {
        alert("Please select both Issue Month and Year")
      }
      return
    }

    const params = new URLSearchParams()
    if (monthVal !== "-1") params.set("issueMonth", monthVal)
    if (yearVal  !== "-1") params.set("year",       yearVal)
    if (strVal)            params.set("strNumber",  strVal)
    params.set("page", "1")
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flight-search-input-section">
      {/* Issue Month */}
      <div className="input-group">
        <label><span>Issue Month</span></label>
        <select
          className="select-2 destination"
          id="issueMonth"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
          suppressHydrationWarning
        >
          {MONTHS.map((m) => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>
      </div>

      {/* Year */}
      <div className="input-group">
        <label><span>Year</span></label>
        <select
          className="select-2 destination"
          id="year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          suppressHydrationWarning
        >
          {YEARS.map((y) => (
            <option key={y.value} value={y.value}>{y.label}</option>
          ))}
        </select>
      </div>

      {/* STR Number */}
      <div className="input-group">
        <label><span>STR Number (Optional)</span></label>
        <input
          type="text"
          placeholder="Enter STR Number"
          value={strNumber}
          onChange={(e) => setStrNumber(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
      </div>

      {/* Search Button */}
      <div className="input-group btn-search-my-trip-history">
        <button type="button" className="button primary" onClick={handleSearch}>
          Search
        </button>
      </div>
    </div>
  )
}