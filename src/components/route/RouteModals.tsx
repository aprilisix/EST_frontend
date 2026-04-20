"use client"
import useFormValidator from "@/hooks/useFormValidator"
import { useState, useEffect, useRef } from "react"
import type { RouteItem } from "@/data/mockRoute"
import useSelect2Modal from "@/hooks/useSelect2Modal"

declare const flatpickr: (el: HTMLElement, options: Record<string, unknown>) => {
  destroy: () => void
  setDate: (date: string, triggerChange?: boolean) => void
  set: (option: string, value: unknown) => void
}

// ─── Shared: date input with flatpickr ref ────────────────────────────────────
function DateInput({
  id,
  label,
  value,
  onChange,
  required,
  onReady,
}: {
  id: string
  label: string
  value: string
  onChange: (val: string) => void
  required?: boolean
  onReady?: (fp: ReturnType<typeof flatpickr>) => void
}) {
  const ref = useRef<HTMLInputElement>(null)


  useEffect(() => {
    if (!ref.current || typeof flatpickr === "undefined") return
    const fp = flatpickr(ref.current, {
      enableTime: false,
      dateFormat: "d/m/Y",
      onChange: (_: unknown, dateStr: string) => onChange(dateStr),
    })
    onReady?.(fp)
    return () => fp.destroy()
  }, [])

  return (
    <div className="input-group">
      <label><span>{label}</span></label>
      <input
        ref={ref}
        type="text"
        id={id}
        name={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
      />
    </div>
  )
}

// ─── Add Modal ────────────────────────────────────────────────────────────────
interface AddModalProps {
  onClose: () => void
  onSave: (data: Omit<RouteItem, "txid" | "createdDate" | "createdBy" | "modDate" | "modBy">) => void
}

export function RouteAddModal({ onClose, onSave }: AddModalProps) {
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [status, setStatus] = useState<"Y" | "N" | "">("")

  // keep ref to endDate flatpickr to set minDate when startDate changes
  const endFpRef = useRef<ReturnType<typeof flatpickr> | null>(null)
    const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  const handleStartDateChange = (val: string) => {
    setStartDate(val)
    endFpRef.current?.set("minDate", val || null)
  }

  const { validate } = useFormValidator()
  const handleSave = () => {
  const isValid = validate([
    { value: from, message: "From is required", type: "required" },
    { value: to, message: "To is required", type: "required" },
    { value: startDate, message: "Start Date is required", type: "required" },
    { value: status, message: "Status is required", type: "required" },
  ])

  if (!isValid) return

  onSave({
    from: from.toUpperCase(),
    to: to.toUpperCase(),
    startDate,
    endDate,
    status: status as "Y" | "N",
  })
}
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div ref={modalRef} className="modal fade show modal-container" id="addConfigModal" role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Add Route</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row">
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>From</span></label>
                      <input
                        type="text"
                        id="from_new"
                        name="NewFrom"
                        value={from}
                        onChange={(e) => setFrom(e.target.value.toUpperCase())}
                        maxLength={5}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>To</span></label>
                      <input
                        type="text"
                        id="to_new"
                        name="NewTo"
                        value={to}
                        onChange={(e) => setTo(e.target.value.toUpperCase())}
                        maxLength={5}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <DateInput
                      id="startdate_new"
                      label="Start Date"
                      value={startDate}
                      onChange={handleStartDateChange}
                      required
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <DateInput
                      id="enddate_new"
                      label="End Date"
                      value={endDate}
                      onChange={setEndDate}
                      onReady={(fp) => { endFpRef.current = fp }}
                    />
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Status</span></label>
                      <select
                        className="select-2"
                        id="status_new"
                        name="NewStatus"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as "Y" | "N")}
                        required
                      >
                        <option value="" disabled>Select</option>
                        <option value="N">N</option>
                        <option value="Y">Y</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onClose}>Close</button>
                  <button type="button" className="primary button" onClick={handleSave}>Save</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Edit Modal ───────────────────────────────────────────────────────────────
interface EditModalProps {
  item: RouteItem
  isSuperAdmin: boolean
  onClose: () => void
  onSave: (data: RouteItem) => void
  onDelete: (txid: string) => void
}

