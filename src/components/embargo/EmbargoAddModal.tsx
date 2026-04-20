"use client"

import { useState } from "react"
import { type EmbargoItem } from "@/data/mockEmbargo"
import { EmbargoModalBody } from "./EmbargoModalBody"
import useFormValidator from "@/hooks/useFormValidator"
interface EmbargoAddModalProps {
  onClose: () => void
  onSave: (data: Omit<EmbargoItem, "txId" | "createdTimestamp" | "createdBy" | "modTimestamp" | "modBy">) => void
}

export function EmbargoAddModal({ onClose, onSave }: EmbargoAddModalProps) {
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [selectedTicketTypes, setSelectedTicketTypes] = useState<string[]>([])
  const [recurring, setRecurring] = useState(false)
  const [selectedCityCodes, setSelectedCityCodes] = useState<string[]>([])
  const [status, setStatus] = useState<"Y" | "N">("Y")

  const { validate } = useFormValidator()

const handleSave = () => {
  const isValid = validate([
    { value: startDate, message: "Start Date is required", type: "required" },

    {
      value: { startDate, endDate },
      message: "End Date must be after Start Date",
      custom: ({ startDate, endDate }) =>
        !endDate || endDate >= startDate,
    },
  ])

  if (!isValid) return

  onSave({
    startDate,
    endDate,
    ticketTypes: selectedTicketTypes,
    recurring: recurring ? "Y" : "N",
    cityCodes: selectedCityCodes,
    status,
  })
}

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div className="modal fade show modal-container" id="addEmbargoCity"
        role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Add Embargo</span></h1>
            </div>
            <div className="modal-body">
              <EmbargoModalBody
                startDateId="startDate" endDateId="endDate"
                startDate={startDate} endDate={endDate}
                selectedTicketTypes={selectedTicketTypes} recurring={recurring}
                selectedCityCodes={selectedCityCodes} status={status}
                setStartDate={setStartDate} setEndDate={setEndDate}
                setSelectedTicketTypes={setSelectedTicketTypes} setRecurring={setRecurring}
                setSelectedCityCodes={setSelectedCityCodes} setStatus={setStatus}
              />
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row-group">
                  <div />
                  <div className="button-row">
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