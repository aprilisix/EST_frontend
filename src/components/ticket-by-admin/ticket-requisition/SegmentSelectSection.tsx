"use client"
import { useState,useRef } from "react"
import FlightSegmentRow from "./FlightSegmentRow"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import type { AirportOption } from "@/data/mockTicketRequisition"

type TripType = "one-way" | "round-trip"
type RouteType = "D" | "I" | ""

interface Props {
  airports: AirportOption[]
  rightsOfYears: string[]
  ticketType: string
  onTripTypeChange: (t: TripType) => void
}

export default function SegmentSelectSection({ airports, rightsOfYears, ticketType, onTripTypeChange }: Props) {
  const [tripType, setTripType]          = useState<TripType>("one-way")
  const [onewayRoute, setOnewayRoute]    = useState<RouteType>("")
  const [onewayYear, setOnewayYear]      = useState(rightsOfYears[0] ?? "")
  const [departRoute, setDepartRoute]    = useState<RouteType>("")
  const [returnRoute, setReturnRoute]    = useState<RouteType>("")
  const [departYear, setDepartYear]      = useState(rightsOfYears[0] ?? "")
  const [returnYear, setReturnYear]      = useState(rightsOfYears[0] ?? "")
  const [onewayRows, setOnewayRows]      = useState([0])
  const [departRows, setDepartRows]      = useState([0])
  const [returnRows, setReturnRows]      = useState([0])

  const showYear = ticketType.startsWith("Z") || ticketType === "R2100"

  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  const handleTripType = (t: TripType) => { setTripType(t); onTripTypeChange(t) }

  return (
    <div ref={modalRef} className="card-with-header-container my-trip-select-segment">
      <div className="header">
        <span>🎫</span>
        <span>Select Segments</span>
      </div>
      <div className="body">
        <div className="type-select-container">
          {/* One-way / Return tab selector */}
          <div className="type-select-row nav" role="tablist">
            <label>
              <input type="radio" name="trip-type" className="trip-type" value="one-way"
                checked={tripType === "one-way"} hidden
                onChange={() => handleTripType("one-way")} />
              <div className="button" onClick={() => handleTripType("one-way")}
                style={{ cursor: "pointer", fontWeight: tripType === "one-way" ? "bold" : undefined }}>
                One-way
              </div>
            </label>
            <label>
              <input type="radio" name="trip-type" className="trip-type" value="round-trip"
                checked={tripType === "round-trip"} hidden
                onChange={() => handleTripType("round-trip")} />
              <div className="button" onClick={() => handleTripType("round-trip")}
                style={{ cursor: "pointer", fontWeight: tripType === "round-trip" ? "bold" : undefined }}>
                Return
              </div>
            </label>
          </div>

          <div className="tab-content">
            {/* ── ONE-WAY TAB ──────────────────────────────────────────── */}
            <div className="tab-pane fade show active" id="tab-one-way" role="tabpanel"
              style={{ display: tripType === "one-way" ? "block" : "none" }}>
              <div className="return-departing-dynamic">
                <div className="location-select">
                  <div className="type-name">Departing</div>
                  <div className="select-route">
                    <div className="ticket-right-select">
                      {/* Entitled Route */}
                      <div className="input-group">
                        <label><span>Entitled Ticket of</span></label>
                        <div>
                          <select className="select-2 destination" name="routeDeparting"
                            id="oneway-entitled-route" value={onewayRoute}
                            onChange={(e) => setOnewayRoute(e.target.value as RouteType)}
                            suppressHydrationWarning>
                            <option disabled value="">Please Select</option>
                            <option value="D">DOM</option>
                            <option value="I">INTER</option>
                          </select>
                        </div>
                      </div>
                      {/* Year selector — show only for ZED/R2100 */}
                      <div className="input-group entitled-ticket-year"
                        style={{ display: showYear ? "grid" : "none" }}>
                        <label><span>Entitled Ticket Year</span></label>
                        <div>
                          <select className="select-2 destination" name="onewaydepartingYear"
                            id="oneway-entitled-ticket-year" value={onewayYear}
                            onChange={(e) => setOnewayYear(e.target.value)}
                            suppressHydrationWarning>
                            <option disabled value="">Please Select</option>
                            {rightsOfYears.map((y) => <option key={y} value={y}>{y}</option>)}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Segment rows */}
                  <div className="oneway-departing-select">
                    {onewayRows.map((idx) => (
                      <FlightSegmentRow key={idx} index={idx} prefix="oneway-departing"
                        airports={airports}
                        showRemove={onewayRows.length > 1}
                        onRemove={() => setOnewayRows((prev) => prev.filter((i) => i !== idx))}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="add-button-non-action">
                <button type="button" className="button" id="addNewRowOneWay"
                  onClick={() => setOnewayRows((prev) => [...prev, Math.max(...prev) + 1])}>
                  + Add Segment
                </button>
              </div>
            </div>

            {/* ── RETURN TAB ───────────────────────────────────────────── */}
            <div className="tab-pane fade" id="tab-return" role="tabpanel"
              style={{ display: tripType === "round-trip" ? "block" : "none" }}>

              {/* Departing section */}
              <div className="location-select">
                <div className="type-name">Departing</div>
                <div className="select-route">
                  <div className="ticket-right-select">
                    <div className="input-group">
                      <label><span>Entitled Ticket of</span></label>
                      <div>
                        <select className="select-2 destination" name="routeDeparting"
                          id="departing-entitled-route" value={departRoute}
                          onChange={(e) => setDepartRoute(e.target.value as RouteType)}
                          suppressHydrationWarning>
                          <option disabled value="">Please Select</option>
                          <option value="D">DOM</option>
                          <option value="I">INTER</option>
                        </select>
                      </div>
                    </div>
                    <div className="input-group entitled-ticket-year-return-departing"
                      style={{ display: showYear ? "grid" : "none" }}>
                      <label><span>Entitled Ticket Year</span></label>
                      <div>
                        <select className="select-2 destination" name="departingYear"
                          id="departing-entitled-ticket-year" value={departYear}
                          onChange={(e) => setDepartYear(e.target.value)}
                          suppressHydrationWarning>
                          <option disabled value="">Please Select</option>
                          {rightsOfYears.map((y) => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="return-departing-select">
                  {departRows.map((idx) => (
                    <FlightSegmentRow key={idx} index={idx} prefix="return-departing"
                      airports={airports}
                      showRemove={departRows.length > 1}
                      onRemove={() => setDepartRows((prev) => prev.filter((i) => i !== idx))}
                    />
                  ))}
                </div>
              </div>
              <div className="add-button-non-action">
                <button type="button" className="button" id="addNewRowR"
                  onClick={() => setDepartRows((prev) => [...prev, Math.max(...prev) + 1])}>
                  + Add Segment
                </button>
              </div>

              {/* Returning section */}
              <div className="location-select" style={{ marginTop: 16 }}>
                <div className="type-name">Returning</div>
                <div className="select-route">
                  <div className="ticket-right-select">
                    <div className="input-group">
                      <label><span>Entitled Ticket of</span></label>
                      <div>
                        <select className="select-2 destination" name="routeReturning"
                          id="returning-entitled-route" value={returnRoute}
                          onChange={(e) => setReturnRoute(e.target.value as RouteType)}
                          suppressHydrationWarning>
                          <option disabled value="">Please Select</option>
                          <option value="D">DOM</option>
                          <option value="I">INTER</option>
                        </select>
                      </div>
                    </div>
                    <div className="input-group entitled-ticket-year-return-returning"
                      style={{ display: showYear ? "grid" : "none" }}>
                      <label><span>Entitled Ticket Year</span></label>
                      <div>
                        <select className="select-2 destination" name="returningYear"
                          id="returning-entitled-ticket-year" value={returnYear}
                          onChange={(e) => setReturnYear(e.target.value)}
                          suppressHydrationWarning>
                          <option disabled value="">Please Select</option>
                          {rightsOfYears.map((y) => <option key={y} value={y}>{y}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="return-returning-select">
                  {returnRows.map((idx) => (
                    <FlightSegmentRow key={idx} index={idx} prefix="return-returning"
                      airports={airports}
                      showRemove={returnRows.length > 1}
                      onRemove={() => setReturnRows((prev) => prev.filter((i) => i !== idx))}
                    />
                  ))}
                  {/* Returning dynamic placeholder */}
                  <div className="return-returning-0" id="return-returning-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}