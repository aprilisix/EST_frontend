"use client"

import { useEffect, useState } from "react"

declare const bootstrap: any
declare const toastr:    any

// ─── Ticket/PNR Detail Modal ──────────────────────────────────────────────────
function TicketDetailModal({
  baseUrl,
  perNo,
}: {
  baseUrl: string
  perNo:   string
}) {
  const fetchAndShow = async (ticketNo: string) => {
    // TODO: เมื่อ backend พร้อม uncomment fetch จริง
    // try {
    //   const url = `${baseUrl}?service=ViewTicketDetail&ticket_no=${ticketNo}&perno=${perNo}`
    //   const res  = await fetch(url)
    //   const json = await res.json()
    //   const el   = document.getElementById("container-ticket-number-detail")
    //   if (el) el.innerHTML = json?.html ?? "No data"
    //   if (typeof bootstrap !== "undefined") {
    //     new bootstrap.Modal(document.getElementById("ticket-number-detail")).show()
    //   }
    // } catch {
    //   if (typeof toastr !== "undefined") toastr.error("Cannot load ticket detail")
    // }
    if (typeof toastr !== "undefined") {
      toastr.error("Ticket detail not available — backend pending")
    }
  }

  const fetchPNR = async (retrievePNR: string) => {
    // TODO: เมื่อ backend พร้อม uncomment fetch จริง
    // try {
    //   const res  = await fetch(retrievePNR)
    //   const html = await res.text()
    //   const el   = document.getElementById("container-retrieve-pnr-detail")
    //   if (el) el.innerHTML = html
    //   if (typeof bootstrap !== "undefined") {
    //     new bootstrap.Modal(document.getElementById("retrieve-pnr-detail")).show()
    //   }
    // } catch {
    //   if (typeof toastr !== "undefined") toastr.error("Cannot load PNR detail")
    // }
    if (typeof toastr !== "undefined") {
      toastr.error("PNR detail not available — backend pending")
    }
  }

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".ticket-number-detail-action")
      if (!el) return
      e.preventDefault()
      const ticket  = el.dataset.ticket
      const action  = el.dataset.action  // retrievePNR url
      const bu      = el.dataset.baseurl ?? baseUrl
      const pn      = el.dataset.perno   ?? perNo
      if (ticket && bu && pn) {
        // swap baseUrl จาก data attribute ถ้ามี
        fetchAndShow(ticket)
      } else if (action) {
        fetchPNR(action)
      }
    }
    document.addEventListener("click", handler)
    return () => document.removeEventListener("click", handler)
  }, [baseUrl, perNo])

  return (
    <>
      {/* Ticket No Modal */}
      <div className="modal fade modal-container" id="ticket-number-detail" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-ticket-numbet-detail">
          <div className="modal-content">
            <div className="modal-body">
              <div className="container">
                <div id="container-ticket-number-detail" style={{ overflowX: "auto", whiteSpace: "nowrap" }} />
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

      {/* PNR Modal */}
      <div className="modal fade modal-container" id="retrieve-pnr-detail" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog modal-retrieve-pnr-detail">
          <div className="modal-content">
            <div className="modal-body">
              <div className="container">
                <div id="container-retrieve-pnr-detail" style={{ overflowX: "auto", whiteSpace: "nowrap" }} />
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
    </>
  )
}

// ─── Refund Modal ─────────────────────────────────────────────────────────────
function RefundModal({ system, strNo }: { system: string; strNo: string }) {
  const [open,        setOpen]        = useState(false)
  const [hasChecked,  setHasChecked]  = useState(false)

  // listen checkbox change ด้วย event delegation บน document
  // เพราะ checkbox render อยู่ใน Server Component (CouponTable)
  useEffect(() => {
    const update = () => {
      const anyChecked = Array.from(
        document.querySelectorAll<HTMLInputElement>(".ticket-checkbox:checked")
      ).length > 0
      setHasChecked(anyChecked)
    }
    document.addEventListener("change", update)
    update() // เช็คสถานะตอน mount
    return () => document.removeEventListener("change", update)
  }, [])

  const handleConfirm = async () => {
    const checked   = Array.from(
      document.querySelectorAll<HTMLInputElement>(".ticket-checkbox:checked")
    )
    const ticketNos = checked.map((cb) => cb.value)
    // TODO: call API จริง
    // await fetch(`/api/HREST/${system}/MyTrip/History/refund`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ strNo, ticketNos }),
    // })
    setOpen(false)
    if (typeof toastr !== "undefined") {
      toastr.success(`Refund requested for: ${ticketNos.join(", ")}`)
    }
  }

  return (
    <>
      <button
        type="button"
        id="btn-request-refund"
        className="primary button"
        disabled={!hasChecked}
        onClick={() => setOpen(true)}
      >
        Request Refund
      </button>

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9998 }}
          />
          <div style={{
            position: "fixed", top: "50%", left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: 9999, background: "#fff", borderRadius: 8,
            width: "min(480px, 90vw)", overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          }}>
            <div style={{ background: "#351964", padding: "16px 20px", color: "#fff" }}>
              <strong>Confirmation</strong>
            </div>
            <div style={{ padding: "20px 24px" }}>
              <p>
                Due to the high volume of refunds requested, processing will take
                approximately 30 days. The refund amount will be returned within
                60 days from the refund date.
              </p>
            </div>
            <div style={{ padding: "12px 24px 20px", display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button className="ghost button" onClick={() => setOpen(false)}>Close</button>
              <button className="primary button" onClick={handleConfirm}>Confirm</button>
            </div>
          </div>
        </>
      )}
    </>
  )
}

// ─── Main Client wrapper for STR Detail ──────────────────────────────────────
export default function STRDetailClient({
  system,
  strNo,
  baseUrl,
  perNo,
  retrievePNR,
}: {
  system:      string
  strNo:       string
  baseUrl:     string
  perNo:       string
  retrievePNR: string
}) {
  return (
    <>
      {/* Button row */}
      <div className="button-row-group" style={{ marginTop: 16 }}>
        <div />
        <div>
          <div className="button-row">
            <button
              type="button"
              className="ghost button"
              onClick={() => window.location.href = `/HREST/${system}/MyTrip/History`}
            >
              Close
            </button>
            <RefundModal system={system} strNo={strNo} />
          </div>
        </div>
      </div>

      {/* Modals */}
      <TicketDetailModal baseUrl={baseUrl} perNo={perNo} />
    </>
  )
}