"use client"

import { useState, useMemo, useRef } from "react"
import Pagination from "@/components/reports/shared/Pagination"
import PriorityTableClient from "@/components/priority/PriorityTableClient"
import PriorityActionsDropdown from "@/components/priority/PriorityActionsDropdown"
import { useQueryState } from "@/hooks/useQueryState"
import type { PriorityInfoItem } from "@/data/priorityData"
import { systemOptions } from "@/data/priorityData"
import type { PaginationMeta } from "@/types/report-types"
import useSelect2Modal from "@/hooks/useSelect2Modal"

const BREADCRUMB_SVG = (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z"
      fill="#212529"
    />
  </svg>
)

interface Props {
  initialItems: PriorityInfoItem[]
  isSuperAdmin: boolean
}

export default function PriorityPageClient({ initialItems, isSuperAdmin }: Props) {
  const { currentPage, perPage, goToPage } = useQueryState(10)

  const [filterSystem, setFilterSystem] = useState("")
  const [appliedSystem, setAppliedSystem] = useState("")

  const containerRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(containerRef)

  const handleSearch = () => {
    setAppliedSystem(filterSystem)
    goToPage(1)
  }

  const handleImport = (systemName: string, file: File) => {
    console.log("Import Priority", { systemName, file: file.name })
    alert(`Imported ${file.name} for ${systemName}`)
  }

  const handleExport = () => {
    console.log("Export Priority", { system: appliedSystem })
    alert(`Export Excel (system: ${appliedSystem || "ALL"})`)
  }

  const filtered = useMemo(() => {
    if (!appliedSystem) return initialItems
    return initialItems.filter((item) => item.systemName === appliedSystem)
  }, [initialItems, appliedSystem])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)

  const pagination: PaginationMeta = { currentPage, perPage, totalPages }

  return (
    <main className="master-data-priority">
      {/* Breadcrumb + Actions */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span>{BREADCRUMB_SVG}</span>{" "}
              <span>Master Data</span> <span>{BREADCRUMB_SVG}</span>{" "}
              <span>Priority</span>
            </h5>
          </div>

          {isSuperAdmin && (
            <PriorityActionsDropdown
              currentSystem={appliedSystem}
              onImport={handleImport}
              onExport={handleExport}
            />
          )}
        </div>
      </div>

      <div ref={containerRef} className="container">
        <div className="card-container">
          {/* Search */}
          <div className="search-input-container">
            <div className="input-group" suppressHydrationWarning>
              <label><span>Type</span></label>
              <select
                suppressHydrationWarning
                id="select-system"
                className="select-2 w-100"
                name="filterSystem"
                value={filterSystem}
                onChange={(e) => setFilterSystem(e.target.value)}
              >
                <option suppressHydrationWarning disabled value="">Select</option>
                {systemOptions.map((s) => (
                  <option suppressHydrationWarning key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="input-group">
              <input type="hidden" id="select-action" name="action" value="filter" readOnly />
              <button type="button" className="button primary w-100" onClick={handleSearch}>
                Search
              </button>
            </div>
            <div className="input-group">&nbsp;</div>
          </div>

          {/* Pagination */}
          <Pagination
            pagination={pagination}
            onPageChange={goToPage}
          />
          <input type="hidden" id="perPage" name="perPage" value={perPage} readOnly />
          <input type="hidden" id="currentPage" name="currentPage" value={currentPage} readOnly />

          {/* Table */}
          <PriorityTableClient items={paginated} />
        </div>
      </div>
    </main>
  )
}