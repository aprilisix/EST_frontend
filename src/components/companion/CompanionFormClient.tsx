"use client"
// D:\EST_FE\eticket-frontend\src\components\companion\CompanionFormClient.tsx

import { useState, useRef, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import CompanionLogTable from "@/components/companion/CompanionLogTable"
import { RejectModal } from "@/components/companion/CompanionModals"
import type { RegisterCompanionItem, RegisterCompanionLogItem, TitleOption } from "@/data/companionData"

declare const flatpickr: (el: HTMLElement, options: Record<string, unknown>) => { destroy: () => void }

function DateTimeInput({ id, name, value, disabled, onChange }: {
  id: string; name: string; value: string; disabled: boolean; onChange: (v: string) => void
}) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!ref.current || typeof flatpickr === "undefined" || disabled) return
    const fp = flatpickr(ref.current, {
      enableTime: false, dateFormat: "d/m/Y",
      onChange: (_: unknown, dateStr: string) => onChange(dateStr),
    })
    return () => fp.destroy()
  }, [disabled])
  return (
    <input
      ref={ref}
      type="text"
      id={id}
      name={name}
      className="date-time-picker-2"
      required
      placeholder="Select Approve Date"
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}

const BREADCRUMB_SVG = (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd"
      d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z"
      fill="#212529" />
  </svg>
)

interface Props {
  obj: RegisterCompanionItem
  logs: RegisterCompanionLogItem[]
  titles: TitleOption[]
}

