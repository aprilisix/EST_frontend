"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import AuthorizeFilterClient from "./AuthorizeFilterClient"
import AuthorizeTableClient from "./AuthorizeTableClient"
import { AuthorizeAddModal, AuthorizeEditModal } from "./AuthorizeModals"
import Pagination from "@/components/reports/shared/Pagination"
import {
  filterAuthorizeItems,
  paginateAuthorize,
  type AuthorizeItem,
  type AuthorizeRole,
  type AuthorizeStatus,
} from "@/data/mockAuthorize"
import type { PaginationMeta } from "@/types/report-types"
import { useQueryState } from "@/hooks/useQueryState" 

const PER_PAGE = 10

const CURRENT_USER_ROLE = "Super"

export default function AuthorizeClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Authorize`


  const { currentPage, perPage, keyword, search } = useQueryState(PER_PAGE)

  // ── Modal state ───────────────────────────────────────────────
  const [showAddModal, setShowAddModal] = useState(false)
  const [editItem, setEditItem] = useState<AuthorizeItem | null>(null)

  // ── Derived data ──────────────────────────────────────────────
  const filtered = filterAuthorizeItems({ keyword })

  const { items, totalPages } = paginateAuthorize(
    filtered,
    currentPage,
    perPage
  )

  const pagination: PaginationMeta = { currentPage, perPage, totalPages }
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"

  // ── Handlers ─────────────────────────────────────────────────
  const handleSearch = (kw: string) => {
    search(kw) // ✅ ใช้แทน setState
  }

  const handleAdd = (data: {
    perNo: string
    role: AuthorizeRole
    activeStatus: AuthorizeStatus
  }) => {
    console.log("Add:", data)
    setShowAddModal(false)
  }

  const handleEdit = (data: {
    perNo: string
    role: AuthorizeRole
    activeStatus: AuthorizeStatus
  }) => {
    console.log("Edit:", data)
    setEditItem(null)
  }

  const handleDelete = (perNo: string) => {
    console.log("Delete:", perNo)
    setEditItem(null)
  }

  return (
    <>
      {/* ── Page Title ── */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>Authorize</h5>
          </div>
          {isSuperAdmin && (
            <div>
              <button
                className="button secondary"
                type="button"
                onClick={() => setShowAddModal(true)}
              >
                Add New
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Main Card ── */}
      <div className="container">
        <div className="card-container">

          <AuthorizeFilterClient
            keyword={keyword}
            onSearch={handleSearch}
          />

          <div className="d-flex justify-content-end align-items-center">
            <div className="info pt-2" style={{ marginRight: 8 }}>
              Total {totalPages} pages
            </div>

            <Pagination
              pagination={pagination}
              extraParams={{ keyword: keyword || undefined }}
            />
          </div>

          <AuthorizeTableClient items={items} onRowClick={setEditItem} />
        </div>
      </div>

      {/* ── Modals ── */}
      {showAddModal && (
        <AuthorizeAddModal
          onClose={() => setShowAddModal(false)}
          onSave={handleAdd}
        />
      )}

      {editItem && (
        <AuthorizeEditModal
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