"use client"

import { useState } from "react"
import type { RefundItem } from "@/data/mockRequestRefund"

function formatDate(iso: string) {
  try {
    const d = new Date(iso)
    const dd = String(d.getDate()).padStart(2, "0")
    const mm = String(d.getMonth() + 1).padStart(2, "0")
    const yyyy = d.getFullYear()
    return `${dd}/${mm}/${yyyy}`
  } catch {
    return iso
  }
}

interface Props {
  items: RefundItem[]
  onDelete: (ticketNumbers: string[]) => void
}

export default function RequestRefundTableClient({ items, onDelete }: Props) {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set())
  const [showModal, setShowModal] = useState(false)

  const toggle = (ticketNumber: string) => {
    setCheckedIds((prev) => {
      const next = new Set(prev)
      next.has(ticketNumber) ? next.delete(ticketNumber) : next.add(ticketNumber)
      return next
    })
  }

  const selectedItems = items.filter((i) => checkedIds.has(i.ticketNumber))

  const handleDeleteClick = () => {
    if (checkedIds.size === 0) {
      alert("กรุณาเลือกอย่างน้อย 1 รายการ")
      return
    }
    setShowModal(true)
  }

  const handleConfirm = () => {
    onDelete(Array.from(checkedIds))
    setCheckedIds(new Set())
    setShowModal(false)
  }

  return (
    <>
      {/* ── Table ── */}
      <div className="table-wrapper">
        <div className="request-refund">
          <div className="table-container">
            <div className="table-head">
              <div className="container">
                <div className="row">
                  <div>Action</div>
                  <div>Name</div>
                  <div>Perno</div>
                  <div>TicketNo</div>
                  <div>Email</div>
                  <div>Request Date</div>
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
                  items.map((item, index) => (
                    <div className="row" key={item.ticketNumber}>
                      <div>
                        <input
                          className="ticket-checkbox"
                          type="checkbox"
                          id={`action-checkbox-${index}`}
                          checked={checkedIds.has(item.ticketNumber)}
                          onChange={() => toggle(item.ticketNumber)}
                          data-ticket={item.ticketNumber}
                          data-str-no={item.strNo}
                        />
                      </div>
                      <div>{item.firstname}&nbsp;{item.lastname}</div>
                      <div>{item.perno}</div>
                      <div>{item.ticketNumber}</div>
                      <div>{item.email && item.email.trim() !== "" ? item.email : "-"}</div>
                      <div>{formatDate(item.modTimestamp)}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Delete Button ── */}
      <div className="button-row-group">
        <div className="button-row-left">
          <button type="button" className="danger button" onClick={handleDeleteClick}>
            Delete
          </button>
        </div>
      </div>

      {/* ── Confirm Delete Modal ── */}
      {showModal && (
        <>
          <div
            className="modal-backdrop fade show"
            style={{ zIndex: 1040 }}
            onClick={() => setShowModal(false)}
          />
          <div
            className="modal fade show modal-container"
            tabIndex={-1}
            role="dialog"
            style={{ display: "block", zIndex: 1045 }}
          >
            <div className="modal-dialog modal-xl" style={{ maxWidth: "50%", width: "50%" }}>
              <div className="modal-content">
                <div className="modal-header">
                  <h1 className="modal-title">
                    <span>Delete Request Refund</span>
                  </h1>
                </div>
                <div className="modal-body">
                  <div className="table-wrapper">
                    <div className="request-refund-confirm">
                      <div className="table-container">
                        <div className="table-epic">Confirm Delete</div>
                        <div className="table-head">
                          <div className="container">
                            <div className="row">
                              <div>Name</div>
                              <div>Per No.</div>
                              <div>Ticket No.</div>
                              <div>Str No.</div>
                            </div>
                          </div>
                        </div>
                        <div className="table-body">
                          <div className="container">
                            {selectedItems.map((item) => (
                              <div className="row" key={item.ticketNumber}>
                                <div>{item.firstname}&nbsp;{item.lastname}</div>
                                <div>{item.perno}</div>
                                <div>{item.ticketNumber}</div>
                                <div>{item.strNo}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <div className="container">
                    <div className="button-row-group">
                      <div className="button-row">
                        <button
                          type="button"
                          className="ghost button"
                          onClick={() => setShowModal(false)}
                        >
                          Close
                        </button>
                        <button
                          type="button"
                          className="primary button"
                          onClick={handleConfirm}
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}