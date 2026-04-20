"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import type { StrHistorySegmentModel, TicketByAdminEmployee } from "@/data/mockTicketByAdminFlight"
import { isFlightPast, getTicketByAdminTabs } from "@/data/mockTicketByAdminFlight"
import PersonnelSearchForm from "../shared/PersonnelSearchForm"
import TabList             from "../shared/TabList"

interface Props {
  system:     string
  pnr:        string
  txid:       string
  perNo:      string
  employee:   TicketByAdminEmployee
  segments:   StrHistorySegmentModel[]
  html:       string
  formAction: string
}

export default function CancelFlightFormClient({
  system, pnr, txid, perNo, employee, segments, html, formAction,
}: Props) {
  const router = useRouter()
  const [hasChecked, setHasChecked] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [loading,     setLoading]     = useState(false)

  const tabs = getTicketByAdminTabs(system, "Cancel Flight")

  useEffect(() => {
    const update = () => {
      const any = Array.from(
        document.querySelectorAll<HTMLInputElement>('input[id^="action-checkbox-"]:checked')
      ).length > 0
      setHasChecked(any)
    }
    document.addEventListener("change", update)
    update()
    return () => document.removeEventListener("change", update)
  }, [])

  const handleSubmit = async () => {
    setLoading(true)
    try {
      // TODO: POST to formAction with form data
      router.push(
        `/HREST/${system}/Settings/Master/TicketByAdmin/CancelFlight/Success?pnr=${pnr}`
      )
    } catch {
      console.error("Submit failed")
    } finally {
      setLoading(false)
      setConfirmOpen(false)
    }
  }

  return (
    <main className="master-data-container ticket cancel-flight">
      <div id="loading-container" />

      {/* Page title */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Settings</span><span> › </span>
              <span>Master Data</span><span> › </span>
              <span>Ticket</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        {/* Personnel search + employee info */}
        <PersonnelSearchForm system={system} employee={employee} defaultPerno={employee.perno} />

        {/* Tab list */}
        <TabList tabs={tabs} isClose={employee.isClose} isSuper={true} />

        {/* PNR detail card */}
        <div className="card-container">
          <div className="flight-detail-raw">
            <div className="title">
              <span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21.009 3.2002H3.2C1.99 3.2002 1.011 4.1902 1.011 5.4002V9.80019C2.221 9.80019 3.2 10.7902 3.2 12.0002C3.2 13.2102 2.221 14.2002 1 14.2002V18.6002C1 19.8102 1.99 20.8002 3.2 20.8002H20.8C22.01 20.8002 23 19.8102 23 18.6002V5.4002C23 4.1902 22.109 3.2002 21.009 3.2002ZM18.303 13.4302L8.557 16.0262L6.731 12.8582L7.754 12.5832L9.14 13.6722L11.769 12.9682L9.129 8.3922L10.669 7.9742L15.08 12.0882L17.764 11.3732C18.325 11.2192 18.908 11.5602 19.062 12.1212C19.205 12.6822 18.875 13.2652 18.303 13.4302Z" fill="#6F5B90" />
                </svg>
              </span>
              <span>{pnr}</span>
            </div>
            <div className="detail" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        </div>

        {/* Segment form */}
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
                    const past      = isFlightPast(seg.flightDate)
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

                          <input type="hidden" name={`action-boradpoint-${index}`} value={seg.boardPoint} />
                          <input type="hidden" name={`action-offpoint-${index}`}   value={seg.offPoint} />
                          <input type="hidden" name={`action-txid-${index}`}       value={seg.txId} />
                          <input type="hidden" name={`action-segNum-${index}`}     value={seg.segmentNum ?? ""} />
                        </div>
                        <div className={`action-flight-${index} action-flight`} />
                      </div>
                    )
                  })}
                  <input type="hidden" name="action-count-index" value={segments.length} />
                  <input type="hidden" name="action"   value="SAVE_CANCEL_FLIGHT" />
                  <input type="hidden" name="isAdmin"  value="true" />
                  <input type="hidden" name="txid"     value={txid} />
                  <input type="hidden" name="pnr"      value={pnr} />
                  <input type="hidden" name="perno"    value={perNo} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back + Submit */}
        <div className="button-row justify-content-end">
          <a
            href={`/HREST/${system}/Settings/Master/TicketByAdmin/CancelFlight?perNo=${perNo}`}
            className="ghost button"
          >
            Back
          </a>
          <button
            type="button"
            className="primary button"
            id="submit-button"
            disabled={!hasChecked}
            onClick={() => setConfirmOpen(true)}
          >
            Submit
          </button>
        </div>
      </div>

      {/* Confirm Modal */}
      {confirmOpen && (
        <>
          <div onClick={() => setConfirmOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9998 }} />
          <div style={{
            position: "fixed", top: "50%", left: "50%",
            transform: "translate(-50%,-50%)",
            zIndex: 9999, background: "#fff", borderRadius: 8,
            width: "min(480px,90vw)", overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
          }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #eee" }}>
              <strong>Confirmation</strong>
            </div>
            <div style={{ padding: "20px 24px" }}>
              <p>Your selected flight will be cancel after click Confirm.</p>
            </div>
            <div style={{ padding: "12px 24px 20px", display: "flex", gap: 8, justifyContent: "flex-end" }}>
              <button className="ghost button" onClick={() => setConfirmOpen(false)} disabled={loading}>Close</button>
              <button className="primary button" onClick={handleSubmit} disabled={loading}>
                {loading ? "Processing..." : "Confirm"}
              </button>
            </div>
          </div>
        </>
      )}
    </main>
  )
}