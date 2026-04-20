"use client"

import { useEffect } from "react"

declare const bootstrap: any

export default function LanguageModal() {
  // ผูก trigger กับ anchor #language-modal-btn
  useEffect(() => {
    const btn = document.getElementById("language-modal-btn")
    if (!btn) return
    const handler = (e: Event) => {
      e.preventDefault()
      if (typeof bootstrap !== "undefined") {
        new bootstrap.Modal(document.getElementById("languageModal")).show()
      }
    }
    btn.addEventListener("click", handler)
    return () => btn.removeEventListener("click", handler)
  }, [])

  return (
    <div className="modal fade modal-container" id="languageModal"
      tabIndex={-1} aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-body">
            <div className="container">
              <div className="result-detail">
                <p className="title">
                  To avoid being denied boarding, please ensure that the information
                  and the status on the tickets are accurate by following these steps:
                </p>
                <ol>
                  <li>
                    <p>
                      <strong>Click Booking Code</strong> to check the reservation accuracy.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Click Link at the Ticket Number</strong> to check the ticket accuracy.
                    </p>
                  </li>
                </ol>
                <p className="title"><strong>Waitlist Clearance</strong></p>
                <p>
                  Please note that all waitlisted Booking Code will be cancelled automatically
                  at 25 HRS before flight departure due to waitlist clearance policy.
                </p>
                <p>After clearance, rebooking can be done if that flight is still open.</p>
                <p className="title"><strong>No Show Fee</strong></p>
                <p>
                  Passengers holding bookable tickets (R1), who do not wish to travel on the
                  listed flight, must notify the travel change or cancellation at least 3 hours
                  in advance. For Domestic Thailand bookable ticket (R1) which the cancellation
                  is not notified or notified less than 3 hours prior to flight departure,
                  a fine of 20% of the normal full fare is to be charged.
                </p>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <div className="container">
              <div className="button-row justify-content-end">
                <button className="primary button" data-bs-dismiss="modal">Close</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}