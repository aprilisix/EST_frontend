"use client"
import { useState, useRef, useEffect } from "react"

declare const toastr: { error: (msg: string) => void; warning: (msg: string) => void }
import { useParams, useRouter } from "next/navigation"
import TicketByAdminHeader from "./TicketByAdminHeader"
import PassengerSelectTable from "./ticket-requisition/PassengerSelectTable"
import SegmentSelectSection from "./ticket-requisition/SegmentSelectSection"
import { findEmployee } from "@/data/mockTicketByAdminTabs"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import {
  TICKET_TYPE_OPTIONS, PAYMENT_TYPES_BASE, PAYMENT_TYPES_SALARY,
  mockAirportList, mockFamilyCodes, getPassengersByPerno,
  mockSubmitRequisition, RIGHTS_OF_YEARS,
} from "@/data/mockTicketRequisition"

const CURRENT_USER_ROLE = "Super"
const IS_E_STAFF_ACTIVE = true  
const IS_PROBATION = false  
const CAN_SALARY_DEDUCT = true   
function formatToday(): string {
  const d = new Date()
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"]
  return `${String(d.getDate()).padStart(2, "0")}${months[d.getMonth()]}${d.getFullYear()}`
}

interface Props { perno: string }

export default function TicketRequisitionClient({ perno }: Props) {
  const params = useParams()
  const router = useRouter()
  const system = (params?.system as string) ?? "E-Staff"
  const employee = findEmployee(perno)

  const [ticketType, setTicketType] = useState("")
  const [passengers] = useState(getPassengersByPerno(perno))
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set())
  const [paymentType, setPaymentType] = useState("CA")
  const [acceptCC, setAcceptCC] = useState(false)
  const [strNoRef, setStrNoRef] = useState("")
  const [phoneNo, setPhoneNo] = useState(employee ? "" : "")
  const [email, setEmail] = useState("")
  const [remark, setRemark] = useState("")
  const [tripType, setTripType] = useState<"one-way" | "round-trip">("one-way")

  const showCCMsg = paymentType === "CC"
  const submitEnabled = paymentType === "CC" ? acceptCC : true

  const paymentOptions = [
    ...PAYMENT_TYPES_BASE,
    ...(IS_E_STAFF_ACTIVE && !false && CAN_SALARY_DEDUCT ? PAYMENT_TYPES_SALARY : []),
  ]

  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

