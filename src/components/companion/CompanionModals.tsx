"use client"

import { useState, useEffect, useRef } from "react"
import type { RegisterCompanionItem, CompanionStatus } from "@/data/companionData"
import { rejectReasons } from "@/data/companionData"
import useSelect2Modal from "@/hooks/useSelect2Modal"

// ─── Edit Status Modal ────────────────────────────────────────────────────────
interface EditStatusModalProps {
  item: RegisterCompanionItem
  onClose: () => void
  onSave: (txId: string, status: CompanionStatus) => void
}

export function EditStatusModal({ item, onClose, onSave }: EditStatusModalProps) {
  const [status, setStatus] = useState<CompanionStatus>(item.status as CompanionStatus)
  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)


  useEffect(() => {
    setStatus(item.status as CompanionStatus)
  }, [item])

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
        ref={modalRef}
        className="modal fade show modal-container"
        id="editStatusCompanion"
        role="dialog"
        tabIndex={-1}
        aria-labelledby="editStatusCompanion"
        style={{ display: "block", zIndex: 1045 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title">
                <span>Edit Companion Status</span>
              </h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <br />
                <div className="input-group">
                  <label><span>Companion Status</span></label>
                  <select
                    className="select-2"
                    id="form-select-companion-status"
                    name="companionStatus"
                    required
                    value={status}
                    onChange={(e) => setStatus(e.target.value as CompanionStatus)}
                  >
                    <option value="" disabled>Select</option>
                    <option value="Y">Approved</option>
                    <option value="N">Inactive</option>
                    <option value="D">Dead</option>
                  </select>
                  <span id="span-airportcode" style={{ display: "none" }}></span>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <input type="hidden" id="companion-txid" name="companionTxId" value={item.txId} readOnly />
                  <input type="hidden" name="action" value="editStatus" readOnly />
                  <button className="ghost button" type="button" onClick={onClose}>Close</button>
                  <button
                    className="primary button"
                    type="button"
                    onClick={() => onSave(item.txId, status)}
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Reject Modal ─────────────────────────────────────────────────────────────
interface RejectModalProps {
  txId: string
  onClose: () => void
  onSubmit: (txId: string, reason: string, remark: string) => void
}

export function RejectModal({ txId, onClose, onSubmit }: RejectModalProps) {
  const [reason, setReason] = useState("")
  const [remark, setRemark] = useState("")

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
        className="modal fade show modal-container"
        id="rejectModal"
        role="dialog"
        tabIndex={-1}
        aria-labelledby="rejectModal"
        style={{ display: "block", zIndex: 1045 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title" id="rejectModal">
                <span> </span> <span>Reject reason</span>
              </h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="input-row">
                  <div className="input-group">
                    <label>Reason</label>
                    <select
                      className="select-2"
                      name="reason"
                      required
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                    >
                      <option disabled value="">Select</option>
                      {rejectReasons.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                  <div className="input-group">
                    <label>Remark</label>
                    <input
                      type="text"
                      name="remark"
                      maxLength={200}
                      value={remark}
                      onChange={(e) => setRemark(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <input type="hidden" name="txId" value={txId} readOnly />
                  <input type="hidden" name="action" value="reject" readOnly />
                  <button type="button" className="ghost button" onClick={onClose}>Close</button>
                  <button
                    type="button"
                    className="primary button"
                    onClick={() => onSubmit(txId, reason, remark)}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}