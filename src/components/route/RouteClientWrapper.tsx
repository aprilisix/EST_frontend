"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { RouteAddModal, RouteEditModal } from "./RouteModals"
import Pagination from "@/components/reports/shared/Pagination"
import {
  filterRoutes,
  sortRoutes,
  paginateRoutes,
  type RouteItem,
  type SortField,
  type SortOrder,
} from "@/data/mockRoute"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super" // TODO: เปลี่ยนเป็น session จริง

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

// sort indicator เหมือน JSP ↑ ↓
function SortIndicator({ field, sortBy, sortOrder }: { field: SortField; sortBy: SortField | ""; sortOrder: SortOrder }) {
  if (sortBy !== field) return null
  return <span>{sortOrder === "asc" ? " ↑" : " ↓"}</span>
}

export default function RouteClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Configs/Route`

  const [keyword, setKeyword] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState<SortField | "">("")
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc")
  const [showAddModal, setShowAddModal] = useState(false)
  const [editItem, setEditItem] = useState<RouteItem | null>(null)

  const filtered = filterRoutes({ keyword })
  const sorted = sortRoutes(filtered, sortBy, sortOrder)
  const { items, totalPages, perPage } = paginateRoutes(sorted, currentPage, PER_PAGE)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"

  const handleSearch = (kw: string) => { setKeyword(kw); setCurrentPage(1) }

  const handleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
    } else {
      setSortBy(field)
      setSortOrder("asc")
    }
    setCurrentPage(1)
  }

  const handleAdd = (data: Omit<RouteItem, "txid" | "createdDate" | "createdBy" | "modDate" | "modBy">) => {
    console.log("Add Route:", data) // TODO: call API
    setShowAddModal(false)
  }
  const handleEdit = (data: RouteItem) => {
    console.log("Edit Route:", data) // TODO: call API
    setEditItem(null)
  }
  const handleDelete = (txid: string) => {
    console.log("Delete Route txid:", txid) // TODO: call API
    setEditItem(null)
  }

  const si = { sortBy, sortOrder }

  return (
    <>
      {/* Page Title */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Configuration</span> <span><ChevronRight /></span>{" "}
              <span>Route</span>
            </h5>
          </div>
          {isSuperAdmin && (
            <div>
              <button className="button secondary" type="button" onClick={() => setShowAddModal(true)}>
                Add New
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Card */}
      <div className="container">
        <div className="card-container">
          {/* Search */}
          <div className="search-input-container">
            <div className="input-group">
              <input
                type="text"
                id="keyword"
                name="keyword"
                placeholder=""
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch(keyword)}
              />
            </div>
            <div className="input-group">
              <button type="button" className="button primary" onClick={() => handleSearch(keyword)}>
                Search
              </button>
            </div>
          </div>

          <Pagination
            pagination={pagination}
            formAction={formAction}
            extraParams={{ keyword: keyword || undefined }}
            onPageChange={(page) => setCurrentPage(page)}
          />

          {/* Table */}
          <div className="table-wrapper route-table">
            <div className="table-container">
              <div className="table-head">
                <div className="container">
                  <div className="row">
                    {(
                      [
                        { label: "From", field: "from" as SortField },
                        { label: "To", field: "to" as SortField },
                        { label: "Start Date", field: "startDate" as SortField },
                        { label: "End Date", field: "endDate" as SortField },
                        { label: "Status", field: "status" as SortField },
                        { label: "Created Datetime", field: "createdDatetime" as SortField },
                        { label: "Created by", field: "createdby" as SortField },
                        { label: "Changed Datetime", field: "changedDatetime" as SortField },
                        { label: "Changed by", field: "changedby" as SortField },
                      ] as { label: string; field: SortField }[]
                    ).map(({ label, field }) => (
                      <div key={field}>
                        <a href="javascript:void(0);" onClick={() => handleSort(field)}>
                          {label}
                          <SortIndicator field={field} {...si} />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="table-body">
                <div className="container">
                  {items.length === 0 ? (
                    <div className="row" style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}>
                      No data found
                    </div>
                  ) : (
                    items.map((item) => (
                      <div
                        className="row"
                        key={item.txid}
                        style={{ cursor: "pointer" }}
                        onClick={() => setEditItem(item)}
                      >
                        <div>{item.from}</div>
                        <div>{item.to}</div>
                        <div>{item.startDate}</div>
                        <div>{item.endDate}</div>
                        <div>{item.status}</div>
                        <div>{item.createdDate ?? ""}</div>
                        <div>{item.createdBy ?? ""}</div>
                        <div>{item.modDate ?? ""}</div>
                        <div>{item.modBy ?? ""}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAddModal && (
        <RouteAddModal onClose={() => setShowAddModal(false)} onSave={handleAdd} />
      )}
      {editItem && (
        <RouteEditModal
          item={editItem}
          isSuperAdmin={isSuperAdmin}
          onClose={() => setEditItem(null)}
          onSave={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </>
  )
}