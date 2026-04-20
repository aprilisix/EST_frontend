"use client"

import { useState, useRef, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import useToastr from "@/hooks/useToastr"
import {
  findEmployee, findStrByNo, getStrStatusLabel, combineTicketType, getFamilyCodeLabel, COUPON_STATUS_OPTIONS, type StrHistoryModel, type StrHistoryTravellerModel, type StrHistoryCouponModel, type StrHistorySegmentModel,
} from "@/data/mockTicketByAdminTabs"
import useSelect2Modal from "@/hooks/useSelect2Modal"

const CURRENT_USER_ROLE = "Super"

declare const flatpickr: (el: HTMLElement, opts: Record<string, unknown>) => {
  destroy: () => void; setDate: (d: Date | string, t?: boolean) => void
}
const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z" fill="#212529" />
  </svg>
)
// ─── Confirm modal (Refund / Void / Delete) ───────────────────────────────────
function ConfirmActionModal({ id, title, body, onClose, onConfirm }: {
  id: string; title: string; body: React.ReactNode
  onClose: () => void; onConfirm: () => void

}) {
  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div className="modal fade show modal-container" id={id} role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header"><h1 className="modal-title"><span>Confirmation</span></h1></div>
            <div className="modal-body"><div className="container">{body}</div></div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onClose}>Close</button>
                  <button type="button" className="primary button" onClick={onConfirm}>Confirm</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Edit Coupon Modal ────────────────────────────────────────────────────────
interface EditCouponState {
  travellerTxId: string; couponTxId: string
  passengerName: string; ticketNo: string; ticketFare: string
  sector: string; couponStatus: string; modDate: string; modBy: string
}