useEffect(() => {
  if (typeof $ === "undefined" || !(($.fn as any).select2)) return

  requestAnimationFrame(() => {
    const elements = Array.from(document.querySelectorAll(".select-2")) as HTMLElement[]
    elements.forEach((el) => {
      const $el = $(el) as any  
      if ($el.data("select2")) {
        $el.select2("destroy")
      }
    })

    elements.forEach((el) => {
      const $el = $(el) as any  
      $el.select2({
        minimumResultsForSearch: 10,
        width: "100%",
      })
    })
  })
}, [ticketType, paymentType])

  if (!mounted) return null


  const togglePassenger = (id: string) =>
    setCheckedIds((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const handleSubmit = () => {
    if (!ticketType) { toastr.warning("Please select Ticket Type"); return }
    if (checkedIds.size === 0) { toastr.warning("Please select at least one passenger"); return }
    const result = mockSubmitRequisition()
    router.push(
      `/HREST/${system}/Settings/Master/TicketByAdmin/TicketRequisition/success?pnr=${result.pnr}&strNo=${result.strNo}&perNo=${result.perNo}&tickets=${result.ticketNumbers.join(",")}`
    )
  }

  return (
    <main className="master-data-container ticket ticket-requisition">
      <div id="loading-container" />

      {/* shared header + tab-list */}
      <TicketByAdminHeader
        system={system} perno={perno} employee={employee}
        activeTab="TicketRequisition" pageTitle="Ticket" userRole={CURRENT_USER_ROLE}
      />

      {employee && (
        <div className="container">
          <input type="hidden" name="passengerJson" id="passengerJson" value={JSON.stringify(passengers)} />

          {/* ── Ticket Type + Passenger Select ─────────────────────────── */}
          <div ref={modalRef} className="card-container select-passenger">
            <div className="search-row">
              <div className="input-group" style={{ width: "100%" }}>
                <label><span>Ticket Type</span></label>
                <div style={{ display: "flex", gap: 16, width: "100%", alignItems: "center" }}>
                  <select
                    className="select-2"
                    name="ticketType"
                    id="select-tickettype"
                    value={ticketType}
                    onChange={(e) => setTicketType(e.target.value)}
                    suppressHydrationWarning
                  >
                    <option disabled value="">Select</option>
                    {TICKET_TYPE_OPTIONS.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                  {/* No Ticket Plan — แสดงเมื่อ isProbation */}
                  {IS_PROBATION && (
                    <div style={{ width: "100%" }}><span>No Ticket Plan</span></div>
                  )}
                </div>
              </div>
            </div>

            {/* Passenger Table */}
            <PassengerSelectTable
              passengers={passengers}
              familyCodes={mockFamilyCodes}
              checkedIds={checkedIds}
              onToggle={togglePassenger}
            />
          </div>

          {/* ── Segment Select (One-way / Return) ──────────────────────── */}
          <SegmentSelectSection
            airports={mockAirportList}
            rightsOfYears={RIGHTS_OF_YEARS}
            ticketType={ticketType}
            onTripTypeChange={setTripType}
          />

          {/* ── Payment + STR Ref + Requested Date ─────────────────────── */}
          <div className="ticket-admin mb-3">
            <div className="payment-select">
              <div className="input-group">
                <label><span>Payment Type</span></label>
                <select
                  className="select-2 payment"
                  name="paymentType"
                  id="payment-type"
                  value={paymentType}
                  onChange={(e) => { setPaymentType(e.target.value); setAcceptCC(false) }}
                  suppressHydrationWarning
                >
                  {paymentOptions.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
              <div className="input-group">
                <label><span>STR No. Ref</span></label>
                <input type="text" name="strNoRef" value={strNoRef}
                  onChange={(e) => setStrNoRef(e.target.value)} />
              </div>
              <div className="input-group">
                <label><span>Requested Date</span></label>
                <div className="time">{formatToday()}</div>
              </div>
            </div>
          </div>

          {/* Credit card consent — แสดงเฉพาะ CC */}
          <div className="credit-card-msg" style={{ display: showCCMsg ? "block" : "none" }}>
            <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <input type="checkbox" name="accept-credit-card"
                checked={acceptCC} onChange={(e) => setAcceptCC(e.target.checked)} />
              <div>
                <p>I confirm that I will be liable for the cost and use of tickets purchased via my login account on EST. Applicable payment will be charged on my credit card and I will receive a PNR and/or ticket number for travel.</p>
                <p>ข้าพเจ้า/ผู้ใช้บริการ ยินยอมให้บริษัทเรียกเก็บค่าบัตรโดยสารจากบัตรเครดิตที่ออกผ่านระบบ EST ซึ่งใช้รหัส-ชื่อผู้ใช้งานของตนเองในการเข้าระบบ</p>
                <p>เมื่อกด Apply Requisition แล้ว หากต้องการยกเลิกการชำระเงินด้วยบัตรเครดิต กรุณากดปุ่ม <strong>Cancel Payment</strong></p>
                <p>If cancel payment is required after Apply Requisition is submitted, please click <strong>Cancel Payment</strong> button.</p>
              </div>
            </div>
          </div>

          {/* ── Information for Ticketing ───────────────────────────────── */}
          <div className="card-container ticket-info">
            <div className="card-with-header-container">
              <div className="header">
                <span>Information for Ticketing</span>
              </div>
              <div className="body">
                <div className="info-list">
                  <div className="input-group">
                    <label><span>Phone No.</span></label>
                    <div className="info">
                      <input type="text" name="phoneNo" id="phoneNo"
                        value={phoneNo} onChange={(e) => setPhoneNo(e.target.value)} />
                    </div>
                  </div>
                  <div className="input-group">
                    <label><span>Email</span></label>
                    <div className="info">
                      <input type="text" name="email" id="email"
                        value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                  </div>
                  <div className="input-group">
                    <label><span>Contact Person</span></label>
                    <div className="info">
                      <input type="text" name="contactPerson" id="contactPerson"
                        value={employee.employeeName} disabled />
                    </div>
                  </div>
                  <div className="input-group">
                    <label><span>Function Code</span></label>
                    <div className="info">
                      <input type="text" name="functionCode" id="functionCode"
                        value={employee.functionCode} readOnly />
                    </div>
                  </div>
                </div>
                <div className="info-list-remark">
                  <div className="input-group">
                    <label><span>Remark</span></label>
                    <div className="info">
                      <input type="text" id="remark" name="remark"
                        value={remark} onChange={(e) => setRemark(e.target.value)} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="button-row justify-content-end">
            <button className="primary button" type="button" id="submit-btn"
              onClick={handleSubmit} disabled={!submitEnabled}>
              Submit
            </button>
            <input type="hidden" name="action" value="SAVE" />
            <input type="hidden" name="countDeparting" id="count-departing" />
            <input type="hidden" name="countReturning" id="count-returning" />
            <input type="hidden" name="type" id="type" value={tripType} />
            <input type="hidden" name="perNo" value={perno} />
            <input type="hidden" name="minDate" id="min-date" />
            <input type="hidden" name="worklocation" id="worklocation" />
            <input type="hidden" name="jobStatusCode" id="job-status-code" />
            <input type="hidden" name="contactName" id="contactName" value={employee.employeeName} />
          </div>
        </div>
      )}

      {/* Seat Detail Modal */}
      <div className="modal fade modal-container" id="seatDetailModal"
        aria-labelledby="seatDetailModal" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title" id="seatDetailModal">
                <span>🎫</span> <span>Explanation</span>
              </h1>
            </div>
            <div className="modal-body" />
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="primary button">Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}