"use client"
import { useState, useEffect, useRef } from "react"
import {
  SERVICE_TYPES,
  mockCityAirports,
  type ServiceCargoItem,
} from "@/data/mockServiceCargo"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import { searchEmployee } from "@/data/mockTicketByAdmin"
import useFormValidator from "@/hooks/useFormValidator"

declare const flatpickr: (el: HTMLElement, opts: Record<string, unknown>) => { destroy: () => void; setDate: (d: string, t?: boolean) => void }

const SearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="4" fill="#F7D002" />
    <g clipPath="url(#sc_search_clip)">
      <path d="M15.7419 14.3441C16.7102 13.0228 17.1439 11.3846 16.9562 9.75725C16.7685 8.12991 15.9733 6.63344 14.7297 5.56723C13.486 4.50102 11.8857 3.9437 10.2488 4.00678C8.61184 4.06985 7.05911 4.74866 5.90119 5.90741C4.74327 7.06615 4.06557 8.61938 4.00367 10.2563C3.94177 11.8933 4.50023 13.4933 5.56733 14.7361C6.63443 15.979 8.13147 16.7732 9.75894 16.9597C11.3864 17.1462 13.0243 16.7113 14.3449 15.7421H14.3439C14.3739 15.7821 14.4059 15.8201 14.4419 15.8571L18.2919 19.7071C18.4794 19.8947 18.7338 20.0002 18.9991 20.0003C19.2643 20.0004 19.5188 19.8951 19.7064 19.7076C19.8941 19.5201 19.9995 19.2657 19.9996 19.0005C19.9997 18.7352 19.8944 18.4807 19.7069 18.2931L15.8569 14.4431C15.8212 14.4069 15.7827 14.3735 15.7419 14.3431V14.3441ZM15.9999 10.5001C15.9999 11.2224 15.8577 11.9376 15.5813 12.6049C15.3049 13.2722 14.8997 13.8785 14.389 14.3892C13.8783 14.8999 13.272 15.305 12.6047 15.5814C11.9374 15.8578 11.2222 16.0001 10.4999 16.0001C9.77765 16.0001 9.06245 15.8578 8.39516 15.5814C7.72787 15.305 7.12156 14.8999 6.61083 14.3892C6.10011 13.8785 5.69498 13.2722 5.41858 12.6049C5.14218 11.9376 4.99992 11.2224 4.99992 10.5001C4.99992 9.04141 5.57938 7.64246 6.61083 6.61101C7.64228 5.57956 9.04123 5.0001 10.4999 5.0001C11.9586 5.0001 13.3576 5.57956 14.389 6.61101C15.4205 7.64246 15.9999 9.04141 15.9999 10.5001Z" fill="#545454" />
    </g>
    <defs><clipPath id="sc_search_clip"><rect width="16" height="16" fill="white" transform="translate(4 4)" /></clipPath></defs>
  </svg>
)

// ─── City airport <select> options ───────────────────────────────────────────
function AirportOptions() {
  return (
    <>
      {mockCityAirports.map((c) => (
        <option key={c.code} value={c.code}>{c.code} : {c.cityName}</option>
      ))}
    </>
  )
}

// ─── DateInput via ref (avoids class="datepicker" hydration) ─────────────────
function DateInput({ id, name, value, onChange, placeholder }: {
  id: string; name: string; value: string; onChange: (v: string) => void; placeholder?: string
}) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!ref.current || typeof flatpickr === "undefined") return
    const fp = flatpickr(ref.current, {
      enableTime: false, disableMobile: true, dateFormat: "d/m/Y",
      onChange: (_: unknown, s: string) => onChange(s),
    })
    return () => fp.destroy()
  }, [])
  return (
    <input ref={ref} type="text" id={id} name={name} placeholder={placeholder ?? "Select Date"}
      value={value} onChange={(e) => onChange(e.target.value)} />
  )
}

