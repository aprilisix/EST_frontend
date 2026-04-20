"use client"

import { useState, useEffect, useCallback } from "react"
import TravelClassCard from "./TravelClassCard"
import { CityAirport, FlightResult } from "@/data/mockMyTripStep2"

declare const $: any
declare const flatpickr: any
declare const toastr: any

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmtHHMM(date: string, time: string) {
  const d = new Date(`${date}T${time}`)
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false })
}

// ระยะเวลาบิน
function fmtDuration(s: string) {
  return `${s.substring(0, 2)} hrs ${s.substring(2, 4)} mins`
}

//สร้าง list ของที่นั่ง ที่นั่งเหลือกี่ที่ในแต่ละ class
function seatList(detail: FlightResult["productClassDetail"]) {
  return detail
    .filter((i) => !["O", "I", "G", "X", "F", "A", "P"].includes(i.serviceClass.charAt(0)))
    .map((i) => `${i.serviceClass}${i.availabilityStatus}`)
    .join(", ")
}

//เลือกได้ไม่เกิน 3 เดือน
function maxDate3M() {
  const d = new Date(); d.setMonth(d.getMonth() + 3)
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`
}

// ─── SVG icons ────────────────────────────────────────────────────────────────

const IconFrom = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M20.2544 6.5592C20.3513 6.553 20.4514 6.5561 20.5453 6.58403C20.6921 6.62497 20.8233 6.70917 20.9216 6.82567C21.02 6.94217 21.081 7.08557 21.0967 7.23721C21.1124 7.38886 21.0822 7.54173 21.0098 7.67594C20.9375 7.81015 20.8264 7.91947 20.6911 7.9897L16.3515 10.341L16.1087 10.462L16.0117 10.7289L13.1275 17.6626L12.7877 17.8077L13.6123 13.2261L13.9032 11.6505L12.4968 12.4022L7.60019 15.0444L4.52121 11.6986L4.64223 11.6257L7.47918 12.8871L7.84223 13.0562L8.15719 12.8622L19.9642 6.63212C20.0544 6.58681 20.1535 6.56191 20.2544 6.5592Z" fill="#6F5B90" />
    <path d="M10.5333 7.57777L13.5153 8.30466L11.915 9.12929L10.1695 7.79576L10.5333 7.57777Z" fill="#6F5B90" />
  </svg>
)
const IconTo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <g clipPath="url(#clipTo)">
      <path d="M10.0206 6.25418L10.6882 6.2121L13.4495 8.45078L11.1204 8.53456L10.0206 6.25418Z" fill="#6F5B90" />
      <path d="M2.30285 7.33184L2.66414 7.31418L4.83475 9.91519L5.06136 10.211L5.44543 10.186L20.5477 9.76264C20.6739 9.75609 20.7992 9.77363 20.9164 9.81422C21.0335 9.85481 21.14 9.91763 21.2297 9.99896C21.3193 10.0803 21.3903 10.1785 21.4383 10.2877C21.4863 10.397 21.5104 10.5151 21.5093 10.6351C21.5116 10.7549 21.4887 10.8748 21.4417 10.9877C21.3948 11.1007 21.3249 11.2043 21.2361 11.2926C21.1473 11.3808 21.0414 11.4518 20.9247 11.5015C20.8081 11.5511 20.6829 11.5783 20.5568 11.5816L14.9647 11.7784L14.6821 11.7959L14.4731 11.9615L7.88067 17.3538L7.23932 17.3134L10.6218 13.1742L11.6548 11.9072L9.99973 11.9713L3.65464 12.1895L2.30285 7.33184Z" fill="#6F5B90" />
      <path fillRule="evenodd" clipRule="evenodd" d="M16.4535 14.4522C16.6026 14.1828 16.8561 13.9768 17.1582 13.8797C17.4603 13.7826 17.7863 13.8023 18.0644 13.9345C18.3426 14.0667 18.5502 14.3005 18.6414 14.5845C18.7327 14.8685 18.7002 15.1794 18.5512 15.4489C18.4021 15.7184 18.1486 15.9243 17.8465 16.0214C17.5444 16.1185 17.2184 16.0988 16.9403 15.9666C16.6621 15.8345 16.4546 15.6007 16.3633 15.3167C16.272 15.0327 16.3045 14.7217 16.4535 14.4522Z" fill="#6F5B90" />
    </g>
    <defs><clipPath id="clipTo"><rect width="24" height="24" fill="white" /></clipPath></defs>
  </svg>
)
const IconDate = () => (
  <svg width="25" height="24" viewBox="0 0 25 24" fill="none">
    <path d="M15.9005 12.1825C15.9587 12.2406 16.0049 12.3095 16.0364 12.3855C16.0679 12.4614 16.0841 12.5428 16.0841 12.625C16.0841 12.7072 16.0679 12.7886 16.0364 12.8645C16.0049 12.9405 15.9587 13.0094 15.9005 13.0675L12.1505 16.8175C12.0925 16.8757 12.0235 16.9219 11.9475 16.9534C11.8716 16.9849 11.7902 17.0011 11.708 17.0011C11.6258 17.0011 11.5444 16.9849 11.4685 16.9534C11.3925 16.9219 11.3236 16.8757 11.2655 16.8175L9.39051 14.9425C9.3324 14.8844 9.2863 14.8154 9.25485 14.7395C9.2234 14.6636 9.20722 14.5822 9.20722 14.5C9.20722 14.4178 9.2234 14.3364 9.25485 14.2605C9.2863 14.1846 9.3324 14.1156 9.39051 14.0575C9.50787 13.9401 9.66704 13.8742 9.83301 13.8742C9.91519 13.8742 9.99656 13.8904 10.0725 13.9218C10.1484 13.9533 10.2174 13.9994 10.2755 14.0575L11.708 15.4913L15.0155 12.1825C15.0736 12.1243 15.1425 12.0781 15.2185 12.0466C15.2944 12.0151 15.3758 11.9989 15.458 11.9989C15.5402 11.9989 15.6216 12.0151 15.6975 12.0466C15.7735 12.0781 15.8425 12.1243 15.9005 12.1825Z" fill="#6F5B90" />
    <path d="M6.70801 2C6.87377 2 7.03274 2.06585 7.14995 2.18306C7.26716 2.30027 7.33301 2.45924 7.33301 2.625V3.25H17.333V2.625C17.333 2.45924 17.3989 2.30027 17.5161 2.18306C17.6333 2.06585 17.7922 2 17.958 2C18.1238 2 18.2827 2.06585 18.4 2.18306C18.5172 2.30027 18.583 2.45924 18.583 2.625V3.25H19.833C20.496 3.25 21.1319 3.51339 21.6008 3.98223C22.0696 4.45107 22.333 5.08696 22.333 5.75V19.5C22.333 20.163 22.0696 20.7989 21.6008 21.2678C21.1319 21.7366 20.496 22 19.833 22H4.83301C4.16997 22 3.53408 21.7366 3.06524 21.2678C2.5964 20.7989 2.33301 20.163 2.33301 19.5V5.75C2.33301 5.08696 2.5964 4.45107 3.06524 3.98223C3.53408 3.51339 4.16997 3.25 4.83301 3.25H6.08301V2.625C6.08301 2.45924 6.14886 2.30027 6.26607 2.18306C6.38328 2.06585 6.54225 2 6.70801 2ZM4.83301 4.5C4.50149 4.5 4.18354 4.6317 3.94912 4.86612C3.7147 5.10054 3.58301 5.41848 3.58301 5.75V19.5C3.58301 19.8315 3.7147 20.1495 3.94912 20.3839C4.18354 20.6183 4.50149 20.75 4.83301 20.75H19.833C20.1645 20.75 20.4825 20.6183 20.7169 20.3839C20.9513 20.1495 21.083 19.8315 21.083 19.5V5.75C21.083 5.41848 20.9513 5.10054 20.7169 4.86612C20.4825 4.6317 20.1645 4.5 19.833 4.5H4.83301Z" fill="#6F5B90" />
    <path d="M5.45801 7C5.45801 6.83424 5.52386 6.67527 5.64107 6.55806C5.75828 6.44085 5.91725 6.375 6.08301 6.375H18.583C18.7488 6.375 18.9077 6.44085 19.025 6.55806C19.1422 6.67527 19.208 6.83424 19.208 7V8.25C19.208 8.41576 19.1422 8.57473 19.025 8.69194C18.9077 8.80915 18.7488 8.875 18.583 8.875H6.08301C5.91725 8.875 5.75828 8.80915 5.64107 8.69194C5.52386 8.57473 5.45801 8.41576 5.45801 8.25V7Z" fill="#6F5B90" />
  </svg>
)

// ─── Airport select ───────────────────────────────────────────────────────────

function AirportSelect({ id, name, airports, extraClass = "" }: {
  id: string; name: string; airports: CityAirport[]; extraClass?: string
}) {
  return (
    <select className={`select-2 ${extraClass}`} id={id} name={name} defaultValue="" suppressHydrationWarning>
      <option disabled value="">Select</option>
      {airports.map((a) => (
        <option key={a.airPortCode} value={a.airPortCode}>{a.airPortCode} : {a.cityName}</option>
      ))}
    </select>
  )
}

function EntitledRoute({
  part, variant, partZone, rightsOfYears,
}: {
  part: string
  variant: "R" | "Z"
  partZone: string
  rightsOfYears: string[]
}) {

  const yearName = part === "oneway-departing" ? "onewaydepartingYear"
    : part === "departing" ? "departingYear"
      : "returningYear"
  const yearId = part === "oneway-departing" ? "oneway-entitled-ticket-year"
    : part === "departing" ? "departing-entitled-ticket-year"
      : "returning-entitled-ticket-year"
  const routeName = part === "returning" ? "routeReturning" : "routeDeparting"
  const routeId = part === "oneway-departing" ? "oneway-entitled-route"
    : part === "departing" ? "departing-entitled-route"
      : "returning-entitled-route"

  const yearWrapperClass =
    part === "oneway-departing" ? "input-group entitled-ticket-year"
      : part === "departing" ? "input-group entitled-ticket-year-return-departing"
        : "input-group entitled-ticket-year-return-returning"

  const defaultRoute = partZone.toUpperCase() === "I" ? "I"
    : partZone.toUpperCase() === "D" ? "D"
      : ""

  const currentYear = new Date().getFullYear().toString()
  const defaultYear = rightsOfYears.includes(currentYear) ? currentYear : (rightsOfYears[0] ?? "")

  return (
    <div className="select-route">
      <div className="ticket-right-select">

        <div className={yearWrapperClass}>
          {variant === "R" ? (
            
            <>
              <label><span>Entitled Ticket Year</span></label>
              <div>
                <select
                  className="select-2 destination"
                  name={yearName}
                  id={yearId}
                  defaultValue={defaultYear}
                  suppressHydrationWarning
                >
                  <option disabled value="">Please Select</option>
                  {rightsOfYears.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
            </>
          ) : (

            <div>
              <input type="hidden" name={yearName} id={yearId} value={rightsOfYears[0] ?? ""} />
            </div>
          )}
        </div>

        {/* ── Route field ── */}
        <div className="input-group entitled-ticket-of">
          {(variant === "R" || part === "returning") && (
            <label><span>Entitled Ticket of</span></label>
          )}
          <div>
            <select
              className="select-2 destination"
              name={routeName}
              id={routeId}
              defaultValue={defaultRoute}
              suppressHydrationWarning
            >
              <option value="" disabled>Please Select</option>
              {partZone.toUpperCase() === "D" && <option value="D">DOM</option>}
              <option value="I">INTER</option>
            </select>
          </div>
        </div>

      </div>
    </div>
  )
}

function SegmentRow({
  rowId, part, airports, onRemove, formAction, onFlightSelect,
}: {
  rowId: number
  part: string
  airports: CityAirport[]
  onRemove: (id: number) => void
  formAction: string
  onFlightSelect: (key: string) => void
}) {
  const [flights, setFlights] = useState<FlightResult[]>([])
  const [loading, setLoading] = useState(false)

  const fetchFlights = async () => {
    const origin = (document.getElementById(`${part}-origin-select-${rowId}`) as HTMLSelectElement)?.value
    const dest = (document.getElementById(`${part}-destination-select-${rowId}`) as HTMLSelectElement)?.value
    const date = (document.getElementById(`${part}-picker-${rowId}`) as HTMLInputElement)?.value
    if (!origin || !dest || !date) return
    if (origin === dest) { toastr?.error("Origin and Destination cannot be the same"); return }
    setLoading(true)
    try {
      const res = await fetch(formAction, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ form: origin, to: dest, date, action: "GET_FLIGHT_INFO" }),
      })
      const data: FlightResult[] = await res.json()
      if (!data.length) toastr?.error("Flight does not operate on this date")
      setFlights(data)
    } catch {
      toastr?.error("Error fetching flight info")
    } finally {
      setLoading(false)
    }
  }

  const wrapClass = part === "returning" ? "return-returning-dynamic" : "return-departing-dynamic"

  return (
    <div className={wrapClass}>
      <div className="input-group-row">
        <div className="input-section-search">

          {/* From */}
          <div className="input-group">
            <label><span><IconFrom /></span><span>From</span></label>
            <AirportSelect
              id={`${part}-origin-select-${rowId}`}
              name={`${part}-origin-select-${rowId}`}
              airports={airports}
              extraClass="orign"
            />
          </div>

          {/* To */}
          <div className="input-group">
            <label><span><IconTo /></span><span>To</span></label>
            <AirportSelect
              id={`${part}-destination-select-${rowId}`}
              name={`${part}-destination-select-${rowId}`}
              airports={airports}
              extraClass="destination"
            />
          </div>

          {/* Travel Date */}
          <div className="input-group">
            <label><span><IconDate /></span><span>Travel Date</span></label>
            <div>
              <input
                type="text"
                className={`datepicker-flight-date${part === "returning" ? " endDate" : ""}`}
                placeholder="Select Date"
                id={`${part}-picker-${rowId}`}
                name={`${part}-picker-${rowId}`}
                onChange={fetchFlights}
                suppressHydrationWarning
              />
            </div>
          </div>

          {/* Remove button — CSS hides it in :first-child container, shows in :not(:first-child) */}
          <button type="button" className="remove-button" onClick={() => onRemove(rowId)}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="#000000" strokeWidth="1" />
              <line x1="8" y1="12" x2="16" y2="12" stroke="#000000" strokeWidth="1" strokeLinecap="round" />
            </svg>
          </button>

        </div>
      </div>

      {/* Flight results */}
      <div className="flight-select">
        {loading && <p>Loading flights...</p>}
        {flights.map((f, i) => <FlightItem key={i} flight={f} part={part} rowId={rowId} onFlightSelect={onFlightSelect} />)}
      </div>
    </div>
  )
}

// ─── Flight result item ───────────────────────────────────────────────────────

function FlightItem({ flight, part, rowId, onFlightSelect }: {
  flight: FlightResult; part: string; rowId: number
  onFlightSelect: (key: string) => void
}) {
  const no = flight.marketingCompany + flight.flightIdentification
  const dep = `${flight.departureLocation} ${fmtHHMM(flight.departureDate, flight.departureTime)}`
  const arr = `${flight.arrivalLocation} ${fmtHHMM(flight.arrivalDate, flight.arrivalTime)}`
  return (
    <label>
      <input type="radio" name={`${part}-flight-${rowId}`} hidden value={no}
        onChange={() => onFlightSelect(`${part}-${rowId}`)} />
      <div className="flight-info-result-item">
        <div className="flight-line-container">
          <div className="flight-code">{no}</div>
          <div className="route-line">
            <div className="text">{dep}</div>
            <div className="line-group">
              <div className="top">
                <div className="dash"></div>
                <div className="plane">✈</div>
                <div className="solid"></div>
              </div>
              <div className="bottom">{fmtDuration(flight.flightDetails.legDuration)}</div>
            </div>
            <div className="text">{arr}</div>
          </div>
        </div>
        <div className="flight-detail-container">
          <div className="seat-section">
            <div className="label">
              <div>💺</div>
              <div>
                <strong>Seat Available</strong>
                <a href="#" className="seat-detail-modal">ℹ</a>
              </div>
            </div>
            <div className="seat-list">{seatList(flight.productClassDetail)}</div>
          </div>
          <div className="aircraft-section">
            <div><strong>Aircraft Type:</strong></div>
            <div>{flight.flightDetails.typeOfAircraft}</div>
          </div>
        </div>
        <div className="seat-detail">
          <ul>
            <li><p><strong>Class</strong></p><p>Business = C,D,J,I (Staff=R)</p><p>Economy = Y,B,M... (Staff=N)</p></li>
            <li><p><strong>Number of seat available</strong></p><p>9 = 9 or more seats</p><p>RL,EL,NL = waitlisted</p></li>
          </ul>
        </div>
      </div>
    </label>
  )
}


interface SectionProps {
  part: string
  rows: { id: number }[]
  airports: CityAirport[]
  formAction: string
  partZone: string
  ticketType: string
  variant: "R" | "Z"
  rightsOfYears: string[]
  onAdd: () => void
  onRemove: (id: number) => void
  addButtonId: string
  onFlightSelect: (key: string) => void
}

function SegmentSection({
  part, rows, airports, formAction, partZone, ticketType,
  variant, rightsOfYears, onAdd, onRemove, addButtonId, onFlightSelect,
}: SectionProps) {
  // EntitledRoute (DOM/INTER select) แสดงเฉพาะ R2100 เท่านั้น
  // Z-type ไม่มี route select 
  const needsRoute = ticketType === "R2100"

  return (
    <>
      {needsRoute && (
        <EntitledRoute
          part={part}
          variant={variant}
          partZone={partZone}
          rightsOfYears={rightsOfYears}
        />
      )}

      <div>
        {rows.map((row) => (
          <div key={row.id} className="input-group-dynamic-row-container">
            <SegmentRow
              rowId={row.id}
              part={part}
              airports={airports}
              onRemove={onRemove}
              formAction={formAction}
              onFlightSelect={onFlightSelect}
            />
          </div>
        ))}
      </div>

      <div className="add-button-non-action">
        <button
          type="button"
          className="button"
          id={addButtonId}
          onClick={onAdd}
          disabled={rows.length >= 3}
        >
          + Add Segment
        </button>
      </div>
    </>
  )
}

// ─── Main SegmentCard ─────────────────────────────────────────────────────────

interface SegmentCardProps {
  airports: CityAirport[]
  rightsOfYears: string[]
  partZone: string
  ticketType: string
  formAction: string
  variant: "R" | "Z"
  isHiddenBusinessClass: boolean
  onSegmentChange?: (hasAll: boolean) => void
}

export default function SegmentCard({
  airports, rightsOfYears, partZone, ticketType, formAction,
  variant, isHiddenBusinessClass, onSegmentChange,
}: SegmentCardProps) {
  const [mounted, setMounted] = useState(false)
  const [tripType, setTripType] = useState<"one-way" | "round-trip">("one-way")
  const [depRows, setDepRows] = useState<{ id: number }[]>([{ id: 0 }])
  const [retRows, setRetRows] = useState<{ id: number }[]>([{ id: 0 }])
  const [nextDepId, setNextDepId] = useState(1)
  const [nextRetId, setNextRetId] = useState(1)
  const [disableBusiness, setDisableBusiness] = useState(false)
  // track which rows have a flight selected: key = "part-rowId"
  const [selectedFlights, setSelectedFlights] = useState<Set<string>>(new Set())

  useEffect(() => { setMounted(true) }, [])

  useEffect(() => {
    if (!mounted) return
    if (typeof $ === "undefined" || !$.fn?.select2) return
    requestAnimationFrame(() => {
      $(".select-2").each(function (this: HTMLElement) {
        const $el = $(this)
        if ($el.data("select2")) $el.select2("destroy")
      })
      $(".select-2").select2({ minimumResultsForSearch: 10, width: "100%" })
      if (typeof flatpickr !== "undefined") {
        flatpickr(".datepicker-flight-date", {
          enableTime: false, disableMobile: true,
          dateFormat: "d/m/Y", minDate: "today", maxDate: maxDate3M(),
        })
      }
    })
  }, [mounted, tripType, depRows, retRows])

  const switchTab = useCallback((type: "one-way" | "round-trip") => {
    setTripType(type)
    setDepRows([{ id: 0 }]); setNextDepId(1)
    setRetRows([{ id: 0 }]); setNextRetId(1)
    setSelectedFlights(new Set())
    onSegmentChange?.(false)
  }, [onSegmentChange])

  const handleFlightSelect = useCallback((key: string) => {
    setSelectedFlights((prev) => {
      const next = new Set(prev)
      next.add(key)
      return next
    })
  }, [])

  useEffect(() => {
    const isReturn = tripType === "round-trip"
    const allSelected = isReturn
      ? [...depRows, ...retRows.map(r => ({ ...r, part: "returning" }))].length > 0 &&
      depRows.every((r) => selectedFlights.has(`departing-${r.id}`)) &&
      retRows.every((r) => selectedFlights.has(`returning-${r.id}`))
      : depRows.every((r) => selectedFlights.has(`oneway-departing-${r.id}`))
    onSegmentChange?.(allSelected)
  }, [selectedFlights, tripType, depRows, retRows])

  const addDep = () => {
    if (depRows.length < 3) { setDepRows(p => [...p, { id: nextDepId }]); setNextDepId(n => n + 1) }
  }
  const addRet = () => {
    if (retRows.length < 3) { setRetRows(p => [...p, { id: nextRetId }]); setNextRetId(n => n + 1) }
  }
  const rmDep = (id: number) => setDepRows(p => p.filter(r => r.id !== id))
  const rmRet = (id: number) => setRetRows(p => p.filter(r => r.id !== id))

  const sectionProps = { airports, formAction, partZone, ticketType, variant, rightsOfYears, onFlightSelect: handleFlightSelect }

  return (
    <div className="card-with-header-container my-trip-select-segment">
      {/* Header */}
      <div className="header">
        <span>
          <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip-seg)">
              <path d="M6.77533 7.71967C6.63468 7.86032 6.55566 8.05109 6.55566 8.25C6.55566 8.44891 6.63468 8.63968 6.77533 8.78033C6.91599 8.92098 7.10675 9 7.30566 9H17.8057C18.0046 9 18.1953 8.92098 18.336 8.78033C18.4766 8.63968 18.5557 8.44891 18.5557 8.25C18.5557 8.05109 18.4766 7.86032 18.336 7.71967C18.1953 7.57902 18.0046 7.5 17.8057 7.5H7.30566C7.10675 7.5 6.91599 7.57902 6.77533 7.71967Z" fill="white" />
              <path d="M6.77533 15.2197C6.63468 15.3603 6.55566 15.5511 6.55566 15.75C6.55566 15.9489 6.63468 16.1397 6.77533 16.2803C6.91599 16.421 7.10675 16.5 7.30566 16.5H17.8057C18.0046 16.5 18.1953 16.421 18.336 16.2803C18.4766 16.1397 18.5557 15.9489 18.5557 15.75C18.5557 15.5511 18.4766 15.3603 18.336 15.2197C18.1953 15.079 18.0046 15 17.8057 15H7.30566C7.10675 15 6.91599 15.079 6.77533 15.2197Z" fill="white" />
              <path d="M6.995 10.9393C7.27631 10.658 7.65784 10.5 8.05566 10.5H17.0557C17.4535 10.5 17.835 10.658 18.1163 10.9393C18.3976 11.2206 18.5557 11.6022 18.5557 12C18.5557 12.3978 18.3976 12.7794 18.1163 13.0607C17.835 13.342 17.4535 13.5 17.0557 13.5H8.05566C7.65784 13.5 7.27631 13.342 6.995 13.0607C6.7137 12.7794 6.55566 12.3978 6.55566 12C6.55566 11.6022 6.7137 11.2206 6.995 10.9393Z" fill="white" />
              <path fillRule="evenodd" clipRule="evenodd" d="M1.21467 5.15901C0.792717 5.58097 0.555664 6.15326 0.555664 6.75V9C0.555664 9.19891 0.634682 9.38968 0.775334 9.53033C0.915986 9.67098 1.10675 9.75 1.30566 9.75C1.9024 9.75 2.4747 9.98705 2.89665 10.409C3.31861 10.831 3.55566 11.4033 3.55566 12C3.55566 12.5967 3.31861 13.169 2.89665 13.591C2.4747 14.0129 1.9024 14.25 1.30566 14.25C1.10675 14.25 0.915986 14.329 0.775334 14.4697C0.634682 14.6103 0.555664 14.8011 0.555664 15V17.25C0.555664 17.8467 0.792717 18.419 1.21467 18.841C1.63663 19.2629 2.20893 19.5 2.80566 19.5H22.3057C22.9024 19.5 23.4747 19.2629 23.8967 18.841C24.3186 18.419 24.5557 17.8467 24.5557 17.25V15C24.5557 14.8011 24.4766 14.6103 24.336 14.4697C24.1953 14.329 24.0046 14.25 23.8057 14.25C23.2089 14.25 22.6366 14.0129 22.2147 13.591C21.7927 13.169 21.5557 12.5967 21.5557 12C21.5557 11.4033 21.7927 10.831 22.2147 10.409C22.6366 9.98705 23.2089 9.75 23.8057 9.75C24.0046 9.75 24.1953 9.67098 24.336 9.53033C24.4766 9.38968 24.5557 9.19891 24.5557 9V6.75C24.5557 6.15326 24.3186 5.58097 23.8967 5.15901C23.4747 4.73705 22.9024 4.5 22.3057 4.5H2.80566C2.20893 4.5 1.63663 4.73705 1.21467 5.15901Z" fill="white" />
            </g>
            <defs><clipPath id="clip-seg"><rect width="24" height="24" fill="white" transform="translate(0.555664)" /></clipPath></defs>
          </svg>
        </span>
        <span>Select Segments</span>
      </div>

      <div className="body">
        {/* Travel Class — Z-type only */}
        {variant === "Z" && (
          <TravelClassCard
            isHiddenBusinessClass={isHiddenBusinessClass}
            disableBusiness={disableBusiness}
          />
        )}

        <div className="type-select-container">
          {/* Trip type tabs */}
          <div className="type-select-row nav" role="tablist">
            <label
              data-bs-toggle="tab" data-bs-target="#tab-one-way"
              role="tab" aria-controls="tab-one-way"
              aria-selected={tripType === "one-way"}
              onClick={() => switchTab("one-way")}
            >
              <input type="radio" name="trip-type" value="one-way" className="trip-type"
                defaultChecked hidden onChange={() => { }} />
              <div className="button">One-way</div>
            </label>
            <label
              data-bs-toggle="tab" data-bs-target="#tab-return"
              role="tab" aria-controls="tab-return"
              aria-selected={tripType === "round-trip"}
              onClick={() => switchTab("round-trip")}
            >
              <input type="radio" name="trip-type" value="round-trip" className="trip-type"
                hidden onChange={() => { }} />
              <div className="button">Return</div>
            </label>
          </div>

          {mounted && (
            <div className="tab-content">

              {/* ── One-way ── */}
              {tripType === "one-way" && (
                <div className="tab-pane fade show active" id="tab-one-way" role="tabpanel">
                  <div className="return-departing-dynamic">
                    <div className="location-select">
                      <div className="type-name">Departing</div>
                      <div className="oneway-departing-select">
                        <SegmentSection
                          part="oneway-departing"
                          rows={depRows}
                          onAdd={addDep}
                          onRemove={rmDep}
                          addButtonId="addNewRowOneWay"
                          {...sectionProps}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ── Return ── */}
              {tripType === "round-trip" && (
                <div className="tab-pane fade show active" id="tab-return" role="tabpanel">
                  {/* Departing */}
                  <div className="location-select">
                    <div className="type-name">Departing</div>
                    <div className="departing-select">
                      <SegmentSection
                        part="departing"
                        rows={depRows}
                        onAdd={addDep}
                        onRemove={rmDep}
                        addButtonId="addNewRowD"
                        {...sectionProps}
                      />
                    </div>
                  </div>
                  {/* Returning */}
                  <div className="location-select">
                    <div className="type-name">Returning</div>
                    <div className="returning-select">
                      <SegmentSection
                        part="returning"
                        rows={retRows}
                        onAdd={addRet}
                        onRemove={rmRet}
                        addButtonId="addNewRowR"
                        {...sectionProps}
                      />
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  )
}