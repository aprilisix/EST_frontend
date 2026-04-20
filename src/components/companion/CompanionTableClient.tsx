"use client"

import type { RegisterCompanionItem } from "@/data/companionData"
import { getStatusWording, getStatusColor } from "@/data/companionData"

interface Props {
  items: RegisterCompanionItem[]
  onView: (txId: string) => void
  onEdit: (item: RegisterCompanionItem) => void
}

export default function CompanionTableClient({ items, onView, onEdit }: Props) {
  return (
    <div className="table-wrapper">
      <div className="table-container">
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>Register Date</div>
              <div>Request Date</div>
              <div>Personnel No</div>
              <div>Companion's Name</div>
              <div>Register Status</div>
              <div>Action</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container">
            {items.length === 0 ? (
              <div style={{ width: "100%", textAlign: "left", padding: "20px" }}>
                No Companion Data
              </div>
            ) : (
              items.map((obj) => {
                const fullName = [obj.firstname, obj.middlename, obj.lastname]
                  .filter(Boolean)
                  .join(" ")
                  .replace(/\s+/g, " ")
                  .trim()

                return (
                  <div className="row" key={obj.txId}>
                    <div>
                      <span>{obj.approvedTimestamp}</span>
                    </div>
                    <div>
                      <span>{obj.createdTimestamp}</span>
                    </div>
                    <div>
                      <span>{obj.perno}</span>
                    </div>
                    <div className="text-start">
                      <span>{fullName}</span>
                    </div>
                    <div>
                      <span style={{ color: getStatusColor(obj.status) }}>
                        {getStatusWording(obj.status)}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: "16px" }}>
                      <button
                        type="button"
                        className="button secondary"
                        onClick={() => onView(obj.txId)}
                      >
                        View
                      </button>
                      {obj.status === "Y" && (
                        <button
                          type="button"
                          className="button secondary"
                          onClick={() => onEdit(obj)}
                        >
                          Edit
                        </button>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </div>
  )
}