"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import ServiceCargoTableClient from "./ServiceCargoTableClient"
import { ServiceCargoAddModal, ServiceCargoEditModal } from "./ServiceCargoModals"
import Pagination from "@/components/reports/shared/Pagination"
import { useQueryState } from "@/hooks/useQueryState"
import {
  filterServiceCargos,
  paginateServiceCargos,
  type ServiceCargoItem,
} from "@/data/mockServiceCargo"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

export default function ServiceCargoClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Master/ServiceCargo`

  const { currentPage, perPage, goToPage } = useQueryState(PER_PAGE)
  const [persNo, setPersNo] = useState("")
  const [activePersNo, setActivePersNo] = useState("")
  const [showAddModal, setShowAddModal] = useState(false)
  const [editItem, setEditItem] = useState<ServiceCargoItem | null>(null)

  const filtered = filterServiceCargos({ persNo: activePersNo })
  const { items, totalPages } = paginateServiceCargos(filtered, currentPage, perPage)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }

  return (
    <main className="master-data-container">
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Master Data</span> <span><ChevronRight /></span>{" "}
              <span>Service Cargo</span>
            </h5>
          </div>
          <div>
            <button className="button secondary" type="button" onClick={() => setShowAddModal(true)}>
              Add New
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          {/* Filter */}
          <div className="search-input-container">
            <div className="input-group">
              <label><span>Pers No.</span></label>
              <input type="text" id="persNo" name="persNo" placeholder=""
                value={persNo} onChange={(e) => setPersNo(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && setActivePersNo(persNo)} />
            </div>
            <div className="input-group">
              <button className="button primary" type="button" onClick={() => setActivePersNo(persNo)}>
                Search
              </button>
            </div>
          </div>

          {/* Pagination area */}
          <div className="table-option">
            <div className="d-flex justify-content-end align-items-center">
              <input type="hidden" id="currentPerPage" value={perPage} />
              <Pagination pagination={pagination} formAction={formAction} onPageChange={goToPage} />
            </div>
          </div>

          {/* Table */}
          <ServiceCargoTableClient items={items} onRowClick={setEditItem} />
        </div>
      </div>

      {showAddModal && (
        <ServiceCargoAddModal
          onCloseAction={() => setShowAddModal(false)}
          onSaveAction={(data) => { console.log("Add ServiceCargo:", data); setShowAddModal(false) }}
        />
      )}
      {editItem && (
        <ServiceCargoEditModal
          item={editItem}
          onCloseAction={() => setEditItem(null)}
          onSaveAction={(data) => { console.log("Edit ServiceCargo:", data); setEditItem(null) }}
          onConfirmCancelAction={() => { console.log("Cancel:", editItem?.txid); setEditItem(null) }}
          onConfirmApproveAction={() => { console.log("Approve:", editItem?.txid); setEditItem(null) }}
        />
      )}
    </main>
  )
}