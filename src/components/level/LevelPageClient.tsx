"use client"

import { useState, useMemo, useRef } from "react"
import LevelTableClient from "@/components/level/LevelTableClient"
import Pagination from "@/components/reports/shared/Pagination"
import { ImportLevelModal } from "@/components/level/LevelModals"
import { useQueryState } from "@/hooks/useQueryState"
import type { StaffLevelItem } from "@/data/levelData"
import type { PaginationMeta } from "@/types/report-types"
import useSelect2Modal from "@/hooks/useSelect2Modal"

interface Props {
  initialItems: StaffLevelItem[]
  typeOptions: string[]
  isSuperAdmin: boolean
}

const CHEVRON_SVG = (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_1316_15564)">
      <rect width="12" height="12" fill="white" fillOpacity="0.01" />
      <path d="M1.5 3.75L6 8.25L10.5 3.75" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="clip0_1316_15564">
        <rect width="12" height="12" fill="white" />
      </clipPath>
    </defs>
  </svg>
)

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

export default function LevelPageClient({ initialItems, typeOptions, isSuperAdmin }: Props) {
  const { currentPage, perPage, goToPage } = useQueryState(10)

  const [filterType, setFilterType] = useState("")
  const [filterPerNo, setFilterPerNo] = useState("")
  const [appliedType, setAppliedType] = useState("")
  const [appliedPerNo, setAppliedPerNo] = useState("")

  const [showImportModal, setShowImportModal] = useState(false)
  const [showActionsDropdown, setShowActionsDropdown] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(containerRef)

  // Filter
  const filtered = useMemo(() => {
    return initialItems.filter((item) => {
      const matchType = appliedType ? item.levelType === appliedType : true
      const matchPerNo = appliedPerNo ? item.perNo.includes(appliedPerNo) : true
      return matchType && matchPerNo
    })
  }, [initialItems, appliedType, appliedPerNo])

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
  const paginated = filtered.slice((currentPage - 1) * perPage, currentPage * perPage)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }

  const handleSearch = () => {
    setAppliedType(filterType)
    setAppliedPerNo(filterPerNo)
    goToPage(1)
  }

  const handleImport = (type: string, file: File) => {
    setIsLoading(true)
    setShowImportModal(false)
    // Mock: simulate upload
    setTimeout(() => {
      console.log("Import", { type, file: file.name })
      setIsLoading(false)
      alert(`Imported ${file.name} (Type: ${type})`)
    }, 1000)
  }

  const handleExport = () => {
    // Mock: in real app submit form with export action
    console.log("Export", { type: appliedType, perNo: appliedPerNo })
    alert("Export Excel (mock)")
  }

  return (
    <main className="master-data-container master-data-level">
      {/* Loading */}
      <div id="loading-container">{isLoading && <span>Loading...</span>}</div>

      {/* Page Title */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span>{BREADCRUMB_SVG}</span>{" "}
              <span>Master Data</span> <span>{BREADCRUMB_SVG}</span>{" "}
              <span>Level</span>
            </h5>
          </div>

          {isSuperAdmin && (
            <div className="button-row justify-content-end">
              <a href="/files/level_template_v2.xlsx" className="button secondary">
                Download Template
              </a>

              <div className="button-dropdown-group level-btn-export">
                <button
                  className="button dropdown"
                  onClick={() => setShowActionsDropdown((p) => !p)}
                >
                  <span>Actions</span> <span>{CHEVRON_SVG}</span>
                </button>
                {showActionsDropdown && (
                  <ul>
                    <li>
                      <button
                        className="button ghost"
                        onClick={() => {
                          setShowActionsDropdown(false)
                          setShowImportModal(true)
                        }}
                      >
                        Import
                      </button>
                    </li>
                    <li>
                      <button
                        className="button ghost"
                        onClick={() => {
                          setShowActionsDropdown(false)
                          handleExport()
                        }}
                      >
                        Export Excel
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="container">
        <div className="card-container">
          {/* Search */}
          <div ref={containerRef} className="search-input-container">
            <div className="input-group" suppressHydrationWarning>
              <label><span>Type</span></label>
              <select
                suppressHydrationWarning
                className="select-2"
                id="filterType"
                name="filterType"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option suppressHydrationWarning disabled value="">Select</option>
                {typeOptions.map((t) => (
                  <option suppressHydrationWarning key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="input-group">
              <label><span>Per No</span></label>
              <input
                id="filterPerNo"
                type="text"
                name="filterPerNo"
                value={filterPerNo}
                onChange={(e) => setFilterPerNo(e.target.value)}
              />
            </div>
            <div className="input-group">
              <button type="button" className="button primary" onClick={handleSearch}>
                Search
              </button>
            </div>
          </div>

          {/* Pagination (top) */}
          <Pagination
            pagination={pagination}
            onPageChange={goToPage}
          />

          {/* Hidden inputs (kept for structural parity with JSP) */}
          <input type="hidden" id="perPage" name="perPage" value={perPage} readOnly />
          <input type="hidden" id="currentPage" name="currentPage" value={currentPage} readOnly />

          {/* Table */}
          <LevelTableClient items={paginated} />
        </div>
      </div>

      {/* Import Modal */}
      {showImportModal && (
        <ImportLevelModal
          typeOptions={typeOptions}
          onClose={() => setShowImportModal(false)}
          onImport={handleImport}
        />
      )}
    </main>
  )
}