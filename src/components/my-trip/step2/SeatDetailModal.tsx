"use client"
// components/my-trip/step2/SeatDetailModal.tsx  — CLIENT component
// Bootstrap modal triggered by .seat-detail-modal anchor inside flight results.
// Injects seat-detail content from the clicked flight row.

import { useEffect } from "react"

declare const bootstrap: any

export default function SeatDetailModal() {
  useEffect(() => {
    // Delegate click on .seat-detail-modal anchors
    function handleClick(e: MouseEvent) {
      const el = (e.target as HTMLElement).closest(".seat-detail-modal")
      if (!el) return
      e.preventDefault()

      // Find nearest .seat-detail sibling
      const resultItem = el.closest(".flight-info-result-item")
      const content    = resultItem?.querySelector(".seat-detail")?.innerHTML ?? ""

      const modalBody = document.querySelector("#seatDetailModal .modal-body")
      if (modalBody) modalBody.innerHTML = content

      if (typeof bootstrap !== "undefined") {
        const modal = new bootstrap.Modal(document.getElementById("seatDetailModal")!)
        modal.show()
      }
    }

    document.addEventListener("click", handleClick)
    return () => document.removeEventListener("click", handleClick)
  }, [])

  return (
    <div className="modal fade modal-container" id="seatDetailModal"
      tabIndex={-1} aria-labelledby="seatDetailModal" aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title" id="seatDetailModal">
              <span>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="32" height="32" rx="6.4" fill="#6F5B90"/>
                  <path d="M22.552 9.59961H9.6C8.72 9.59961 8.008 10.3196 8.008 11.1996V14.3996C8.888 14.3996 9.6 15.1196 9.6 15.9996C9.6 16.8796 8.888 17.5996 8 17.5996V20.7996C8 21.6796 8.72 22.3996 9.6 22.3996H22.4C23.28 22.3996 24 21.6796 24 20.7996V11.1996C24 10.3196 23.352 9.59961 22.552 9.59961ZM20.584 17.0396L13.496 18.9276L12.168 16.6236L12.912 16.4236L13.92 17.2156L15.832 16.7036L13.912 13.3756L15.032 13.0716L18.24 16.0636L20.192 15.5436C20.6 15.4316 21.024 15.6796 21.136 16.0876C21.24 16.4956 21 16.9196 20.584 17.0396Z" fill="white"/>
                </svg>
              </span>
              <span> Explanation </span>
            </h1>
          </div>
          <div className="modal-body"></div>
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