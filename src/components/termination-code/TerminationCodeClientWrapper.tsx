"use client"

import { useState, } from "react"
import { useParams } from "next/navigation"
import { TerminationAddModal, TerminationEditModal } from "./TerminationCodeModals"
import Pagination from "@/components/reports/shared/Pagination"
import {
  filterTerminationCodes,
  paginateTerminationCodes,
  type TerminationItem,
} from "@/data/mockTerminationCode"
import type { PaginationMeta } from "@/types/report-types"
import { useQueryState } from "@/hooks/useQueryState"

const PER_PAGE = 10
const CURRENT_USER_ROLE = "Super"

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#tc_check_clip0)"><rect width="16" height="16" fill="white" fillOpacity="0.01" />
      <g clipPath="url(#tc_check_clip1)">
        <path d="M16 7.99902C16 10.1208 15.1571 12.1556 13.6569 13.6559C12.1566 15.1562 10.1217 15.999 8 15.999C5.87827 15.999 3.84344 15.1562 2.34315 13.6559C0.842855 12.1556 0 10.1208 0 7.99902C0 5.87729 0.842855 3.84246 2.34315 2.34217C3.84344 0.841878 5.87827 -0.000976562 8 -0.000976562C10.1217 -0.000976562 12.1566 0.841878 13.6569 2.34217C15.1571 3.84246 16 5.87729 16 7.99902ZM12.03 4.96902C11.9586 4.89784 11.8735 4.8418 11.7799 4.80424C11.6863 4.76668 11.5861 4.74838 11.4853 4.75044C11.3845 4.75249 11.2851 4.77485 11.1932 4.81619C11.1012 4.85753 11.0185 4.91699 10.95 4.99102L7.477 9.41602L5.384 7.32202C5.24183 7.18954 5.05378 7.11742 4.85948 7.12085C4.66518 7.12428 4.47979 7.20299 4.34238 7.3404C4.20497 7.47781 4.12625 7.6632 4.12283 7.8575C4.1194 8.0518 4.19152 8.23985 4.324 8.38202L6.97 11.029C7.04128 11.1002 7.12616 11.1562 7.21958 11.1939C7.313 11.2315 7.41305 11.2499 7.51375 11.2481C7.61444 11.2462 7.71374 11.2241 7.8057 11.183C7.89766 11.1419 7.9804 11.0828 8.049 11.009L12.041 6.01902C12.1771 5.87752 12.2523 5.6883 12.2504 5.49198C12.2485 5.29566 12.1698 5.10791 12.031 4.96902H12.03Z" fill="#0F5132" />
      </g>
    </g>
    <defs>
      <clipPath id="tc_check_clip0"><rect width="16" height="16" fill="white" /></clipPath>
      <clipPath id="tc_check_clip1"><rect width="16" height="16" fill="white" /></clipPath>
    </defs>
  </svg>
)

export default function TerminationCodeClientWrapper() {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const formAction = `/HREST/${system}/Settings/Configs/TerminationCode`

  // ใช้ useQueryState
  const { currentPage, perPage, keyword, search, goToPage } = useQueryState(PER_PAGE)

  const [showAddModal, setShowAddModal] = useState(false)
  const [editItem, setEditItem] = useState<TerminationItem | null>(null)
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"

  const filtered = filterTerminationCodes({ keyword })
  const { items, totalPages } = paginateTerminationCodes(filtered, currentPage, perPage)
  const pagination: PaginationMeta = { currentPage, perPage, totalPages }

  return (
    <>
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Configuration</span> <span><ChevronRight /></span>{" "}
              <span>Termination Code</span>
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
            onPageChange={goToPage}
          />

          <div className="table-wrapper termination-code-table">
            <div className="table-container">
              <div className="table-head">
                <div className="container">
                  <div className="row">
                    <div>Code</div>
                    <div>Description</div>
                    <div>YOS Min &gt;=</div>
                    <div>YOS Max</div>
                    <div>R1 100% D</div>
                    <div>R2 100% MSP</div>
                    <div>ZLR1</div>
                    <div>ZLR2</div>
                    <div>ZHR2</div>
                    <div>Status</div>
                    <div>Created Datetime</div>
                    <div>Created by</div>
                    <div>Changed Datetime</div>
                    <div>Changed by</div>
                  </div>
                </div>
              </div>
              <div className="table-body">
                <div className="container">
                  {items.length === 0 ? (
                    <div className="row" style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}>No data found</div>
                  ) : items.map((item) => (
                    <div className="row" key={item.txid} style={{ cursor: "pointer" }} onClick={() => setEditItem(item)}>
                      <div>{item.code}</div>
                      <div>{item.desc}</div>
                      <div>{item.yosMin}</div>
                      <div>{item.yosMax}</div>
                      <div>{item.r1100d === "Y" ? <CheckIcon /> : "\u00a0"}</div>
                      <div>{item.r2100msp === "Y" ? <CheckIcon /> : "\u00a0"}</div>
                      <div>{item.zLR1 === "Y" ? <CheckIcon /> : "\u00a0"}</div>
                      <div>{item.zLR2 === "Y" ? <CheckIcon /> : "\u00a0"}</div>
                      <div>{item.zHR2 === "Y" ? <CheckIcon /> : "\u00a0"}</div>
                      <div>{item.status}</div>
                      <div>{item.createdDate ?? ""}</div>
                      <div>{item.createdBy ?? ""}</div>
                      <div>{item.modDate && item.modDate !== "null" ? item.modDate : ""}</div>
                      <div>{item.modBy && item.modBy !== "null" ? item.modBy : ""}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showAddModal && (
        <TerminationAddModal
          onClose={() => setShowAddModal(false)}
          onSave={(data) => { console.log("Add TerminationCode:", data); setShowAddModal(false) }}
        />
      )}
      {editItem && (
        <TerminationEditModal
          item={editItem}
          isSuperAdmin={isSuperAdmin}
          onClose={() => setEditItem(null)}
          onSave={(data) => { console.log("Edit TerminationCode:", data); setEditItem(null) }}
          onDelete={(txid) => { console.log("Delete TerminationCode:", txid); setEditItem(null) }}
        />
      )}
    </>
  )
}