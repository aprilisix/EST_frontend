"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import type { StrHistorySegmentModel } from "@/data/mockFlightCancelChange"
import { isFlightPast } from "@/data/mockFlightCancelChange"

declare const toastr: any
declare const bootstrap: any

export default function CancelFlightFormClient({
  system,
  pnr,
  txid,
  perNo,
  segments,
  formAction,
}: {
  system: string
  pnr: string
  txid: string
  perNo: string
  segments: StrHistorySegmentModel[]
  formAction: string
}) {
  const router = useRouter()
  const [hasChecked, setHasChecked] = useState(false)
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  // enable Submit button เมื่อมี checkbox checked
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

  const handleSubmit = async () => {
    const checked = Array.from(
      document.querySelectorAll<HTMLInputElement>('input[id^="action-checkbox-"]:checked')
    )
    const indices = checked.map((cb) => cb.id.replace("action-checkbox-", ""))

    setLoading(true)
    try {
      // TODO: call API จริง
      // const res = await fetch(formAction, { method: "POST", ... })
      // const json = await res.json()
      // if (json.status === false) { toastr.error(json.message); return }
      // router.push(json.redirect)

      // mock success
      router.push(`/HREST/${system}/Flight/Cancel/success?pnr=${pnr}`)
    } catch {
      if (typeof toastr !== "undefined") toastr.error("Submit failed")
    } finally {
      setLoading(false)
      setOpen(false)
    }
  }

  return (
    <>
      {/* Segment table */}
      <div className="card-with-header-container change-flight-container">
        <div className="header">
          <span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18.5002 4.11031L13.5102 2.24031C12.6802 1.93031 11.3202 1.93031 10.4902 2.24031L5.50016 4.11031C4.35016 4.54031 3.41016 5.90031 3.41016 7.12031V14.5503C3.41016 15.7303 4.19016 17.2803 5.14016 17.9903L9.44016 21.2003C10.8502 22.2603 13.1702 22.2603 14.5802 21.2003L18.8802 17.9903C19.8302 17.2803 20.6102 15.7303 20.6102 14.5503V7.12031C20.5902 5.90031 19.6502 4.54031 18.5002 4.11031ZM11.9302 7.03031C13.1102 7.03031 14.0702 7.99031 14.0702 9.17031C14.0702 10.3303 13.1602 11.2603 12.0102 11.3003H11.9102C10.7102 11.2603 9.81016 10.3303 9.81016 9.17031C9.80016 7.99031 10.7602 7.03031 11.9302 7.03031ZM14.1902 16.3603C13.5802 16.7603 12.7902 16.9703 12.0002 16.9703C11.2102 16.9703 10.4102 16.7703 9.81016 16.3603C9.24016 15.9803 8.93016 15.4603 8.92016 14.8903C8.92016 14.3303 9.24016 13.7903 9.81016 13.4103C11.0202 12.6103 12.9902 12.6103 14.2002 13.4103C14.7702 13.7903 15.0902 14.3103 15.0902 14.8803C15.0802 15.4403 14.7602 15.9803 14.1902 16.3603Z" fill="white" />
            </svg>
          </span>
          <span>Cancel Flight</span>
        </div>
        <div className="body">
          <div className="light-table-container container">
            <div className="light-table">
              <div className="thead">
                <div className="row">
                  <div className="text-center">Select</div>
                  <div className="text-center">Current Flight</div>
                  <div className="text-center">Sector</div>
                </div>
              </div>
              <div className="tbody">
                {segments.map((seg, index) => {
                  const past = isFlightPast(seg.flightDate)
                  const hasSegNum = seg.segmentNum && seg.segmentNum !== "null"
                  return (
                    <div key={index} className="row-group">
                      <div className="row">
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
                        <div className="text-center">{seg.flightNo}&nbsp;{seg.flightDate}</div>
                        <div className="text-center">{seg.boardPoint}-{seg.offPoint}</div>

                        {/* hidden fields */}
                        <input type="hidden" name={`action-boradpoint-${index}`} value={seg.boardPoint} />
                        <input type="hidden" name={`action-offpoint-${index}`} value={seg.offPoint} />
                        <input type="hidden" name={`action-txid-${index}`} value={seg.txId} />
                        <input type="hidden" name={`action-segNum-${index}`} value={seg.segmentNum} />
                      </div>
                      <div className={`action-flight-${index} action-flight`} />
                    </div>
                  )
                })}
                <input type="hidden" name="action-count-index" value={segments.length} />
                <input type="hidden" name="action" value="SAVE_CANCEL_FLIGHT" />
                <input type="hidden" name="txid" value={txid} />
                <input type="hidden" name="pnr" value={pnr} />
                <input type="hidden" name="perno" value={perNo} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Back + Submit */}
      <div className="container">
        <div className="button-row justify-content-end">
          <a href={`/HREST/${system}/Flight/Cancel?perNo=${perNo}`} className="ghost button">Back</a>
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
      </div>

      {/* Confirm dialog — React state (ไม่ใช้ Bootstrap backdrop) */}

      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9998 }}
          />
          <div style={{
            position: "fixed", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            zIndex: 9999, background: "#fff", borderRadius: 8,
            width: "min(480px,90vw)", overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          }}>
            <div style={{ background: "#351964", padding: "16px 20px", color: "#fff" }}>
              <strong>Confirm Cancel Flight</strong>
            </div>
            <div style={{ padding: "20px 24px" }}>
              <p>Are you sure you want to cancel the selected flight(s)?</p>
              <p style={{ marginTop: 8 }}><strong>Booking Code: {pnr}</strong></p>
              <p style={{ color: "#bc0909", fontSize: 13, marginTop: 8 }}>
                ⚠️ This action cannot be undone.
              </p>
            </div>
            <div style={{ padding: "12px 24px 20px", display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button className="ghost button" onClick={() => setOpen(false)} disabled={loading}>Close</button>
              <button
                className="primary button"
                style={{ background: "#bc0909", borderColor: "#bc0909" }}
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </>
      )}
    </>
  )
}