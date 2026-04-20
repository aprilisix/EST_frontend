"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useState } from "react"
import type { TicketByAdminEmployee } from "@/data/mockTicketByAdminTabs"

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

export type TabKey = "TicketOnHand" | "StrHistory" | "RightsRemaining" | "TicketRequisition" | "FamilyInfo" | "ChangeFlight" | "CancelFlight"

interface Tab { key: TabKey; label: string; path: string; requireAdmin?: boolean; requireNotClose?: boolean; devOnly?: boolean }

function buildTabs(system: string, perno: string): Tab[] {
  const base = `/HREST/${system}/Settings/Master/TicketByAdmin`
  const q    = perno ? `?perno=${perno}` : ""
  return [
    { key: "TicketOnHand",      label: "Ticket On Hand",      path: `${base}/TicketOnHand${q}`,      requireAdmin: true, devOnly: true },
    { key: "StrHistory",        label: "STR History",          path: `${base}/StrHistory${q}`,        requireAdmin: true },
    { key: "RightsRemaining",   label: "Rights Remaining",     path: `${base}/RightsRemaining${q}`,   requireAdmin: true },
    { key: "TicketRequisition", label: "Ticket Requisition",   path: `${base}/TicketRequisition${q}`, requireAdmin: true, requireNotClose: true },
    { key: "FamilyInfo",        label: "Family Info",          path: `${base}/FamilyInfo${q}` },
    { key: "ChangeFlight",      label: "Change Flight",        path: `${base}/ChangeFlight${q}`,      requireAdmin: true, requireNotClose: true },
    { key: "CancelFlight",      label: "Cancel Flight",        path: `${base}/CancelFlight${q}`,      requireAdmin: true, requireNotClose: true },
  ]
}

interface Props {
  system: string
  perno: string
  employee: TicketByAdminEmployee | null
  activeTab: TabKey
  pageTitle: string   // "Ticket" | "Ticket On Hand" | etc.
  userRole: string    // "Super" | "HR" | "Admin" | etc.
}

export default function TicketByAdminHeader({ system, perno, employee, activeTab, pageTitle, userRole }: Props) {
  const router  = useRouter()
  const [inputPerno, setInputPerno] = useState(perno)
  const isAdmin = ["Super", "Admin"].includes(userRole)

  const handleSearch = () => {
    if (!inputPerno.trim()) return
    router.push(`/HREST/${system}/Settings/Master/TicketByAdmin/StrHistory?perno=${encodeURIComponent(inputPerno.trim())}`)
  }

  const tabs = buildTabs(system, perno).filter((t) => {
    if (t.requireAdmin && !isAdmin) return false
    if (t.requireNotClose && employee?.isClose) return false
    return true
  })

  return (
    <>
      {/* Page title */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Master Data</span> <span><ChevronRight /></span>{" "}
              <span>{pageTitle}</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Search + info-box */}
        <div className="search-input-ticket">
          <div className="search-group">
            <div className="input-group">
              <label><span>Personnel Number</span></label>
              <input type="text" id="personnelNumber" name="personnelNumber"
                placeholder="" value={inputPerno}
                onChange={(e) => setInputPerno(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()} />
            </div>
            <div className="input-group">
              <input type="hidden" name="page" value="SEARCH" />
              <button className="button primary" type="button" onClick={handleSearch}
                style={{ marginTop: "27px" }}>Search</button>
            </div>
          </div>

          {/* info-box — แสดงหลัง search สำเร็จ */}
          {employee && (
            <div className="info-box">
              <div className="input-group">
                <label><span>Personnel Type</span></label>
                <strong>{employee.isActive === "Y" ? "E-Staff" : "Ex-Staff"}</strong>
              </div>
              <div className="input-group">
                <label><span>Personnel No.</span></label>
                <strong>{employee.perno}</strong>
              </div>
              <div className="input-group">
                <label><span>Name</span></label>
                <strong>{employee.employeeName}</strong>
              </div>
              <div className="input-group">
                <label><span>Function</span></label>
                <strong>{employee.functionName}</strong>
              </div>
            </div>
          )}
        </div>

        {employee && (
          <div className="tab-list">
            {tabs.map((tab) => (
              <Link
                key={tab.key}
                href={tab.path}
                className={activeTab === tab.key ? "active" : ""}
              >
                {tab.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  )
}