export function RouteEditModal({ item, isSuperAdmin, onClose, onSave, onDelete }: EditModalProps) {
  const [startDate, setStartDate] = useState(item.startDate)
  const [endDate, setEndDate] = useState(item.endDate)
  const [status, setStatus] = useState<"Y" | "N">(item.status)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const startFpRef = useRef<ReturnType<typeof flatpickr> | null>(null)
  const endFpRef = useRef<ReturnType<typeof flatpickr> | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  useEffect(() => {
    setStartDate(item.startDate)
    setEndDate(item.endDate)
    setStatus(item.status)
  }, [item])

  // sync flatpickr dates when item changes
  useEffect(() => {
    startFpRef.current?.setDate(item.startDate, true)
    endFpRef.current?.set("minDate", item.startDate || null)
    endFpRef.current?.setDate(item.endDate, true)
  }, [item])

  const handleStartDateChange = (val: string) => {
    setStartDate(val)
    endFpRef.current?.set("minDate", val || null)
  }

  if (showDeleteConfirm) {
    return (
      <RouteDeleteModal
        label={`${item.from}-${item.to}`}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={() => onDelete(item.txid)}
      />
    )
  }

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div ref={modalRef} className="modal fade show modal-container" id="editConfigModal" role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Edit Route</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row">
                  {/* From — read only */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>From</span></label>
                      <span id="from_label_edit">{item.from}</span>
                      <input type="hidden" id="from_edit" name="from" value={item.from} />
                    </div>
                  </div>

                  {/* To — read only */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>To</span></label>
                      <span id="to_label_edit">{item.to}</span>
                      <input type="hidden" id="to_edit" name="to" value={item.to} />
                    </div>
                  </div>

                  {/* Start Date */}
                  <div className="col-12 col-md-6">
                    <DateInput
                      id="startdate_edit"
                      label="Start Date"
                      value={startDate}
                      onChange={handleStartDateChange}
                      onReady={(fp) => { startFpRef.current = fp }}
                      required
                    />
                  </div>

                  {/* End Date */}
                  <div className="col-12 col-md-6">
                    <DateInput
                      id="enddate_edit"
                      label="End Date"
                      value={endDate}
                      onChange={setEndDate}
                      onReady={(fp) => { endFpRef.current = fp }}
                    />
                  </div>

                  {/* Status */}
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Status</span></label>
                      <select
                        className="select-2"
                        id="status_edit"
                        name="status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value as "Y" | "N")}
                        required
                      >
                        <option value="" disabled>Select</option>
                        <option value="N">N</option>
                        <option value="Y">Y</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Audit fields */}
                <div className="row">
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Created Datetime</span></label>
                      <strong><span id="created_date_edit">{item.createdDate ?? ""}</span></strong>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Created by</span></label>
                      <strong><span id="created_by_edit">{item.createdBy ?? ""}</span></strong>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Changed Datetime</span></label>
                      <strong><span id="mod_date_edit">{item.modDate ?? ""}</span></strong>
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="input-group">
                      <label><span>Changed by</span></label>
                      <strong><span id="mod_by_edit">{item.modBy ?? ""}</span></strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row-group">
                  <div>
                    {isSuperAdmin && (
                      <button type="button" className="delete button" onClick={() => setShowDeleteConfirm(true)}>
                        Delete
                      </button>
                    )}
                  </div>
                  <div className="button-row">
                    <button type="button" className="ghost button" onClick={onClose}>Close</button>
                    <button
                      type="button"
                      className="primary button"
                      onClick={() => onSave({ ...item, startDate, endDate, status })}
                    >
                      Save
                    </button>
                    <input type="hidden" id="txid_edit" name="txid" value={item.txid} />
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

// ─── Delete Confirm Modal ─────────────────────────────────────────────────────
interface DeleteModalProps {
  label: string   // "BKK-CNX"
  onClose: () => void
  onConfirm: () => void
}

export function RouteDeleteModal({ label, onClose, onConfirm }: DeleteModalProps) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={onClose} />
      <div className="modal fade show modal-container" id="confirmDeleteConfigModal" role="dialog" style={{ display: "block", zIndex: 1055 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Confirmation</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <br />
                <p>Are you sure to delete <span id="label_del"><strong>{label}</strong></span> ?</p>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onClose}>Close</button>
                  <button type="button" id="btn_confirm" className="primary button" onClick={onConfirm}>Confirm</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}