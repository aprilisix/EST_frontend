"use client"
// components/ticket-by-admin/rights-remaining/R2100SectionAdmin.tsx
import { useState } from "react"
import { TableEpic } from "@/components/ticket-rights/TablePrimitives"
import { IconPerson } from "@/components/ticket-rights/icons"
import type { TicketRightsModel, R2100ByYear } from "@/data/mockRightsRemaining"
import { GrantConfirmModal } from "./GrantConfirmModal"

// ─── ตารางแต่ละปี (r2100-sector) ─────────────────────────────────────────────
function R2100YearTable({
  year, items, isSuperAdmin, confirmModalId, confirmMessage,
  title,
}: {
  year: string
  items: TicketRightsModel[]
  isSuperAdmin: boolean
  confirmModalId: string
  confirmMessage: string
  title: string   // "R2 100% (2025)" หรือ "R2 100% MSP"
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<TicketRightsModel[]>(items)
  const [showConfirm, setShowConfirm] = useState(false)

  const setField = (idx: number, key: keyof TicketRightsModel, val: number) =>
    setDraft((prev) => prev.map((r, i) => i === idx ? { ...r, [key]: val } : r))

  return (
    <div className={`table-wrapper r2 ${editing ? "editing" : "view"}`}>
      <div className="container">
        <div className="table-container">
          <div className="table-epic">
            <div className="title">
              <span>✈</span><h2>{title}</h2>
            </div>
            <div className="action">
              <div className="view" style={{ display: editing ? "none" : undefined }}>
                {isSuperAdmin && (
                  <button type="button" className="button secondary edit-btn"
                    onClick={() => { setDraft([...items]); setEditing(true) }}>
                    Manual Grant
                  </button>
                )}
              </div>
              <div className="editing" style={{ display: editing ? undefined : "none" }}>
                <button type="button" className="button ghost cancel-btn"
                  onClick={() => setEditing(false)}>Cancel</button>
                <button type="button" className="button primary save-btn"
                  onClick={() => setShowConfirm(true)}>Save</button>
              </div>
            </div>
          </div>

          {/* head — Name / Passenger / SeqNo / RightsFrom | Inter(Grant/Used/Rem) | Dom(Grant/Used/Rem) | Expire */}
          <div className="table-head">
            <div className="container">
              <div className="row" style={{ width: "1800px" }}>
                <div className="col-5 name-group r2-table">
                  <div><span><IconPerson /></span> <span><strong>Name</strong></span></div>
                  <div><span><IconPerson /></span> <span><strong>Passenger</strong></span></div>
                  <div><span><IconPerson /></span> <span><strong>Seq No.</strong></span></div>
                  <div><span><strong>Rights From</strong></span></div>
                </div>
                <div className="col-7 field-group">
                  <div className="col-6">
                    <div className="inner-row">
                      <div className="row"><div className="col-12 justify-content-center">International Route</div></div>
                      <div className="row">
                        <div className="col-4 justify-content-center"><div>Grant</div></div>
                        <div className="col-4 justify-content-center"><div>Used</div></div>
                        <div className="col-4 justify-content-center"><div>Remaining</div></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-4 border-left">
                    <div className="inner-row">
                      <div className="row"><div className="col-12 justify-content-center">Domestic Route</div></div>
                      <div className="row">
                        <div className="col-4 justify-content-center"><div>Grant</div></div>
                        <div className="col-4 justify-content-center"><div>Used</div></div>
                        <div className="col-4 justify-content-center"><div>Remaining</div></div>
                      </div>
                    </div>
                  </div>
                  <div className="col-2"><span>Expire</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* body */}
          <div className="table-body">
            <div className="container">
              {draft.map((obj, i) => (
                <div key={obj.txId} className="row" style={{ width: "1800px" }}>
                  <div className="col-5 name-group r2-table">
                    <input type="hidden" name="TxId" value={obj.txId} />
                    <div className="col">{obj.familyName}</div>
                    <div className="col">{obj.passenger}</div>
                    <div className="col">{obj.seqNo}</div>
                    <div className="col">{obj.rightsFrom}</div>
                  </div>
                  <div className="col-7 field-group">
                    <div className="col-6">
                      <div className="inner-row">
                        <div className="row">
                          {(["interGrant", "interUsed", "interRemaining"] as const).map((k) => (
                            <div key={k} className="col-4 text-center">
                              {editing
                                ? <input type="number" min={0} step={0.5} name={k}
                                    value={obj[k] as number} onChange={(e) => setField(i, k, +e.target.value)} />
                                : obj[k]
                              }
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="col-4 border-left">
                      <div className="inner-row">
                        <div className="row">
                          {(["domGrant", "domUsed", "domRemaining"] as const).map((k) => (
                            <div key={k} className="col-4 text-center">
                              {editing
                                ? <input type="number" min={0} step={0.5} name={k}
                                    value={obj[k] as number} onChange={(e) => setField(i, k, +e.target.value)} />
                                : obj[k]
                              }
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="col-2">{obj.expireDate}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <input type="hidden" name="action" value="edit" />

      {showConfirm && (
        <GrantConfirmModal
          id={confirmModalId}
          message={confirmMessage}
          onClose={() => setShowConfirm(false)}
          onConfirm={() => { console.log("Grant R2", draft); setEditing(false); setShowConfirm(false) }}
        />
      )}
    </div>
  )
}

// ─── R2100 main (E-Staff only) — year selector + r2100-sector per year ────────
export function R2100SectionAdmin({
  data, rightsOfYears, isSuperAdmin,
}: {
  data: R2100ByYear
  rightsOfYears: string[]
  isSuperAdmin: boolean
}) {
  const [selectedYear, setSelectedYear] = useState(rightsOfYears[0] ?? "")
  if (!rightsOfYears.length || !Object.keys(data).length) return null

  return (
    <>
      {/* select-route year selector */}
      <div className="select-route" style={{ marginBottom: 16 }}>
        <div className="input-group">
          <div className="col-2" style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16, width: "30%" }}>
            <h2>R2 100%</h2>
            <div style={{ width: 150 }}>
              <select
                className="select-2 destination"
                id="oneway-entitled-ticket-year"
                name="departingYear"
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                suppressHydrationWarning
              >
                <option disabled value="">Please Select</option>
                {rightsOfYears.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* r2100-sector per year — show/hide ด้วย style */}
      {rightsOfYears.map((year) => (
        <div
          key={year}
          className="r2100-sector"
          id={`ticket-right-${year}`}
          style={{ display: year === selectedYear ? undefined : "none" }}
        >
          <R2100YearTable
            year={year}
            items={data[year] ?? []}
            isSuperAdmin={isSuperAdmin}
            confirmModalId="confirmGrantR2"
            confirmMessage="R2 100% Ticket will be granted after click Confirm."
            title={`R2 100% (${year})`}
          />
        </div>
      ))}
    </>
  )
}

// ─── R2100 MSP (Ex-Staff only) ────────────────────────────────────────────────
export function R2100MSPSectionAdmin({
  items, isSuperAdmin,
}: {
  items: TicketRightsModel[]
  isSuperAdmin: boolean
}) {
  if (!items.length) return null
  return (
    <R2100YearTable
      year=""
      items={items}
      isSuperAdmin={isSuperAdmin}
      confirmModalId="confirmGrantR2-2"
      confirmMessage="R2 100% Ticket will be granted after click Confirm."
      title="R2 100% MSP"
    />
  )
}