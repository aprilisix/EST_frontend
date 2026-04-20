"use client"

import type { AuthorizeItem } from "@/data/mockAuthorize"

function formatDateTime(iso: string | null) {
  if (!iso) return "-"
  try {
    const d = new Date(iso)
    const dd = String(d.getDate()).padStart(2, "0")
    const mm = String(d.getMonth() + 1).padStart(2, "0")
    const yyyy = d.getFullYear()
    const hh = String(d.getHours()).padStart(2, "0")
    const min = String(d.getMinutes()).padStart(2, "0")
    return `${dd}/${mm}/${yyyy} ${hh}:${min}`
  } catch {
    return iso
  }
}

interface Props {
  items: AuthorizeItem[]
  onRowClick: (item: AuthorizeItem) => void
}

export default function AuthorizeTableClient({ items, onRowClick }: Props) {
  return (
    <div className="table-wrapper">
      <div className="table-container">
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>Pers No.</div>
              <div>Role</div>
              <div>Status</div>
              <div>Created by</div>
              <div>Created Datetime</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container">
            {items.length === 0 ? (
              <div
                className="row"
                style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}
              >
                No data found
              </div>
            ) : (
              items.map((item) => (
                <div
                  className="row"
                  key={item.perNo}
                  style={{ cursor: "pointer" }}
                  onClick={() => onRowClick(item)}
                >
                  <div>{item.perNo}</div>
                  <div>{item.role}</div>
                  <div>{item.activeStatus === "Y" ? "Active" : "Inactive"}</div>
                  <div>{item.createdBy || "-"}</div>
                  <div>{formatDateTime(item.createdTimestamp)}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}