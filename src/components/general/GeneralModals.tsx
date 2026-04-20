"use client"

import { useState, useEffect, useRef } from "react"
import type { RightsOfYearData, AdminEmailData } from "@/data/generalData"
import useSelect2Modal from "@/hooks/useSelect2Modal"

// ─── Edit Rights Of Year Modal ────────────────────────────────────────────────
interface EditRightsOfYearProps {
  data: RightsOfYearData
  onClose: () => void
  onSave: (data: RightsOfYearData) => void
}

export function EditRightsOfYearModal({ data, onClose, onSave }: EditRightsOfYearProps) {
  const [year, setYear] = useState(data.year)
  const [endDate, setEndDate] = useState(data.endDate)
  const [activeStatus, setActiveStatus] = useState<"Y" | "N" | "">(data.activeStatus)

  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  useEffect(() => {
    setYear(data.year)
    setEndDate(data.endDate)
    setActiveStatus(data.activeStatus)
  }, [data])

  const handleSave = () => {
    onSave({ ...data, year, endDate, activeStatus })
  }

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
      ref={modalRef}
        className="modal fade show modal-container"
        id="editRightOfYear"
        role="dialog"
        style={{ display: "block", zIndex: 1045 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title" id="editMasterEntitleClass">
                <span>Edit Rights Of Year</span>
              </h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row">
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Year</span></label>
                      <input
                        type="text"
                        id="year"
                        name="year"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>End Date</span></label>
                      <input
                        type="text"
                        className="datepicker"
                        id="endDate"
                        name="endDate"
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Active Status</span></label>
                      <select
                        className="select-2"
                        id="active-status"
                        name="activeStatus"
                        required
                        value={activeStatus}
                        onChange={(e) => setActiveStatus(e.target.value as "Y" | "N" | "")}
                      >
                        <option disabled value="">Select</option>
                        <option value="Y">Y</option>
                        <option value="N">N</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row-group">
                  <div className="button-row" style={{ justifyContent: "flex-end" }}>
                    <button className="ghost button" type="button" onClick={onClose}>Close</button>
                    <button className="primary button" type="button" onClick={handleSave}>Save</button>
                    <input type="hidden" name="action" value="update" />
                    <input type="hidden" name="txid" value={data.txid} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Edit Admin Email Modal ───────────────────────────────────────────────────
interface EditAdminEmailProps {
  data: AdminEmailData
  onClose: () => void
  onSave: (data: AdminEmailData) => void
}

export function EditAdminEmailModal({ data, onClose, onSave }: EditAdminEmailProps) {
  const [email, setEmail] = useState(data.email)
  const [activeStatus, setActiveStatus] = useState<"Y" | "N" | "">(data.activeStatus)
  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  useEffect(() => {
    setEmail(data.email)
    setActiveStatus(data.activeStatus)
  }, [data])

  const handleSave = () => {
    onSave({ ...data, email, activeStatus })
  }

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div
      ref={modalRef}
        className="modal fade show modal-container"
        id="editAdminEmail"
        role="dialog"
        style={{ display: "block", zIndex: 1045 }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title" id="editMasterEntitleClass">
                <span>Edit Admin Email</span>
              </h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row">
                  <div className="col-12 col-md-12">
                    <div className="input-group">
                      <label>
                        <span>Email (Each email address must be separated by a comma)</span>
                      </label>
                      <input
                        type="text"
                        id="email"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Active Status</span></label>
                      <select
                        className="select-2"
                        id="active-status-admin-email"
                        name="activeStatusAdminEmail"
                        required
                        value={activeStatus}
                        onChange={(e) => setActiveStatus(e.target.value as "Y" | "N" | "")}
                      >
                        <option disabled value="">Select</option>
                        <option value="Y">Y</option>
                        <option value="N">N</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row-group">
                  <div className="button-row" style={{ justifyContent: "flex-end" }}>
                    <button className="ghost button" type="button" onClick={onClose}>Close</button>
                    <button className="primary button" type="button" onClick={handleSave}>Save</button>
                    <input type="hidden" name="action" value="updateEmail" />
                    <input type="hidden" name="txid" value={data.txid} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}