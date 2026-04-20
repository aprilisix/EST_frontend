"use client"

import { useState } from "react"

// TODO: เมื่อ backend พร้อม — เปลี่ยน cancelTicket ให้ call API จริง
// endpoint คาดว่าเป็น POST /api/HREST/[system]/MyTrip/TicketOnHand/cancel
// body: { ticketNo: string }
async function cancelTicket(ticketNo: string, system: string): Promise<{ success: boolean; message: string }> {
  // TODO: uncomment เมื่อ backend พร้อม
  // const res = await fetch(`/api/HREST/${system}/MyTrip/TicketOnHand/cancel`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({ ticketNo }),
  // })
  // return res.json()

  // mock response ชั่วคราว
  await new Promise((r) => setTimeout(r, 800))
  return { success: true, message: `Ticket ${ticketNo} cancelled successfully` }
}

// ─── Overlay Dialog (ไม่ใช้ Bootstrap modal เพื่อหลีกเลี่ยงปัญหา backdrop) ────
function Dialog({
  children,
  onClose,
}: {
  children: React.ReactNode
  onClose?: () => void
}) {
  return (
    <>
      {/* backdrop */}
      <div
        onClick={onClose}
        style={{
          position:        "fixed",
          inset:           0,
          background:      "rgba(0,0,0,0.5)",
          zIndex:          9998,
        }}
      />
      {/* dialog box */}
      <div
        style={{
          position:        "fixed",
          top:             "50%",
          left:            "50%",
          transform:       "translate(-50%, -50%)",
          zIndex:          9999,
          background:      "#fff",
          borderRadius:    8,
          width:           "min(480px, 90vw)",
          boxShadow:       "0 8px 32px rgba(0,0,0,0.18)",
          overflow:        "hidden",
        }}
      >
        {children}
      </div>
    </>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function CancelButton({
  ticketNo,
  passengerName,
  system,
}: {
  ticketNo:      string
  passengerName: string
  system:        string
}) {
  const [step,    setStep]    = useState<"idle" | "confirm" | "loading" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  const handleCancel = async () => {
    setStep("loading")
    try {
      const res = await cancelTicket(ticketNo, system)
      setMessage(res.message)
      setStep(res.success ? "success" : "error")
    } catch {
      setMessage("An error occurred. Please try again.")
      setStep("error")
    }
  }

  const handleClose = () => {
    if (step === "success") window.location.reload()
    setStep("idle")
    setMessage("")
  }

  return (
    <>
      {/* ── ปุ่ม Cancel ── */}
      <button
        className="button secondary"
        onClick={() => setStep("confirm")}
      >
        Cancel
      </button>

      {/* ── Confirm Dialog ── */}
      {step === "confirm" && (
        <Dialog onClose={() => setStep("idle")}>
          <div style={{ background: "#351964", padding: "16px 20px", color: "#fff" }}>
            <strong>⚠️ Confirm Cancellation</strong>
          </div>
          <div style={{ padding: "20px 24px" }}>
            <p>Are you sure you want to cancel this ticket?</p>
            <div style={{ marginTop: 12, lineHeight: 1.8 }}>
              <div><strong>Ticket No:</strong> {ticketNo}</div>
              <div><strong>Passenger:</strong> {passengerName}</div>
            </div>
            <p style={{ marginTop: 12, color: "#bc0909", fontSize: 13 }}>
              ⚠️ This action cannot be undone.
            </p>
          </div>
          <div style={{ padding: "12px 24px 20px", display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button className="ghost button" onClick={() => setStep("idle")}>Back</button>
            <button
              className="primary button"
              style={{ background: "#bc0909", borderColor: "#bc0909" }}
              onClick={handleCancel}
            >
              Confirm Cancel
            </button>
          </div>
        </Dialog>
      )}

      {/* ── Loading Dialog ── */}
      {step === "loading" && (
        <Dialog>
          <div style={{ padding: 32, textAlign: "center" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>⏳</div>
            <p>Cancelling ticket...</p>
          </div>
        </Dialog>
      )}

      {/* ── Result Dialog ── */}
      {(step === "success" || step === "error") && (
        <Dialog onClose={handleClose}>
          <div style={{ padding: 32, textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>
              {step === "success" ? "✅" : "❌"}
            </div>
            <p style={{ fontWeight: "bold", fontSize: 16 }}>
              {step === "success" ? "Cancelled Successfully" : "Cancellation Failed"}
            </p>
            <p style={{ color: "#555", marginTop: 8 }}>{message}</p>
          </div>
          <div style={{ padding: "12px 24px 20px", display: "flex", justifyContent: "flex-end" }}>
            <button className="primary button" onClick={handleClose}>Close</button>
          </div>
        </Dialog>
      )}
    </>
  )
}