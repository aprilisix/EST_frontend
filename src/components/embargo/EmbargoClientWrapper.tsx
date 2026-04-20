"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import EmbargoTableClient from "./EmbargoTableClient"
import { EmbargoAddModal, EmbargoEditModal, EmbargoDeleteModal } from "@/components/embargo"
import Pagination from "@/components/reports/shared/Pagination"
import { useQueryState } from "@/hooks/useQueryState"
import { filterEmbargos, paginateEmbargos, type EmbargoItem } from "@/data/mockEmbargo"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super"

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

export default function EmbargoClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Master/Embargo`

  const { currentPage, perPage, keyword, goToPage, search } = useQueryState(PER_PAGE)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editItem, setEditItem] = useState<EmbargoItem | null>(null)

  const filtered = filterEmbargos({ keyword })
  const { items, totalPages } = paginateEmbargos(filtered, currentPage, perPage)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"

  return (
    <main className="master-data-container embargo-city">
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Master Data</span> <span><ChevronRight /></span>{" "}
              <span>Embargo</span>
            </h5>
          </div>
          {isSuperAdmin && (
            <div>
              <button type="button" className="button secondary" onClick={() => setShowAddModal(true)}>Add</button>
            </div>
          )}
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          <div className="search-input-container">
            <div className="input-group">
              <input type="text" id="keyword" name="keyword" placeholder=""
                defaultValue={keyword}
                onKeyDown={(e) => e.key === "Enter" && search((e.target as HTMLInputElement).value)} />
            </div>
            <div className="input-group">
              <button type="button" className="button primary"
                onClick={() => search((document.getElementById("keyword") as HTMLInputElement)?.value ?? "")}>
                Search
              </button>
            </div>
          </div>

          <Pagination pagination={pagination} formAction={formAction} onPageChange={goToPage} />

          <EmbargoTableClient items={items} onRowClick={setEditItem} />
        </div>
      </div>

      {showAddModal && (
        <EmbargoAddModal
          onClose={() => setShowAddModal(false)}
          onSave={(data) => { console.log("Add:", data); setShowAddModal(false) }}
        />
      )}
      {editItem && (
        <EmbargoEditModal
          item={editItem}
          isSuperAdmin={isSuperAdmin}
          onClose={() => setEditItem(null)}
          onSave={(data) => { console.log("Edit:", data); setEditItem(null) }}
          onDelete={(txId) => { console.log("Delete:", txId); setEditItem(null) }}
        />
      )}
    </main>
  )
}