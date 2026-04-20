"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import type { StrHistorySegmentModel } from "@/data/mockFlightCancelChange"
import { isFlightPast } from "@/data/mockFlightCancelChange"

declare const $: any
declare const flatpickr: any
declare const toastr: any
declare const bootstrap: any

// ─── Types ────────────────────────────────────────────────────────────────────
interface FlightResult {
  marketingCompany:   string
  flightIdentification: string
  departureLocation:  string
  arrivalLocation:    string
  departureDate:      string
  departureTime:      string
  arrivalDate:        string
  arrivalTime:        string
  flightDetails:      { legDuration: string; typeOfAircraft: string }
  productClassDetail: { serviceClass: string; availabilityStatus: string }[]
}

function formatToHHMM(dateStr: string, timeStr: string): string {
  const dt = new Date(`${dateStr}T${timeStr}`)
  return dt.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })
}

function formatDuration(dur: string): string {
  return `${dur.substring(0, 2)} hrs ${dur.substring(2, 4)} mins`
}

function formatSeatList(detail: { serviceClass: string; availabilityStatus: string }[]): string {
  return detail
    .filter((d) => !["O", "I", "G", "X", "F", "A", "P"].includes(d.serviceClass.charAt(0)))
    .map((d) => `${d.serviceClass}${d.availabilityStatus}`)
    .join(", ")
}

// ─── Flight list item (แสดงหลัง fetch) ───────────────────────────────────────
function FlightItem({
  flight,
  index,
  currentFlightNo,
}: {
  flight:          FlightResult
  index:           number
  currentFlightNo: string
}) {
  const flightNo   = `${flight.marketingCompany}${flight.flightIdentification}`
  const depTime    = formatToHHMM(flight.departureDate, flight.departureTime)
  const arrTime    = formatToHHMM(flight.arrivalDate,   flight.arrivalTime)
  const duration   = formatDuration(flight.flightDetails.legDuration)
  const seatList   = formatSeatList(flight.productClassDetail)
  const isChecked  = flightNo.trim() === currentFlightNo?.trim()

  return (
    <label>
      <input
        type="radio"
        name={`action-flight-${index}`}
        hidden
        value={flightNo}
        defaultChecked={isChecked}
      />
      <div className="flight-info-result-item flight-info-result-item-width">
        <div className="flight-line-container">
          <div className="flight-code">{flightNo}</div>
          <div className="route-line">
            <div className="text">{flight.departureLocation} {depTime}</div>
            <div className="line-group">
              <div className="top">
                <div className="dash" />
                <div className="plane">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <g clipPath="url(#plane-clip)">
                      <path d="M10.0203 6.25406L10.6879 6.21198L13.4492 8.45066L11.1202 8.53443L10.0203 6.25406Z" fill="#6F5B90" />
                      <path d="M2.3026 7.33172L2.66389 7.31406L4.83451 9.91507L5.06111 10.2109L5.44519 10.1859L20.5475 9.76252C20.6737 9.75597 20.799 9.77351 20.9161 9.8141C21.0333 9.85469 21.1398 9.9175 21.2294 9.99884C21.3191 10.0802 21.39 10.1784 21.438 10.2876C21.4861 10.3969 21.5102 10.515 21.509 10.6349C21.5114 10.7548 21.4884 10.8747 21.4415 10.9876C21.3946 11.1006 21.3246 11.2042 21.2358 11.2924C21.147 11.3807 21.0412 11.4517 20.9245 11.5014C20.8078 11.551 20.6827 11.5782 20.5565 11.5814L14.9644 11.7782L14.6819 11.7958L14.4729 11.9614L7.88043 17.3537L7.23908 17.3133L10.6215 13.174L11.6545 11.9071L9.99948 11.9712L3.6544 12.1894L2.3026 7.33172Z" fill="#6F5B90" />
                      <path fillRule="evenodd" clipRule="evenodd" d="M16.4533 14.4521C16.6024 14.1826 16.8558 13.9767 17.1579 13.8796C17.4601 13.7825 17.786 13.8022 18.0642 13.9344C18.3424 14.0665 18.5499 14.3004 18.6412 14.5844C18.7325 14.8684 18.7 15.1793 18.5509 15.4488C18.4019 15.7183 18.1484 15.9242 17.8463 16.0213C17.5442 16.1184 17.2182 16.0987 16.94 15.9665C16.6619 15.8344 16.4543 15.6006 16.363 15.3166C16.2718 15.0325 16.3042 14.7216 16.4533 14.4521Z" fill="#6F5B90" />
                    </g>
                    <defs><clipPath id="plane-clip"><rect width="24" height="24" fill="white" /></clipPath></defs>
                  </svg>
                </div>
                <div className="solid" />
              </div>
              <div className="bottom">{duration}</div>
            </div>
            <div className="text">{flight.arrivalLocation} {arrTime}</div>
          </div>
        </div>
        <div className="flight-detail-container">
          <div className="seat-section">
            <div className="label">
              <div>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M7.59 5.66207C6.81 4.88207 6.81 3.61207 7.59 2.83207C8.37 2.05207 9.64 2.05207 10.42 2.83207C11.2 3.61207 11.2 4.88207 10.42 5.66207C9.63 6.45207 8.37 6.45207 7.59 5.66207ZM6 16.2521V7.25207H4V16.2521C4 19.0121 6.24 21.2521 9 21.2521H15V19.2521H9C7.34 19.2521 6 17.9121 6 16.2521ZM20 20.3221L14.93 15.2521H11.5V11.5721C12.9 12.7221 15.1 13.7321 17 13.7321V11.5721C15.34 11.5921 13.39 10.7021 12.33 9.53207L10.93 7.98207C10.74 7.77207 10.5 7.60207 10.24 7.48207C9.95 7.34207 9.62 7.25207 9.28 7.25207H9.25C8.01 7.25207 7 8.26207 7 9.50207V15.2521C7 16.9121 8.34 18.2521 10 18.2521H15.07L18.57 21.7521L20 20.3221Z" fill="#6F5B90" />
                </svg>
              </div>
              <div>
                <strong>Seat Available</strong>
                <a href="#" className="seat-detail-modal">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M7.99967 14.6663C4.31767 14.6663 1.33301 11.6817 1.33301 7.99967C1.33301 4.31767 4.31767 1.33301 7.99967 1.33301C11.6817 1.33301 14.6663 4.31767 14.6663 7.99967C14.6663 11.6817 11.6817 14.6663 7.99967 14.6663ZM7.33301 7.33301V11.333H8.66634V7.33301H7.33301ZM7.33301 4.66634V5.99967H8.66634V4.66634H7.33301Z" fill="#351964" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="seat-list">{seatList}</div>
          </div>
          <div className="aircraft-section">
            <div><strong>Aircraft Type:</strong></div>
            <div>{flight.flightDetails.typeOfAircraft}</div>
          </div>
        </div>
        {/* seat-detail สำหรับ SeatDetailModal */}
        <div className="seat-detail">
          <ul>
            <li><p><strong>Class</strong></p><p>Business = C, D, J, I, R</p><p>Economy = Y, B, M, H, Q, T, K, S, X, V, W, L, N</p></li>
            <li><p><strong>Number of seat available</strong></p><p>9 = 9 or more than 9 seats available</p><p>RL, NL = waitlisted for bookable ticket</p></li>
            <li><p><strong>Please note that number of seat shown is a rough information.</strong></p></li>
          </ul>
        </div>
      </div>
    </label>
  )
}

