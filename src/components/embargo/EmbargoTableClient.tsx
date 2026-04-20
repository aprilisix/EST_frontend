"use client"

import type { EmbargoItem } from "@/data/mockEmbargo"

interface Props {
  items: EmbargoItem[]
  onRowClick: (item: EmbargoItem) => void
}

export default function EmbargoTableClient({ items, onRowClick }: Props) {
  return (
    <div className="table-wrapper">
      <div className="table-container">
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div></div>
              <div className="edit-column">
                <div>Start Date</div>
                <div>End Date</div>
                <div>Status</div>
                <div>Created Datetime</div>
                <div>Created by</div>
                <div>Changed Datetime</div>
                <div>Changed by</div>
              </div>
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
                <div className="row" key={item.txId}>
                  <div></div>
                  <div className="edit-column" style={{ cursor: "pointer" }} onClick={() => onRowClick(item)}>
                    <div>{item.startDate}</div>
                    <div>{item.endDate}</div>
                    <div>{item.status === "Y" ? "Active" : "Inactive"}</div>
                    <div>{item.createdTimestamp ?? ""}</div>
                    <div>{item.createdBy ?? ""}</div>
                    <div>{item.modTimestamp ?? ""}</div>
                    <div>{item.modBy ?? ""}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}