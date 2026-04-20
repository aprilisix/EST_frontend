"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import CodeDescTableClient from "@/components/shared/CodeDescTableClient"
import { CodeDescAddModal, CodeDescEditModal } from "@/components/shared/CodeDescModals"
import Pagination from "@/components/reports/shared/Pagination"
import { filterCodeDescItems, paginateCodeDescItems, type CodeDescItem } from "@/data/codeDescItem"
import { mockSpecialCodes } from "@/data/mockSpecialCode"
import type { PaginationMeta } from "@/types/report-types"
import { useQueryState } from "@/hooks/useQueryState"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super"

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

export default function SpecialCodeClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Configs/SpecialCode`

  const { currentPage, perPage, keyword, search, goToPage } = useQueryState(PER_PAGE)

  const [showAddModal, setShowAddModal] = useState(false)
  const [editItem, setEditItem] = useState<CodeDescItem | null>(null)

  const filtered = filterCodeDescItems(mockSpecialCodes, keyword)
  const { items, totalPages } = paginateCodeDescItems(filtered, currentPage, perPage)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"

  const handleAdd = (data: { code: string; desc: string }) => {
    console.log("Add SpecialCode:", data) // TODO: call API
    setShowAddModal(false)
  }
  const handleEdit = (data: { txid: string; desc: string }) => {
    console.log("Edit SpecialCode:", data) // TODO: call API
    setEditItem(null)
  }
  const handleDelete = (txid: string) => {
    console.log("Delete SpecialCode txid:", txid) // TODO: call API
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
              <span>Special Code</span>
            </h5>
          </div>
          {isSuperAdmin && (
            <div>
              <button className="button secondary" type="button" onClick={() => setShowAddModal(true)}>Add New</button>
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
                id="keyword"
                name="keyword"
                placeholder=""
                value={keyword}
                onChange={(e) => search(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && search(keyword)}
              />
            </div>
            <div className="input-group">
              <button type="button" className="button primary" onClick={() => search(keyword)}>Search</button>
            </div>
          </div>

          <Pagination
            pagination={pagination}
            formAction={formAction}
            extraParams={{ keyword: keyword || undefined }}
            onPageChange={goToPage} // เรียก goToPage ของ useQueryState
          />

          <CodeDescTableClient codeLabel="Special Code" items={items} onRowClick={setEditItem} />
        </div>
      </div>

      {showAddModal && (
        <CodeDescAddModal
          title="Add Special Code"
          codeLabel="Special Code"
          codeMaxLength={10}
          descMaxLength={200}
          onClose={() => setShowAddModal(false)}
          onSave={handleAdd}
        />
      )}
      {editItem && (
        <CodeDescEditModal
          title="Edit Special Code"
          codeLabel="Special Code"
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