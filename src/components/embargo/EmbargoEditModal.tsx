"use client"

import { useState, useEffect, useRef } from "react"
import { type EmbargoItem } from "@/data/mockEmbargo"
import { EmbargoModalBody } from "./EmbargoModalBody"
import { EmbargoDeleteModal } from "./EmbargoDeleteModal"

declare const flatpickr: (el: HTMLElement, options: Record<string, unknown>) => {
  destroy: () => void
  setDate: (date: string, trigger?: boolean) => void
  set: (opt: string, val: unknown) => void
}

interface EmbargoEditModalProps {
  item: EmbargoItem
  isSuperAdmin: boolean
  onClose: () => void
  onSave: (data: EmbargoItem) => void
  onDelete: (txId: string) => void
}

export function EmbargoEditModal({ item, isSuperAdmin, onClose, onSave, onDelete }: EmbargoEditModalProps) {
  const [startDate, setStartDate] = useState(item.startDate)
  const [endDate, setEndDate] = useState(item.endDate)
  const [selectedTicketTypes, setSelectedTicketTypes] = useState<string[]>(item.ticketTypes)
  const [recurring, setRecurring] = useState(item.recurring === "Y")
  const [selectedCityCodes, setSelectedCityCodes] = useState<string[]>(item.cityCodes)
  const [status, setStatus] = useState<"Y" | "N">(item.status)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const startFpRef = useRef<ReturnType<typeof flatpickr> | null>(null)
  const endFpRef = useRef<ReturnType<typeof flatpickr> | null>(null)

  useEffect(() => {
    setStartDate(item.startDate)
    setEndDate(item.endDate)
    setSelectedTicketTypes(item.ticketTypes)
    setRecurring(item.recurring === "Y")
    setSelectedCityCodes(item.cityCodes)
    setStatus(item.status)
    startFpRef.current?.setDate(item.startDate, true)
    endFpRef.current?.set("minDate", item.startDate || null)
    endFpRef.current?.setDate(item.endDate, true)
  }, [item])

  const handleSave = () => {
    if (!startDate) { alert("Please enter the required field"); return }
    onSave({ ...item, startDate, endDate, ticketTypes: selectedTicketTypes, recurring: recurring ? "Y" : "N", cityCodes: selectedCityCodes, status })
  }

  if (showDeleteConfirm) {
    return (
      <EmbargoDeleteModal
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => onDelete(item.txId)}
      />
    )
  }

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div className="modal fade show modal-container" id="editEmbargoCity"
        role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Edit Embargo</span></h1>
            </div>
            <div className="modal-body">
              <EmbargoModalBody
                startDateId="startDateEdit" endDateId="endDateEdit"
                startDate={startDate} endDate={endDate}
                selectedTicketTypes={selectedTicketTypes} recurring={recurring}
                selectedCityCodes={selectedCityCodes} status={status}
                setStartDate={setStartDate} setEndDate={setEndDate}
                setSelectedTicketTypes={setSelectedTicketTypes} setRecurring={setRecurring}
                setSelectedCityCodes={setSelectedCityCodes} setStatus={setStatus}
                onStartFpReady={(fp) => { startFpRef.current = fp }}
                onEndFpReady={(fp) => { endFpRef.current = fp }}
                auditFields={
                  <div className="row">
                    <div className="col-6">
                      <div className="input-group">
                        <label><span>Created Datetime</span></label>
                        <strong>{item.createdTimestamp ?? ""}</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="input-group">
                        <label><span>Created by</span></label>
                        <strong>{item.createdBy ?? ""}</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="input-group">
                        <label><span>Changed Datetime</span></label>
                        <strong>{item.modTimestamp ?? ""}</strong>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="input-group">
                        <label><span>Changed by</span></label>
                        <strong>{item.modBy ?? ""}</strong>
                      </div>
                    </div>
                  </div>
                }
              />
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row-group">
                  <div>
                    {isSuperAdmin && (
                      <button type="button" className="delete button"
                        onClick={() => setShowDeleteConfirm(true)}>
                        Delete
                      </button>
                    )}
                  </div>
                  <div className="button-row">
                    <input type="hidden" name="txId" value={item.txId} />
                    <button type="button" className="ghost button" onClick={onClose}>Close</button>
                    <button type="button" className="primary button" onClick={handleSave}>Save</button>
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