function EditCouponModal({ state, strNo, onClose, onConfirm }: {
  state: EditCouponState; strNo: string
  onClose: () => void
  onConfirm: (s: EditCouponState) => void
}) {
  const [local, setLocal] = useState(state)
  const dateRef = useRef<HTMLInputElement>(null)
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"
  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  useEffect(() => {
    if (!dateRef.current || typeof flatpickr === "undefined") return
    const fp = flatpickr(dateRef.current, {
      enableTime: false, disableMobile: true, dateFormat: "d/m/Y",
      onChange: (_: unknown, s: string) => setLocal((p) => ({ ...p, modDate: s })),
    })
    // Set initial date
    if (state.modDate && state.modDate !== "null") {
      try { fp.setDate(new Date(state.modDate.replace(" ", "T")), true) }
      catch { /* invalid date */ }
    } else {
      const today = new Date()
      fp.setDate(today, true)
    }
    return () => fp.destroy()
  }, [])

  const isWaiting = state.couponStatus === "W"

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div ref={modalRef} className="modal fade show modal-container" id="editSTRModal" role="dialog" style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Edit STR {strNo}</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="input-group">
                  <label><span>Name of Passenger</span></label>
                  <div><span id="nameOfPassenger">{local.passengerName}</span></div>
                </div>
                <div className="input-group">
                  <label><span>Ticket No.</span></label>
                  <div><input type="text" id="ticketNoLabel" name="ticketNo"
                    value={local.ticketNo} onChange={(e) => setLocal((p) => ({ ...p, ticketNo: e.target.value }))} /></div>
                </div>
                <div className="input-group">
                  <label><span>Ticket Fare</span></label>
                  <div><input type="text" id="ticket-fare" name="ticketFare"
                    value={local.ticketFare} onChange={(e) => setLocal((p) => ({ ...p, ticketFare: e.target.value }))} /></div>
                </div>
                <div className="input-group">
                  <label><span>Sector</span></label>
                  <div><span id="sectorLabel">{local.sector}</span></div>
                </div>
                <div className="input-group">
                  <label><span>Update Coupon Status</span></label>
                  <select id="couponStatus" className="select-2" name="couponStatus" value={local.couponStatus}
                    onChange={(e) => setLocal((p) => ({ ...p, couponStatus: e.target.value }))}
                    suppressHydrationWarning>
                    <option value="" disabled>Select {state.couponStatus}</option>
                    {COUPON_STATUS_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}
                        disabled={isWaiting && o.value !== "Y"}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="input-group">
                  <label><span>ModDate</span></label>
                  {/* ref แทน className="datepicker" */}
                  <input ref={dateRef} type="text" id="modDate" name="modDate"
                    value={local.modDate} onChange={(e) => setLocal((p) => ({ ...p, modDate: e.target.value }))} />
                </div>
                <div className="input-group">
                  <label><span>ModBy</span></label>
                  <div><span id="modbyLabel">{local.modBy}</span></div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" onClick={onClose}>Close</button>
                  <input type="hidden" name="strNo" value={strNo} />
                  <input type="hidden" id="travellerTxId" name="travellerTxId" value={local.travellerTxId} />
                  <input type="hidden" id="ticketNo" name="ticketNo" value={local.ticketNo} />
                  <input type="hidden" name="action" value="SAVE_PASSENGER" />
                  <input type="hidden" id="couponTxId" name="couponTxId" value={local.couponTxId} />
                  <input type="hidden" name="currentStatus" id="current-status" value={state.couponStatus} />
                  <button type="button" className="primary button"
                    onClick={() => onConfirm(local)}>Confirm</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
interface Props { strNo: string; perno: string }

export default function StrHistoryFormClient({ strNo, perno }: Props) {
  const params = useParams()
  const router = useRouter()
  const system = (params?.system as string) ?? "E-Staff"
  const listUrl = `/HREST/${system}/Settings/Master/TicketByAdmin/StrHistory?perno=${perno}`

  const str = findStrByNo(strNo)
  const employee = findEmployee(perno)
  const nameDisplay = employee?.employeeName ?? ""
  const isSuperAdmin = CURRENT_USER_ROLE === "Super"

  const [editCoupon, setEditCoupon] = useState<EditCouponState | null>(null)
  const [showRefund, setShowRefund] = useState(false)
  const [showVoid, setShowVoid] = useState(false)
  const [showDelete, setShowDelete] = useState(false)

  if (!str) {
    return (
      <main className="master-data-container ticket str-report-edit">
        <div className="container"><p>STR not found: {strNo}</p>
          <button className="ghost button" onClick={() => router.push(listUrl)}>Back</button>
        </div>
      </main>
    )
  }

  const isDeleted = str.strStatus === "D"
  const isDiableRefundVoid = str.strHistoryCouponModels.every((cp) => cp.couponStatus.trim() !== "")
  const { error, success } = useToastr()
  const handleEditCoupon = (
    traveller: StrHistoryTravellerModel,
    coupon: StrHistoryCouponModel,
    segment: StrHistorySegmentModel,
  ) => {
    setEditCoupon({
      travellerTxId: traveller.txId,
      couponTxId: coupon.txid,
      passengerName: `${traveller.firstname}/${traveller.lastname}`,
      ticketNo: traveller.ticketNumber ?? "",
      ticketFare: traveller.fare ?? "",
      sector: `${segment.boardPoint}-${segment.offPoint}`,
      couponStatus: coupon.couponStatus ?? "",
      modDate: traveller.modTimestamp ?? "",
      modBy: traveller.modBy ?? "",
    })
  }

  return (
    <main className="master-data-container ticket str-report-edit">
      <div id="loading-container" />
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span> <span><ChevronRight /></span>{" "}
              <span>Master Data</span> <span><ChevronRight /></span>{" "}
              <span>Ticket</span> <span><ChevronRight /></span>{" "}
              <span>Edit STR History</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          {/* Info list */}
          <div className="info-list">
            <div className="item">
              <div className="label">STR No.</div>
              <div className="value">{str.strNo}</div>
            </div>
            <div className="item item-custom">
              <div className="label">Ref STR No.</div>
              <div className="input-group">
                <input id="refStrNo" name="refStrNo" type="text" maxLength={6}
                  defaultValue={str.refStrNo ?? ""}
                  disabled={isDeleted} />
              </div>
              <div className="date-group">
                {!isDeleted && (
                  <label>
                    <input id="isCancel" name="isCancel" type="checkbox"
                      defaultChecked={!!str.strCancelDate} disabled={isDeleted} />
                    {" "}<strong>Cancel</strong>
                  </label>
                )}
                <div>{str.strCancelDate}</div>
              </div>
            </div>
            <div className="item">
              <div className="label">Pers No.</div>
              <div className="value">{str.perNo} {nameDisplay}</div>
            </div>
            <div className="item">
              <div className="label">Function</div>
              <div className="value">{str.functionName}</div>
            </div>
            <div className="item">
              <div className="label">Issue Date</div>
              <div className="value">{str.requestedDate}</div>
            </div>
            <div className="item">
              <div className="label">Type of Ticket</div>
              <div className="value">{combineTicketType(str.ticketType.trim(), str.entitlementClass)}</div>
            </div>
            <div className="item">
              <div className="label">Payment Type</div>
              <div className="value">{str.paymentType}</div>
            </div>
            <div className="item">
              <div className="label">Booking Code</div>
              {str.pnr ? (
                <div className="value ticket-number-detail-action"
                  style={{ textDecoration: "underline", cursor: "pointer" }}
                  onClick={() => success(`PNR: ${str.pnr} — TODO: fetch detail`)}>
                  {str.pnr}
                </div>
              ) : (
                <div style={{ display: "flex", gap: 16 }}>
                  <input type="text" id="update-pnr" name="bookingCode"
                    style={{ textTransform: "uppercase" }} />
                  <button type="button" className="primary button"
                    onClick={() => console.log("Save PNR")}>Save</button>
                </div>
              )}
            </div>
            <div className="item">
              <div className="label">Phone No.</div>
              <div className="value">{str.tel}</div>
            </div>
            <div className="item">
              <div className="label">Email</div>
              <div className="value">{str.email}</div>
            </div>
            <div className="item">
              <div className="label">Remark</div>
              <div className="input-group">
                <div className="value">{str.strHistoryRemark}</div>
              </div>
            </div>
            <div className="item">
              <div className="label">Cancel Date</div>
              {!str.strCancelDate && (isSuperAdmin || str.paymentType === "CA") ? (
                <div style={{ display: "flex", gap: 16 }}>
                  <input type="checkbox" name="isCancel" />
                  <input type="text" id="cancelDate" name="cancelDate"
                    placeholder="Select Date" />
                  <button type="button" className="primary button"
                    onClick={() => {
                      const val = (document.getElementById("cancelDate") as HTMLInputElement)?.value
                      if (!val) {
                        error("Please enter cancel date");
                        return;
                      }
                      console.log("Cancel STR:", str.strNo, "date:", val)
                    }}>Save</button>
                </div>
              ) : (
                <div className="value">{str.strCancelDate}</div>
              )}
            </div>
          </div>

          {/* Refund/Void all buttons */}
          {!isDeleted && !isDiableRefundVoid && (
            <div className="action-group">
              <button type="button" onClick={() => setShowRefund(true)}>Refund all tickets</button>
              <button type="button" onClick={() => setShowVoid(true)}>Void all tickets</button>
            </div>
          )}

          {/* Coupon table */}
          <div className="table-wrapper">
            <div className="table-container">
              <div className="table-head">
                <div className="container">
                  <div className="row">
                    <div>Action</div>
                    <div>Passenger</div>
                    <div>Seq No.</div>
                    <div>Name of Passenger</div>
                    <div>Right of Year</div>
                    <div>Ticket No.</div>
                    <div>Sector</div>
                    <div>Dep/Arr</div>
                    <div>Zone</div>
                    <div>R/V</div>
                    <div>Refund / Void</div>
                    <div>Deduct Zone</div>
                    <div>Deduct Right</div>
                    <div>Flight No.</div>
                    <div>Flight Date</div>
                    <div>Ticket Fare (THB)</div>
                  </div>
                </div>
              </div>
              <div className="table-body">
                <div className="container">
                  {str.strHistoryCouponModels.map((coupon) => {
                    const traveller = str.strHistoryTravellerModels.find((t) => t.txId === coupon.strHistoryTravellerTxid)
                    const segment = str.strHistorySegmentModels.find((s) => s.txId === coupon.strHistorySegmentTxid)
                    if (!traveller || !segment) return null
                    const isCancelledAndNotSuper = str.strStatus === "C" && !isSuperAdmin

                    return (
                      <div key={coupon.txid} className="row">
                        <div>
                          <button
                            disabled={isCancelledAndNotSuper}
                            type="button"
                            className="button secondary"
                            onClick={() => handleEditCoupon(traveller, coupon, segment)}
                          >
                            Edit
                          </button>
                        </div>
                        <div>{getFamilyCodeLabel(traveller.familyCode)}</div>
                        <div>{traveller.familySequence}</div>
                        <div>{traveller.title} {traveller.firstname} {traveller.middlename} {traveller.lastname}</div>
                        <div>{segment.rightOfYear ? `${segment.rightOfYear} (${str.ticketType.trim()})` : ""}</div>
                        <div
                          className="ticket-number-detail-action"
                          style={{ textDecoration: "underline", cursor: "pointer" }}
                          onClick={() => success(`Ticket: ${traveller.ticketNumber} — TODO: fetch detail`)}
                        >
                          {traveller.ticketNumber !== "null" ? traveller.ticketNumber : ""}
                        </div>
                        <div>{segment.boardPoint}-{segment.offPoint}</div>
                        <div>{segment.depArr}</div>
                        <div>{segment.routingZone}</div>
                        <div>{coupon.couponStatus}</div>
                        <div>{["R", "V", "M"].includes(coupon.couponStatus) ? coupon.couponTimestamp : ""}</div>
                        <div></div>
                        <div>{segment.rightOfYear}</div>
                        <div>{segment.flightNo}</div>
                        <div>{segment.flightDate}</div>
                        <div>{traveller.fare}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Footer buttons */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}>
            <div>
              {isSuperAdmin && !isDeleted && (
                <button type="button" className="delete button" onClick={() => setShowDelete(true)}>
                  Delete STR
                </button>
              )}
            </div>
            <div className="button-row">
              <button type="button" className="ghost button" onClick={() => router.push(listUrl)}>
                {isDeleted ? "Close" : "Close"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Modals ── */}
      {editCoupon && (
        <EditCouponModal
          state={editCoupon}
          strNo={str.strNo}
          onClose={() => setEditCoupon(null)}
          onConfirm={(s) => { console.log("Save Coupon:", s); setEditCoupon(null) }}
        />
      )}
      {showRefund && (
        <ConfirmActionModal id="confirmRefundTicket" title="Confirmation"
          body={<>
            <p>Pers No. {str.perNo} {nameDisplay}</p><br />
            <p>STR {str.strNo}</p>
            {str.strHistoryTravellerModels.map((t) => (
              <p key={t.txId}>Tickets {t.ticketNumber} {t.firstname}/{t.lastname}</p>
            ))}
            <br /><p>Tickets will be refunded after click Confirm.</p>
          </>}
          onClose={() => setShowRefund(false)}
          onConfirm={() => { console.log("Refund all:", str.strNo); setShowRefund(false) }}
        />
      )}
      {showVoid && (
        <ConfirmActionModal id="confirmVoidTicket" title="Confirmation"
          body={<>
            <p>Pers No. {str.perNo} {nameDisplay}</p><br />
            <p>STR {str.strNo}</p>
            {str.strHistoryTravellerModels.map((t) => (
              <p key={t.txId}>Tickets {t.ticketNumber} {t.firstname}/{t.lastname}</p>
            ))}
            <br /><p>Tickets will be voided after click Confirm.</p>
          </>}
          onClose={() => setShowVoid(false)}
          onConfirm={() => { console.log("Void all:", str.strNo); setShowVoid(false) }}
        />
      )}
      {showDelete && (
        <ConfirmActionModal id="confirmDeleteSTR" title="Confirmation"
          body={<>
            <p>Pers No. {str.perNo} {nameDisplay}</p><br />
            <p>STR {str.strNo} will be deleted after click Confirm.</p>
          </>}
          onClose={() => setShowDelete(false)}
          onConfirm={() => { console.log("Delete STR:", str.strNo); setShowDelete(false) }}
        />
      )}
    </main>
  )
}