// ─── Add Modal ────────────────────────────────────────────────────────────────
export function ServiceCargoAddModal({ onCloseAction, onSaveAction }: {
  onCloseAction: () => void
  onSaveAction: (data: Omit<ServiceCargoItem, "txid" | "createdBy" | "createdTimestamp" | "modBy" | "modTimestamp" | "approveDate" | "approvedBy">) => void
}) {
  const [perNo, setPerNo] = useState("")
  const [employeeName, setEmployeeName] = useState("")
  const [functionName, setFunctionName] = useState("")
  const [airportFrom, setAirportFrom] = useState("")
  const [airportTo, setAirportTo] = useState("")
  const [serviceType, setServiceType] = useState("")
  const [weight, setWeight] = useState("0")
  const [content, setContent] = useState("")
  const [reason, setReason] = useState("")
  const [cancelDate, setCancelDate] = useState("")
  const [cancelBy, setCancelBy] = useState("")
  const [saveEnabled, setSaveEnabled] = useState(false)

  const handleSearch = () => {
    if (!perNo.trim()) { alert("Please enter a Pers No."); return }
    const emp = searchEmployee(perNo)
    if (!emp) { setEmployeeName("Not found"); setSaveEnabled(false); return }
    if (!emp.success) { alert("Employee has a disciplinary code"); setSaveEnabled(false); return }
    setEmployeeName(`${emp.firstNameGlobal} ${emp.lastNameGlobal}`)
    setFunctionName(emp.departmentDescGlobal || "N/A")
    setSaveEnabled(true)
  }

  const { validate } = useFormValidator()

const handleSave = () => {
  const isValid = validate([
    { value: perNo, message: "Personnel No is required", type: "required" },
    { value: airportFrom, message: "Airport From is required", type: "required" },
    { value: airportTo, message: "Airport To is required", type: "required" },
    { value: serviceType, message: "Service Type is required", type: "required" },
    { value: weight, message: "Weight is required", type: "required" },
    { value: content, message: "Content is required", type: "required" },
    { value: reason, message: "Reason is required", type: "required" },

    {
      value: weight,
      message: "Weight must be a number greater than 0",
      custom: (val) => !isNaN(Number(val)) && Number(val) > 0,
    },
  ])

  if (!isValid) return

  onSaveAction({
    perno: perNo.trim(),
    airline: "TG",
    serviceType,
    airportFrom,
    airportTo,
    weight: Number(weight),
    content,
    reason,
    cancelBy,
    cancelDate,
    employeeName,
    employeeFunction: functionName,
  })
}
  const containerRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(containerRef)

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onCloseAction} />
      <div ref={containerRef} className="modal fade show modal-container" id="addMasterServiceCargo" role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Add Service Cargo</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="row">
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Pers No.</span></label>
                      <input type="text" id="employeeNoInput" name="employeeNo" required
                        value={perNo} onChange={(e) => setPerNo(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Name</span></label>
                      <div className="flex">
                        <button className="link" id="searchButton" type="button" onClick={handleSearch}>
                          <SearchIcon />
                        </button>
                        <strong id="employeeName">{employeeName}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Function</span></label>
                      <strong id="functionName">{functionName}</strong>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 col-sm-6 col-md-6">
                    <div className="input-group">
                      <label><span>From</span></label>
                      <select id="add-from" className="select-2" name="airportFrom" required value={airportFrom}
                        onChange={(e) => setAirportFrom(e.target.value)} suppressHydrationWarning>
                        <option value="" disabled>Select</option>
                        <AirportOptions />
                      </select>
                    </div>
                  </div>
                  <div className="col-12 col-sm-6 col-md-6">
                    <div className="input-group">
                      <label><span>To</span></label>
                      <select className="select-2" name="airportTo" required value={airportTo}
                        onChange={(e) => setAirportTo(e.target.value)} suppressHydrationWarning>
                        <option value="" disabled>Select</option>
                        <AirportOptions />
                      </select>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 col-sm-6 col-md-6">
                    <div className="input-group">
                      <label><span>Service Type</span></label>
                      <select id="serviceType" className="select-2" name="serviceType" required value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)} suppressHydrationWarning>
                        <option value="" disabled>Select</option>
                        {SERVICE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="col-12 col-sm-6 col-md-6">
                    <div className="input-group">
                      <label><span>Weight (approx)</span></label>
                      <input type="number" id="weight" name="weight" required
                        value={weight} onChange={(e) => setWeight(e.target.value)} />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12">
                    <div className="input-group">
                      <label><span>Content</span></label>
                      <input type="text" id="content" name="content" required
                        value={content} onChange={(e) => setContent(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="input-group">
                      <label><span>Reasons for application (if contents other than personal nature)</span></label>
                      <input type="text" id="reason" name="reason" required
                        value={reason} onChange={(e) => setReason(e.target.value)} />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-6 col-sm-6 col-md-3">
                    <div className="input-group">
                      <label><span>Cancelled Date</span></label>
                      <DateInput id="cancelDate" name="cancelDate" value={cancelDate} onChange={setCancelDate} />
                    </div>
                  </div>
                  <div className="col-6 col-sm-6 col-md-3">
                    <div className="input-group">
                      <label><span>Cancelled by</span></label>
                      <input type="text" name="cancelBy" value={cancelBy} onChange={(e) => setCancelBy(e.target.value)} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onCloseAction}>Close</button>
                  <button className="primary button" id="saveButton" type="button"
                    onClick={handleSave} disabled={!saveEnabled}>Save</button>
                </div>
              </div>
            </div>
            <input type="hidden" name="action" value="add" />
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Edit Modal ───────────────────────────────────────────────────────────────
export function ServiceCargoEditModal({ item, onCloseAction, onSaveAction, onConfirmCancelAction, onConfirmApproveAction }: {
  item: ServiceCargoItem
  onCloseAction: () => void
  onSaveAction: (data: ServiceCargoItem) => void
  onConfirmCancelAction: () => void
  onConfirmApproveAction: () => void
}) {
  const [airportFrom, setAirportFrom] = useState(item.airportFrom)
  const [airportTo, setAirportTo] = useState(item.airportTo)
  const [serviceType, setServiceType] = useState(item.serviceType)
  const [weight, setWeight] = useState(String(item.weight))
  const [content, setContent] = useState(item.content)
  const [reason, setReason] = useState(item.reason)
  const [cancelDate, setCancelDate] = useState(item.cancelDate)
  const [cancelBy] = useState(item.cancelBy)
  const [showConfirmCancel, setShowConfirmCancel] = useState(false)
  const [showConfirmApprove, setShowConfirmApprove] = useState(false)

  useEffect(() => {
    setAirportFrom(item.airportFrom); setAirportTo(item.airportTo)
    setServiceType(item.serviceType); setWeight(String(item.weight))
    setContent(item.content); setReason(item.reason); setCancelDate(item.cancelDate)
  }, [item])

  if (showConfirmCancel) {
    return (
      <ConfirmModal id="confirmCancelRequest" title="Confirmation" message="Are you sure to cancel service cargo ?"
        onCloseAction={() => setShowConfirmCancel(false)} onConfirmAction={() => { onConfirmCancelAction(); setShowConfirmCancel(false) }} />
    )
  }
  if (showConfirmApprove) {
    return (
      <ConfirmModal id="confirmApprovedRequest" title="Confirmation" message="Are you sure to edit service cargo ?"
        onCloseAction={() => setShowConfirmApprove(false)} onConfirmAction={() => { onConfirmApproveAction(); setShowConfirmApprove(false) }} />
    )
  }
  const containerRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(containerRef)

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onCloseAction} />
      <div ref={containerRef} className="modal fade show modal-container" id="editMasterServiceCargo" role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Edit Service Cargo</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <input type="hidden" id="modalTxid" name="txid" value={item.txid} />
                <div className="row">
                  <div className="col-12 col-md-3">
                    <div className="input-group">
                      <label><span>Personnel Number</span></label>
                      <strong id="modalPerno">{item.perno}</strong>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="input-group">
                      <label><span>Name</span></label>
                      <strong id="modalName">{item.employeeName ?? ""}</strong>
                    </div>
                  </div>
                  <div className="col-12 col-md-5">
                    <div className="input-group">
                      <label><span>Function</span></label>
                      <strong id="modalFunction">{item.employeeFunction ?? ""}</strong>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 col-sm-6 col-md-6">
                    <div className="input-group">
                      <label><span>From</span></label>
                      <select id="modalFrom" className="select-2" name="airportFrom" required value={airportFrom}
                        onChange={(e) => setAirportFrom(e.target.value)} suppressHydrationWarning>
                        <option value="" disabled>Select</option>
                        <AirportOptions />
                      </select>
                    </div>
                  </div>
                  <div className="col-12 col-sm-6 col-md-6">
                    <div className="input-group">
                      <label><span>To</span></label>
                      <select id="modalTo" className="select-2" name="airportTo" required value={airportTo}
                        onChange={(e) => setAirportTo(e.target.value)} suppressHydrationWarning>
                        <option value="" disabled>Select</option>
                        <AirportOptions />
                      </select>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 col-sm-6 col-md-6">
                    <div className="input-group">
                      <label><span>Service Type</span></label>
                      <select id="modalServiceType" className="select-2" name="serviceType" required value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)} suppressHydrationWarning>
                        <option value="" disabled>Select</option>
                        {SERVICE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="col-12 col-sm-6 col-md-6">
                    <div className="input-group">
                      <label><span>Weight (approx)</span></label>
                      <input type="text" id="modalWeight" name="weight" required
                        value={weight} onChange={(e) => setWeight(e.target.value)} />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12">
                    <div className="input-group">
                      <label><span>Content</span></label>
                      <input type="text" id="modalContent" name="content" required
                        value={content} onChange={(e) => setContent(e.target.value)} />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="input-group">
                      <label><span>Reasons for application</span></label>
                      <input type="text" id="modalReason" name="reason" required
                        value={reason} onChange={(e) => setReason(e.target.value)} />
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-6 col-sm-6 col-md-3">
                    <div className="input-group">
                      <label><span>Created Date</span></label>
                      <strong id="modalCreateDate">{item.createdTimestamp}</strong>
                    </div>
                  </div>
                  <div className="col-6 col-sm-6 col-md-3">
                    <div className="input-group">
                      <label><span>Created by</span></label>
                      <strong id="modalCreateBy">{item.createdBy}</strong>
                    </div>
                  </div>
                  <div className="col-6 col-sm-6 col-md-3">
                    <div className="input-group">
                      <label><span>Cancelled Date</span></label>
                      <DateInput id="modalCancelDate" name="cancelDate" value={cancelDate} onChange={setCancelDate} />
                    </div>
                  </div>
                  <div className="col-6 col-sm-6 col-md-3">
                    <div className="input-group">
                      <label><span>Cancelled by</span></label>
                      <strong id="modalCancelBy">{cancelBy}</strong>
                    </div>
                  </div>
                  <div className="col-6 col-sm-6 col-md-3">
                    <div className="input-group">
                      <label><span>Updated Date</span></label>
                      <strong id="modalUpdateDate">{item.modTimestamp}</strong>
                    </div>
                  </div>
                  <div className="col-6 col-sm-6 col-md-3">
                    <div className="input-group">
                      <label><span>Updated by</span></label>
                      <strong id="modalUpdateBy">{item.modBy}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <input type="hidden" name="action" value="edit" />
            <input type="hidden" id="actionType" name="actionType" value="" />
            <input type="hidden" id="persNoEdit" name="persNo" value={item.perno} />
            <input type="hidden" id="cancelByEdit" name="cancelBy" value={cancelBy} />
            <div className="modal-footer">
              <div className="container">
                <div className="button-row-group">
                  <div></div>
                  <div className="button-row">
                    <button type="button" className="ghost button" onClick={onCloseAction}>Close</button>
                    <button className="primary button" type="button"
                      onClick={() => setShowConfirmApprove(true)}>Save</button>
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

// ─── Generic Confirm Modal ────────────────────────────────────────────────────
export function ConfirmModal({ id, title, message, onCloseAction, onConfirmAction }: {
  id: string; title: string; message: string
  onCloseAction: () => void; onConfirmAction: () => void
}) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={onCloseAction} />
      <div className="modal fade show modal-container" id={id} role="dialog" style={{ display: "block", zIndex: 1055 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header"><h1 className="modal-title"><span>{title}</span></h1></div>
            <div className="modal-body">
              <div className="container"><br /><p>{message}</p></div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onCloseAction}>Close</button>
                  <button type="button" className="primary button" onClick={onCloseAction}>Confirm</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}