"use client"

import { useEffect } from "react"

declare const bootstrap: any

export default function TicketDetailModal({
  baseUrl,
  perNo,
}: {
  baseUrl: string
  perNo:   string
}) {
  const fetchAndShow = async (ticketNo: string) => {
    try {
      const url = `${baseUrl}?service=ViewTicketDetail&ticket_no=${ticketNo}&perno=${perNo}`
      const res  = await fetch(url)
      const json = await res.json()
      const container = document.getElementById("container-ticket-number-detail")
      if (container) container.innerHTML = json?.html ?? "No data"
      if (typeof bootstrap !== "undefined") {
        new bootstrap.Modal(document.getElementById("ticket-number-detail")).show()
      }
    } catch {
      alert("Cannot load ticket detail")
    }
  }

  const fetchPNRAndShow = async (pnr: string) => {
    try {
      const url = `${baseUrl}?action=retrievepnr&pnr=${pnr}&perno=${perNo}`
      const res  = await fetch(url)
      const html = await res.text()
      const container = document.getElementById("container-ticket-number-detail")
      if (container) container.innerHTML = html
      if (typeof bootstrap !== "undefined") {
        new bootstrap.Modal(document.getElementById("ticket-number-detail")).show()
      }
    } catch {
      alert("Cannot load PNR detail")
    }
  }

  // delegate click ทุก .ticket-number-detail-action
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".ticket-number-detail-action")
      if (!el) return
      e.preventDefault()
      const ticket = el.dataset.ticket
      const pnr    = el.dataset.pnr
      if (ticket) fetchAndShow(ticket)
      else if (pnr) fetchPNRAndShow(pnr)
    }
    document.addEventListener("click", handler)
    return () => document.removeEventListener("click", handler)
  }, [baseUrl, perNo])

  return (
    <div className="modal fade modal-container" id="ticket-number-detail"
      tabIndex={-1} aria-hidden="true">
      <div className="modal-dialog modal-ticket-numbet-detail">
        <div className="modal-content">
          <div className="modal-body">
            <div className="container">
              <div id="container-ticket-number-detail"
                style={{ overflowX: "auto", whiteSpace: "nowrap" }}></div>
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