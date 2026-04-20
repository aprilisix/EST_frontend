"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import type { StrHistoryListModel } from "@/data/mockFlightCancelChange"
import { mergeFlightSegments, getStrStatusLabel } from "@/data/mockFlightCancelChange"

declare const toastr: any

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect width="24" height="24" rx="4" fill="#F7D002" />
      <g clipPath="url(#search-clip)">
        <path d="M15.7429 14.3441C16.7112 13.0228 17.1449 11.3846 16.9572 9.75725C16.7695 8.12991 15.9743 6.63344 14.7307 5.56723C13.487 4.50102 11.8866 3.9437 10.2497 4.00678C8.61282 4.06985 7.06008 4.74866 5.90217 5.90741C4.74425 7.06615 4.06655 8.61938 4.00465 10.2563C3.94274 11.8933 4.50121 13.4933 5.56831 14.7361C6.6354 15.979 8.13244 16.7732 9.75992 16.9597C11.3874 17.1462 13.0253 16.7113 14.3459 15.7421H14.3449C14.3749 15.7821 14.4069 15.8201 14.4429 15.8571L18.2929 19.7071C18.4804 19.8947 18.7348 20.0002 19 20.0003C19.2653 20.0004 19.5198 19.8951 19.7074 19.7076C19.895 19.5201 20.0005 19.2657 20.0006 19.0005C20.0007 18.7352 19.8954 18.4807 19.7079 18.2931L15.8579 14.4431C15.8221 14.4069 15.7837 14.3735 15.7429 14.3431V14.3441ZM16.0009 10.5001C16.0009 12.9854 13.9862 15.0001 11.5009 15.0001C9.01557 15.0001 7.0009 12.9854 7.0009 10.5001C7.0009 8.01481 9.01557 6.0001 11.5009 6.0001C13.9862 6.0001 16.0009 8.01481 16.0009 10.5001Z" fill="#545454" />
      </g>
      <defs><clipPath id="search-clip"><rect width="16" height="16" fill="white" transform="translate(4 4)" /></clipPath></defs>
    </svg>
  )
}

export default function FlightDetailModalButton({
  result,
  system,
  mode,
}: {
  result: StrHistoryListModel
  system: string
  mode: "cancel" | "change"
}) {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const handlePNRClick = (e: React.MouseEvent) => {
    e.preventDefault()
    // TODO: fetch PNR detail จาก backend
    if (typeof toastr !== "undefined") toastr.info(`PNR: ${result.pnr} — backend pending`)
  }

  const handleTicketClick = (e: React.MouseEvent, ticketNumber: string) => {
    e.preventDefault()
    // TODO: fetch ticket detail จาก backend
    if (typeof toastr !== "undefined") toastr.info(`Ticket: ${ticketNumber} — backend pending`)
  }

  const rightOfYear = result.strHistorySegmentModels[0]?.rightOfYear ?? ""

  const modal = (
    <>
      {/* backdrop */}
      <div
        onClick={() => setOpen(false)}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9998 }}
      />

      <div
        id="flightChangeModal"
        className="modal fade show modal-container"
        style={{ display: "block", zIndex: 9999, pointerEvents: "none" }}
        tabIndex={-1}
      >
        <div className="modal-dialog" style={{ pointerEvents: "all" }} onClick={(e) => e.stopPropagation()}>
          <div className="modal-content">

            {/* header */}
            <div className="modal-header">
              <h1 className="modal-title">
                <span>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect width="32" height="32" rx="6.4" fill="#6F5B90" />
                    <path d="M22.552 9.59961H9.6C8.72 9.59961 8.008 10.3196 8.008 11.1996V14.3996C8.888 14.3996 9.6 15.1196 9.6 15.9996C9.6 16.8796 8.888 17.5996 8 17.5996V20.7996C8 21.6796 8.72 22.3996 9.6 22.3996H22.4C23.28 22.3996 24 21.6796 24 20.7996V11.1996C24 10.3196 23.352 9.59961 22.552 9.59961ZM20.584 17.0396L13.496 18.9276L12.168 16.6236L12.912 16.4236L13.92 17.2156L15.832 16.7036L13.912 13.3756L15.032 13.0716L18.24 16.0636L20.192 15.5436C20.6 15.4316 21.024 15.6796 21.136 16.0876C21.24 16.4956 21 16.9196 20.584 17.0396Z" fill="white" />
                  </svg>
                </span>
                <span>Detail</span>
              </h1>
            </div>

            <div className="modal-body">
              <div className="container">

                <div className="row">
                  <div className="col-4 col-sm-3">Booking Code</div>
                  <div className="col-8 col-sm-9">
                    <div
                      className="ticket-number-detail-action"
                      style={{ textDecoration: "underline", cursor: "pointer" }}
                      onClick={handlePNRClick}
                    >
                      {result.pnr}
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-4 col-sm-3">Ticket No. / Passenger</div>
                  <div className="col-8 col-sm-9">
                    <div>
                      {result.strHistoryTravellerModels.map((tr, i) => (
                        <div key={i} style={{ display: "flex", gap: 10, width: "100%" }}>
                          <div
                            className="ticket-number-detail-action"
                            style={{ textDecoration: "underline", cursor: "pointer" }}
                            onClick={(e) => handleTicketClick(e, tr.ticketNumber)}
                          >
                            {tr.ticketNumber || ""}
                          </div>
                          / <strong>
                            {tr.firstname} {tr.middlename ? ` ${tr.middlename}` : ""} {tr.lastname}
                          </strong>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-4 col-sm-3">Flight No.</div>
                  <div className="col-8 col-sm-9">
                    <table style={{ borderCollapse: "collapse" }}>
                      <tbody>
                        {result.strHistorySegmentModels.map((seg, i) => (
                          <tr key={i}>
                            <td style={{ padding: 2 }}>{seg.flightNo || "-"}</td>
                            <td style={{ padding: 2 }}>{seg.flightDate || "-"}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="row">
                  <div className="col-4 col-sm-3">From/To</div>
                  <div className="col-8 col-sm-9">
                    <span>{mergeFlightSegments(result.strHistorySegmentModels)}</span>
                  </div>
                </div>

                <div className="row">
                  <div className="col-4 col-sm-3">Issue Date</div>
                  <div className="col-8 col-sm-9">
                    <strong>{result.requestedDate}</strong>
                  </div>
                </div>

                <div className="row">
                  <div className="col-4 col-sm-3">STR Number</div>
                  <div className="col-8 col-sm-9">
                    <strong>{result.strNo}</strong>
                  </div>
                </div>

                <div className="row">
                  <div className="col-4 col-sm-3">STR Status</div>
                  <div className="col-8 col-sm-9">
                    <strong>{getStrStatusLabel(result.strStatus ?? "-")}</strong>
                  </div>
                </div>

                <div className="row">
                  <div className="col-4 col-sm-3">Ticket Type</div>
                  <div className="col-8 col-sm-9">
                    <strong>{result.ticketType}</strong>
                  </div>
                </div>

                <div className="row">
                  <div className="col-4 col-sm-3">Right of Year</div>
                  <div className="col-8 col-sm-9">
                    <strong>
                      {rightOfYear
                        ? `${rightOfYear} (${result.ticketType.trim()})`
                        : "-"}
                    </strong>
                  </div>
                </div>

              </div>
            </div>

            {/* footer */}
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="primary button" onClick={() => setOpen(false)}>Close</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  )

  return (
    <>
      <a href="#" onClick={(e) => { e.preventDefault(); setOpen(true) }}>
        <SearchIcon />
      </a>
      {mounted && open && createPortal(modal, document.body)}
    </>
  )
}