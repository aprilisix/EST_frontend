"use client"
import { useRef, useEffect, useState } from "react"
import type { AirportOption, FlightResult } from "@/data/mockTicketRequisition"
import { mockSearchFlights } from "@/data/mockTicketRequisition"

declare const flatpickr: (el: HTMLElement, opts: Record<string, unknown>) => { destroy: () => void }

// Airport options helper
function AirportOptions({ airports }: { airports: AirportOption[] }) {
  return (
    <>
      {airports.map((a) => (
        <option key={a.code} value={a.code}>{a.code} : {a.cityName}</option>
      ))}
    </>
  )
}

// Flight results mini-list
function FlightResultList({ flights, selected, onSelect }: {
  flights: FlightResult[]
  selected: number | null
  onSelect: (seq: number) => void
}) {
  if (!flights.length) return null
  return (
    <div className="flight-select">
      {flights.map((f) => (
        <label key={f.seqNo} style={{ display: "flex", gap: 8, alignItems: "center", padding: "4px 0", cursor: "pointer" }}>
          <input
            type="radio"
            name={`flight-${f.from}-${f.to}`}
            value={f.seqNo}
            checked={selected === f.seqNo}
            onChange={() => onSelect(f.seqNo)}
          />
          <span>{f.flightNo}</span>
          <span>{f.from}-{f.to}</span>
          <span>{f.depTime}→{f.arrTime}</span>
          <span className={f.status === "HL" ? "text-warning" : ""}>{f.status}</span>
        </label>
      ))}
    </div>
  )
}

interface SegmentState {
  from: string; to: string; date: string
}

interface Props {
  index: number
  prefix: string          // "oneway-departing" | "return-departing" | "return-returning"
  airports: AirportOption[]
  onRemove?: () => void
  showRemove: boolean
}

export default function FlightSegmentRow({ index, prefix, airports, onRemove, showRemove }: Props) {
  const [seg, setSeg]             = useState<SegmentState>({ from: "", to: "", date: "" })
  const [flights, setFlights]     = useState<FlightResult[]>([])
  const [selected, setSelected]   = useState<number | null>(null)
  const dateRef                   = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!dateRef.current || typeof flatpickr === "undefined") return
    const fp = flatpickr(dateRef.current, {
      enableTime: false, disableMobile: true, dateFormat: "d/m/Y",
      minDate: "today",
      maxDate: new Date(new Date().setMonth(new Date().getMonth() + 3)),
      onChange: (_: unknown, s: string) => setSeg((p) => ({ ...p, date: s })),
    })
    return () => fp.destroy()
  }, [])

  const handleSearch = () => {
    const results = mockSearchFlights(seg.from, seg.to, seg.date)
    setFlights(results)
    setSelected(null)
  }

  return (
    <div className="input-group-dynamic-row-container">
      <div className="input-group">
        <div className="input-group-row">
          <div className="input-section-search">

            {/* From */}
            <div className="input-group">
              <label><span>From</span></label>
              <select
                className="select-2 orign"
                name={`${prefix}-origin-select-${index}`}
                id={`${prefix}-origin-select-${index}`}
                value={seg.from}
                onChange={(e) => setSeg((p) => ({ ...p, from: e.target.value }))}
                suppressHydrationWarning
              >
                <option disabled value="">Select</option>
                <AirportOptions airports={airports} />
              </select>
            </div>

            {/* To */}
            <div className="input-group">
              <label><span>To</span></label>
              <select
                className="select-2 destination"
                name={`${prefix}-destination-select-${index}`}
                id={`${prefix}-destination-select-${index}`}
                value={seg.to}
                onChange={(e) => setSeg((p) => ({ ...p, to: e.target.value }))}
                suppressHydrationWarning
              >
                <option disabled value="">Select</option>
                <AirportOptions airports={airports} />
              </select>
            </div>

            {/* Travel Date — ref แทน class="datepicker-flight-date" */}
            <div className="input-group">
              <label><span>Travel Date</span></label>
              <div>
                <input
                  ref={dateRef}
                  type="text"
                  placeholder="Select Date"
                  id={`${prefix}-picker-${index}`}
                  name={`${prefix}-picker-${index}`}
                  value={seg.date}
                  onChange={(e) => setSeg((p) => ({ ...p, date: e.target.value }))}
                />
              </div>
            </div>

            {/* Search button */}
            <div className="input-group">
              <div className="action">
                <button className="link" type="button" onClick={handleSearch}>
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="24" height="24" rx="4" fill="#F7D002" />
                    <g clipPath="url(#fsr_clip)">
                      <path d="M15.7429 14.3441C16.7112 13.0228 17.1449 11.3846 16.9572 9.75725C16.7695 8.12991 15.9743 6.63344 14.7307 5.56723C13.487 4.50102 11.8866 3.9437 10.2497 4.00678C8.61282 4.06985 7.06008 4.74866 5.90217 5.90741C4.74425 7.06615 4.06655 8.61938 4.00465 10.2563C3.94274 11.8933 4.50121 13.4933 5.56831 14.7361C6.6354 15.979 8.13244 16.7732 9.75992 16.9597C11.3874 17.1462 13.0253 16.7113 14.3459 15.7421H14.3449C14.3749 15.7821 14.4069 15.8201 14.4429 15.8571L18.2929 19.7071C18.4804 19.8947 18.7348 20.0002 19 20.0003C19.2653 20.0004 19.5198 19.8951 19.7074 19.7076C19.895 19.5201 20.0005 19.2657 20.0006 19.0005C20.0007 18.7352 19.8954 18.4807 19.7079 18.2931L15.8579 14.4431C15.8221 14.4069 15.7837 14.3735 15.7429 14.3431V14.3441ZM16.0009 10.5001C16.0009 12.9854 13.9862 15.0001 11.5009 15.0001C9.01557 15.0001 7.0009 12.9854 7.0009 10.5001C7.0009 8.01481 9.01557 6.0001 11.5009 6.0001C13.9862 6.0001 16.0009 8.01481 16.0009 10.5001Z" fill="#545454" />
                    </g>
                    <defs><clipPath id="fsr_clip"><rect width="16" height="16" fill="white" transform="translate(4 4)" /></clipPath></defs>
                  </svg>
                </button>
                {showRemove && (
                  <button className="link" type="button" onClick={onRemove}
                    style={{ color: "red", marginLeft: 8 }}>✕</button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flight results */}
      <div className={`flight-select ${prefix}-${index}`}>
        <FlightResultList flights={flights} selected={selected} onSelect={setSelected} />
      </div>
    </div>
  )
}