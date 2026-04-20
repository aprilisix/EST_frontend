"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import CodeDescTableClient from "@/components/shared/CodeDescTableClient"
import { CodeDescAddModal, CodeDescEditModal } from "@/components/shared/CodeDescModals"
import Pagination from "@/components/reports/shared/Pagination"
import {
  filterCodeDescItems,
  paginateCodeDescItems,
  type CodeDescItem,
} from "@/data/codeDescItem"
import { mockPenaltyCodes } from "@/data/mockPenaltyCode"
import type { PaginationMeta } from "@/types/report-types"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super" // TODO: เปลี่ยนเป็น session จริง

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

export default function PenaltyCodeClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Configs/PenaltyCode`

  const [keyword, setKeyword] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editItem, setEditItem] = useState<CodeDescItem | null>(null)

  const filtered = filterCodeDescItems(mockPenaltyCodes, keyword)
  const { items, totalPages, perPage } = paginateCodeDescItems(filtered, currentPage, PER_PAGE)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"

  const handleSearch = (kw: string) => { setKeyword(kw); setCurrentPage(1) }
  const handleAdd = (data: { code: string; desc: string }) => {
    console.log("Add PenaltyCode:", data) // TODO: call API
    setShowAddModal(false)
  }
  const handleEdit = (data: { txid: string; desc: string }) => {
    console.log("Edit PenaltyCode:", data) // TODO: call API
    setEditItem(null)
  }
  const handleDelete = (txid: string) => {
    console.log("Delete PenaltyCode txid:", txid) // TODO: call API
    setEditItem(null)
  }

  return (
    <>
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Configuration</span> <span><ChevronRight /></span>{" "}
              <span>Penalty Code</span>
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

      <div className="container">
        <div className="card-container">
          <div className="search-input-container">
            <div className="input-group">
              <input
                type="text"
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

          <CodeDescTableClient
            codeLabel="Penalty Code"
            items={items}
            onRowClick={setEditItem}
          />
        </div>
      </div>

      {showAddModal && (
        <CodeDescAddModal
          title="Add Penalty Code"
          codeLabel="Penalty Code"
          codeMaxLength={10}
          descMaxLength={200}
          onClose={() => setShowAddModal(false)}
          onSave={handleAdd}
        />
      )}

      {editItem && (
        <CodeDescEditModal
          title="Edit Penalty Code"
          codeLabel="Penalty Code"
          item={editItem}
          descMaxLength={200}
          isSuperAdmin={isSuperAdmin}
          onClose={() => setEditItem(null)}
          onSave={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </>
  )
}