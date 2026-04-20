"use client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { TicketByAdminEmployee } from "@/data/mockTicketByAdminFlight"
import EmployeeInfoBox from "./EmployeeInfoBox"

interface Props {
  system:       string
  employee:     TicketByAdminEmployee
  defaultPerno: string
}

export default function PersonnelSearchForm({ system, employee, defaultPerno }: Props) {
  const router = useRouter()
  const [perno, setPerno] = useState(defaultPerno)

  const handleSearch = () => {
    if (!perno.trim()) return
    router.push(
      `/HREST/${system}/Settings/Master/TicketByAdmin?page=SEARCH&perno=${encodeURIComponent(perno.trim())}`
    )
  }

  return (
    <div className="search-input-ticket">
      <div className="search-group">
        <div className="input-group">
          <label><span>Personnel Number</span></label>
          <input
            type="text"
            placeholder=""
            id="personnelNumber"
            value={perno}
            onChange={(e) => setPerno(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
        </div>
        <div className="input-group">
          <button
            className="button primary"
            type="button"
            style={{ marginTop: "27px" }}
            onClick={handleSearch}
          >
            Search
          </button>
        </div>
      </div>
      <EmployeeInfoBox employee={employee} />
    </div>
  )
}