// ─── Segment Row ──────────────────────────────────────────────────────────────
function SegmentRow({
  seg,
  index,
  formAction,
}: {
  seg:        StrHistorySegmentModel
  index:      number
  formAction: string
}) {
  const [flights,  setFlights]  = useState<FlightResult[]>([])
  const [loading,  setLoading]  = useState(false)
  const [mounted,  setMounted]  = useState(false)
  const past       = isFlightPast(seg.flightDate)
  const hasSegNum  = seg.segmentNum && seg.segmentNum !== "null"

  useEffect(() => {
    setMounted(true)
  }, [])

  // init flatpickr
  useEffect(() => {
    if (!mounted) return
    if (typeof flatpickr !== "undefined") {
      flatpickr(`#action-datepicker-${index}`, {
        enableTime: false, disableMobile: true,
        dateFormat: "d/m/Y", minDate: "today",
      })
    }
  }, [mounted, index])

  const convertDate = (dateStr: string) => {
    const parts = dateStr.split("/")
    return `${parts[2]}-${parts[1]}-${parts[0]}`
  }

  const fetchFlights = useCallback(async (date: string) => {
    if (!date) return
    setFlights([])
    setLoading(true)
    try {
      const res = await fetch(formAction, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          form: seg.boardPoint, to: seg.offPoint,
          date: convertDate(date), action: "GET_FLIGHT_INFO",
        }),
      })
      const data: FlightResult[] = await res.json()
      if (data.length === 0) {
        if (typeof toastr !== "undefined") toastr.error("Flight does not operate on this date")
      }
      setFlights(data)
    } catch {
      if (typeof toastr !== "undefined") toastr.error("Error fetching flight info")
    } finally {
      setLoading(false)
    }
  }, [formAction, seg.boardPoint, seg.offPoint])

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    fetchFlights(e.target.value)
  }

  return (
    <div className="row-group">
      <div className="row">
        {/* Checkbox */}
        <div className="text-center justify-content-center">
          {hasSegNum && (
            <input
              type="checkbox"
              id={`action-checkbox-${index}`}
              name={`action-checkbox-${index}`}
              disabled={past}
            />
          )}
        </div>

        {/* Current Flight */}
        <div className="text-center">{seg.flightNo}&nbsp;{seg.flightDate}</div>

        {/* Flight Date datepicker */}
        <div className="input-group">
          <input
            type="text"
            className="datepicker-flight-date"
            id={`action-datepicker-${index}`}
            name={`action-datepicker-${index}`}
            placeholder="Flight Date"
            onChange={handleDateChange}
            suppressHydrationWarning
          />
        </div>

        {/* Sector */}
        <div className="text-center">{seg.boardPoint}-{seg.offPoint}</div>

        {/* Hidden fields */}
        <input type="hidden" name={`action-boradpoint-${index}`} value={seg.boardPoint} />
        <input type="hidden" name={`action-offpoint-${index}`}  value={seg.offPoint} />
        <input type="hidden" name={`action-txid-${index}`}      value={seg.txId} />
        <input type="hidden" name={`action-segNum-${index}`}    value={seg.segmentNum} />
      </div>

      {/* Flight list */}
      <div className={`action-flight-${index} action-flight`}>
        {loading && <p style={{ padding: 8 }}>Loading flights...</p>}
        {flights.map((f, i) => (
          <FlightItem key={i} flight={f} index={index} currentFlightNo={seg.flightNo} />
        ))}
      </div>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function ChangeFlightFormClient({
  system,
  pnr,
  txid,
  perNo,
  email,
  ticketType,
  entitlementClass,
  strStatus,
  segments,
  formAction,
  backUrl,
  successUrl,
}: {
  system:           string
  pnr:              string
  txid:             string
  perNo:            string
  email:            string
  ticketType:       string
  entitlementClass: string
  strStatus:        string
  segments:         StrHistorySegmentModel[]
  formAction:       string
  backUrl?:         string   // default: /HREST/${system}/Flight/Change
  successUrl?:      string   // default: /HREST/${system}/Flight/Change/success
}) {
  const router                      = useRouter()
  const [hasChecked, setHasChecked] = useState(false)
  const [open,       setOpen]       = useState(false)
  const [loading,    setLoading]    = useState(false)

  // seat-detail modal — event delegation
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const trigger = (e.target as HTMLElement).closest(".seat-detail-modal")
      if (!trigger) return
      e.preventDefault()
      const flightItem = trigger.closest("label")
      if (!flightItem) return
      const seatDetail = flightItem.querySelector(".seat-detail")
      const modalBody  = document.querySelector("#seatDetailModal .modal-body")
      if (seatDetail && modalBody) modalBody.innerHTML = seatDetail.innerHTML
      if (typeof bootstrap !== "undefined") {
        new bootstrap.Modal(document.getElementById("seatDetailModal")).show()
      }
    }
    document.addEventListener("click", handler)
    return () => document.removeEventListener("click", handler)
  }, [])

  // enable Submit button
  useEffect(() => {
    const update = () => {
      const any = Array.from(
        document.querySelectorAll<HTMLInputElement>('input[id^="action-checkbox-"]:checked')
      ).length > 0
      setHasChecked(any)
      const btn = document.getElementById("submit-button") as HTMLButtonElement | null
      if (btn) btn.disabled = !any
    }
    document.addEventListener("change", update)
    update()
    return () => document.removeEventListener("change", update)
  }, [])

  const handleConfirm = async () => {
    setLoading(true)
    try {
      // TODO: uncomment เมื่อ backend พร้อม
      // const form     = document.getElementById("form-action") as HTMLFormElement
      // const formData = new FormData(form)
      // const res      = await fetch(formAction, { method: "POST", body: formData })
      // const json     = await res.json()
      // if (json?.status === false) {
      //   if (typeof toastr !== "undefined") toastr.error(json?.message)
      //   return
      // }
      // window.location.href = json?.redirect ?? `/HREST/${system}/Flight/Change/success?pnr=${pnr}`

      // mock — redirect ไป success ชั่วคราว
      window.location.href = successUrl
        ? `${successUrl}?pnr=${pnr}`
        : `/HREST/${system}/Flight/Change/success?pnr=${pnr}`
    } catch {
      if (typeof toastr !== "undefined") toastr.error("Submit failed")
    } finally {
      setLoading(false)
      setOpen(false)
    }
  }

  return (
    <>
      <form id="form-action" action={formAction} method="post">
        <div className="card-with-header-container change-flight-container">
          <div className="header">
            <span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18.5002 4.11031L13.5102 2.24031C12.6802 1.93031 11.3202 1.93031 10.4902 2.24031L5.50016 4.11031C4.35016 4.54031 3.41016 5.90031 3.41016 7.12031V14.5503C3.41016 15.7303 4.19016 17.2803 5.14016 17.9903L9.44016 21.2003C10.8502 22.2603 13.1702 22.2603 14.5802 21.2003L18.8802 17.9903C19.8302 17.2803 20.6102 15.7303 20.6102 14.5503V7.12031C20.5902 5.90031 19.6502 4.54031 18.5002 4.11031ZM11.9302 7.03031C13.1102 7.03031 14.0702 7.99031 14.0702 9.17031C14.0702 10.3303 13.1602 11.2603 12.0102 11.3003H11.9102C10.7102 11.2603 9.81016 10.3303 9.81016 9.17031C9.80016 7.99031 10.7602 7.03031 11.9302 7.03031ZM14.1902 16.3603C13.5802 16.7603 12.7902 16.9703 12.0002 16.9703C11.2102 16.9703 10.4102 16.7703 9.81016 16.3603C9.24016 15.9803 8.93016 15.4603 8.92016 14.8903C8.92016 14.3303 9.24016 13.7903 9.81016 13.4103C11.0202 12.6103 12.9902 12.6103 14.2002 13.4103C14.7702 13.7903 15.0902 14.3103 15.0902 14.8803C15.0802 15.4403 14.7602 15.9803 14.1902 16.3603Z" fill="white" />
            </svg>
            </span>
            <span>Change Flight</span>
          </div>
          <div className="body">
            <div className="light-table-container container">
              <div className="light-table">
                <div className="thead">
                  <div className="row">
                    <div className="text-center">Select</div>
                    <div className="text-center">Current Flight</div>
                    <div>Flight Date</div>
                    <div className="text-center">Sector</div>
                  </div>
                </div>
                <div className="tbody">
                  {segments.map((seg, index) => (
                    <SegmentRow
                      key={index}
                      seg={seg}
                      index={index}
                      formAction={formAction}
                    />
                  ))}
                </div>

                {/* Hidden fields */}
                <input type="hidden" name="action-count-index" value={segments.length} />
                <input type="hidden" name="action-pnr"         value={pnr} />
                <input type="hidden" name="action-perno"       value={perNo} />
                <input type="hidden" name="action-email"       value={email} />
                <input type="hidden" name="action-ticket-type" value={ticketType} />
                <input type="hidden" name="action-class"       value={entitlementClass} />
                <input type="hidden" name="action"             value="SAVE_CHANGE_FLIGHT" />
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Button row — อยู่ใน Client Component เพื่อ control disabled state */}
      <div className="button-row justify-content-end" style={{ marginTop: 16 }}>
        <a href={backUrl ?? `/HREST/${system}/Flight/Change`} className="ghost button">Back</a>
        <button
          type="button"
          className="primary button"
          id="submit-button"
          disabled={!hasChecked}
          onClick={() => setOpen(true)}
        >
          Submit
        </button>
      </div>

      {/* Confirm modal — React state (ไม่ใช้ Bootstrap backdrop) */}
      {open && (
        <>
          <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9998 }} />
          <div style={{
            position: "fixed", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            zIndex: 9999, background: "#fff", borderRadius: 8,
            width: "min(480px,90vw)", overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          }}>
            <div style={{ background: "#351964", padding: "16px 20px", color: "#fff" }}>
              <strong>Confirmation</strong>
            </div>
            <div style={{ padding: "20px 24px" }}>
              <p>Your selected flight will be changed after click Confirm.</p>
            </div>
            <div style={{ padding: "12px 24px 20px", display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button className="ghost button" onClick={() => setOpen(false)} disabled={loading}>Close</button>
              <button className="primary button" onClick={handleConfirm} disabled={loading}>
                {loading ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </>
      )}

      {/* SeatDetailModal */}
      <div className="modal fade modal-container" id="seatDetailModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title">
                <span>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect width="32" height="32" rx="6.4" fill="#6F5B90" />
                    <path d="M22.552 9.59961H9.6C8.72 9.59961 8.008 10.3196 8.008 11.1996V14.3996C8.888 14.3996 9.6 15.1196 9.6 15.9996C9.6 16.8796 8.888 17.5996 8 17.5996V20.7996C8 21.6796 8.72 22.3996 9.6 22.3996H22.4C23.28 22.3996 24 21.6796 24 20.7996V11.1996C24 10.3196 23.352 9.59961 22.552 9.59961ZM20.584 17.0396L13.496 18.9276L12.168 16.6236L12.912 16.4236L13.92 17.2156L15.832 16.7036L13.912 13.3756L15.032 13.0716L18.24 16.0636L20.192 15.5436C20.6 15.4316 21.024 15.6796 21.136 16.0876C21.24 16.4956 21 16.9196 20.584 17.0396Z" fill="white" />
                  </svg>
                </span>
                <span>Explanation</span>
              </h1>
            </div>
            <div className="modal-body" />
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="ghost button" data-bs-dismiss="modal">Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}