export default function CompanionFormClient({ obj, logs, titles }: Props) {
  const router = useRouter()
  const params = useParams()
  const system = (params?.system as string) ?? ""
  const [approveDate, setApproveDate] = useState(obj.approvedTimestamp || "")
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const isApproved = obj.status === "Y"
  const isRejected = obj.status === "R"
  const approveDateDisabled = !!obj.approvedTimestamp

  const code = obj.citizenId || obj.passportNo || ""

  const handleApprove = () => {
    if (!approveDate) {
      alert("Please enter Approve Date")
      return
    }
    setIsLoading(true)
    // Mock: in production submit to API
    console.log("Approve companion", { txId: obj.txId, approveDate })
    setTimeout(() => setIsLoading(false), 1000)
  }

  const handleReject = (txId: string, reason: string, remark: string) => {
    console.log("Reject companion", { txId, reason, remark })
    setShowRejectModal(false)
  }

  return (
    <>
      <form id="approve_form">
        <main className="setting-companion-form">
          <div id="loading-container">{isLoading && <span>Loading...</span>}</div>

          {/* Breadcrumb */}
          <div className="page-title">
            <div className="container">
              <div>
                <h5>
                  <span>Settings</span> <span>{BREADCRUMB_SVG}</span>{" "}
                  <span>Companion</span>
                </h5>
              </div>
            </div>
          </div>

          <div className="container">
            {/* Document viewer
                - Production: เปลี่ยน src กลับเป็น `/servlet/Document?path=Companion&filename=${obj.file1}`
                - Mock: แสดง placeholder เพราะยังไม่มี backend */}
            <div className="card-container" style={{ height: "500px" }}>
              {obj.file1 ? (
                <div style={{
                  width: "100%", height: "100%", display: "flex",
                  flexDirection: "column", alignItems: "center", justifyContent: "center",
                  background: "#f8f9fa", border: "1px dashed #dee2e6", borderRadius: "4px",
                  gap: "12px", color: "#6c757d"
                }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  <span style={{ fontWeight: 500 }}>{obj.file1}</span>
                  <span style={{ fontSize: "12px" }}>[Document preview — requires backend]</span>
                </div>
              ) : (
                <div style={{
                  width: "100%", height: "100%", display: "flex",
                  alignItems: "center", justifyContent: "center",
                  background: "#f8f9fa", color: "#6c757d"
                }}>
                  No document attached
                </div>
              )}
            </div>

            {/* Form fields */}
            <div className="card-container">
              <div className="form-container">

                {/* Title */}
                <div className="row">
                  <div className="col-md-6 col-xl-5">
                    <div className="input-group">
                      <div>
                        <label>คำนำหน้าชื่อ</label>
                        <div className="desc">Title</div>
                      </div>
                      <select className="select-2" disabled value={obj.title}>
                        <option value="" disabled>Select</option>
                        {titles.map((t) => (
                          <option key={t.code} value={t.code}>{t.desc}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Name */}
                <div className="row">
                  <div className="col-md-6 col-xl-4">
                    <div className="input-group">
                      <div>
                        <label>ชื่อ (ภาษาอังกฤษ)</label>
                        <div className="desc">First name</div>
                      </div>
                      <input type="text" value={obj.firstname} className="input-uppercase" disabled />
                    </div>
                  </div>
                  <div className="col-md-6 col-xl-4">
                    <div className="input-group">
                      <div>
                        <label>ชื่อกลาง (ภาษาอังกฤษ)</label>
                        <div className="desc">Middle name</div>
                      </div>
                      <input type="text" value={obj.middlename} className="input-uppercase" disabled />
                    </div>
                  </div>
                  <div className="col-md-6 col-xl-4">
                    <div className="input-group">
                      <div>
                        <label>นามสกุล (ภาษาอังกฤษ)</label>
                        <div className="desc">Lastname</div>
                      </div>
                      <input type="text" value={obj.lastname} className="input-uppercase" disabled />
                    </div>
                  </div>
                </div>

                {/* DOB + Email */}
                <div className="row">
                  <div className="col-md-6 col-xl-4">
                    <div className="input-group">
                      <div>
                        <label>วันเกิด</label>
                        <div className="desc">Date of Birth</div>
                      </div>
                      <input type="text" value={obj.dob} disabled />
                    </div>
                  </div>
                  <div className="col-md-6 col-xl-4">
                    <div className="input-group">
                      <div>
                        <label>อีเมล</label>
                        <div className="desc">Email</div>
                      </div>
                      <input type="text" value={obj.email} disabled />
                    </div>
                  </div>
                </div>

                {/* Citizen ID / Passport */}
                <div className="row">
                  <div className="col-xl-8">
                    <div className="input-group">
                      <div>
                        <label>เลขที่บัตรประชาชน (ต่างชาติใช้พาสปอร์ต)</label>
                        <div className="desc">Thai Citizen ID (non-Thai use Passport ID)</div>
                      </div>
                      <input type="text" value={code} disabled />
                    </div>
                  </div>
                </div>

                {/* Approve Date */}
                <div className="input-group">
                  <div className="desc">Approve Date</div>
                  <DateTimeInput
                    id="approveDate"
                    name="approveDate"
                    value={approveDate}
                    disabled={approveDateDisabled}
                    onChange={setApproveDate}
                  />
                </div>
              </div>

              {/* Remark row */}
              <div className="remark-row">
                <p>
                  ได้รับสิทธิบัตรโดยสารจาก <strong>ID: {obj.perno}</strong>
                </p>
              </div>

              {/* Action buttons */}
              <div className="button-row justify-content-end">
                <input type="hidden" name="txId" value={obj.txId} readOnly />
                <input type="hidden" name="action" value="approve" readOnly />

                <button
                  type="button"
                  className="button ghost"
                  onClick={() => router.push(`/HREST/${system}/Settings/Companion`)}
                >
                  Back
                </button>

                {!isApproved && !isRejected && (
                  <>
                    <button
                      type="button"
                      className="button danger"
                      onClick={() => setShowRejectModal(true)}
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      className="button primary"
                      onClick={handleApprove}
                    >
                      Approve
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </main>
      </form>

      {/* Log table */}
      <main className="setting-companion-form">
        <CompanionLogTable logs={logs} />
      </main>

      {/* Reject Modal */}
      {showRejectModal && (
        <RejectModal
          txId={obj.txId}
          onClose={() => setShowRejectModal(false)}
          onSubmit={handleReject}
        />
      )}
    </>
  )
}