"use client"

import { useState, useEffect } from "react"
import { TicketRightsModel } from "./types"
import { R2100Table } from "./R2100Table"

declare const $: any

export function R2100Section({
  r2100,
  rightsOfYears,
}: {
  r2100: Record<string, TicketRightsModel[]>
  rightsOfYears: string[]
}) {
  const [selectedYear, setSelectedYear] = useState(rightsOfYears[0] ?? "")
  const items = r2100[selectedYear] ?? []

  useEffect(() => {
    const $sel = $("#r2100-year-select")
    $sel.select2({ minimumResultsForSearch: Infinity })
    $sel.on("change", (e: any) => setSelectedYear(e.target.value))

    return () => {
      $sel.select2("destroy")
      $sel.off("change")
    }
  }, [])

  return (
    <>
      <div className="select-route" style={{ marginBottom: 16 }}>
        <div className="input-group">
          <div
            className="col-2"
            style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, width: "30%" }}
          >
            <h2>R2 100%</h2>
            <div style={{ width: 150 }} suppressHydrationWarning>
              <select
                id="r2100-year-select"
                className="select-2 destination"
                defaultValue={selectedYear}
                suppressHydrationWarning
              >
                {rightsOfYears.map((year) => (
                  <option key={year} value={year} suppressHydrationWarning>{year}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <R2100Table items={items} year={selectedYear} />
    </>
  )
}