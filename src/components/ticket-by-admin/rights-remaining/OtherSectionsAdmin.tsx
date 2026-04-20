"use client"
// รวม ZED / Companion / S1100 / S2100 — structure เหมือนกัน แค่ class + title ต่างกัน
import { useState } from "react"
import { IconPerson, IconCalendar, IconTicket } from "@/components/ticket-rights/icons"
import type { TicketRightsModel } from "@/data/mockRightsRemaining"
import { GrantConfirmModal } from "./GrantConfirmModal"

// ─── Generic edit-mode section ─────────────────────────────────────────────────
function EditableSection({
  wrapperClass, title, confirmModalId, confirmMessage,
  items, isSuperAdmin, headCols, renderRow,
}: {
  wrapperClass: string
  title: string
  confirmModalId: string
  confirmMessage: string
  items: TicketRightsModel[]
  isSuperAdmin: boolean
  headCols: React.ReactNode
  renderRow: (obj: TicketRightsModel, i: number, editing: boolean,
    setField: (i: number, k: keyof TicketRightsModel, v: number | string) => void) => React.ReactNode
}) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft]     = useState<TicketRightsModel[]>(items)
  const [showConfirm, setShowConfirm] = useState(false)

  if (!items.length) return null

  const setField = (idx: number, key: keyof TicketRightsModel, val: number | string) =>
    setDraft((prev) => prev.map((r, i) => i === idx ? { ...r, [key]: val } : r))

  return (
    <div id={`${confirmModalId}Form`}>
      <div className={`table-wrapper ${wrapperClass} ${editing ? "editing" : "view"}`}>
        <div className="container">
          <div className="table-container">
            <div className="table-epic">
              <div className="title"><span>✈</span><h2>{title}</h2></div>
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
            <div className="table-head">
              <div className="container"><div className="row">{headCols}</div></div>
            </div>
            <div className="table-body">
              <div className="container">
                {draft.map((obj, i) => renderRow(obj, i, editing, setField))}
              </div>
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
          onConfirm={() => { console.log(`Grant ${title}:`, draft); setEditing(false); setShowConfirm(false) }}
        />
      )}
    </div>
  )
}

// ─── ZED ─────────────────────────────────────────────────────────────────────
export function ZEDSectionAdmin({ items, isSuperAdmin }: { items: TicketRightsModel[]; isSuperAdmin: boolean }) {
  return (
    <EditableSection
      wrapperClass="zed"
      title="ZED"
      confirmModalId="confirmGrantZED"
      confirmMessage="ZED Ticket will be granted after click Confirm."
      items={items}
      isSuperAdmin={isSuperAdmin}
      headCols={<>
        <div className="col-3 name-group z-table-name">
          <div><span><IconCalendar /></span> <span><strong>Year</strong></span></div>
          <div><span><IconPerson /></span> <span><strong>Name</strong></span></div>
        </div>
        <div className="col-5 name-group z-table">
          <div><strong>Passenger</strong></div>
          <div><strong>Seq No.</strong></div>
          <div><strong>Rights From</strong></div>
          <div></div>
        </div>
        <div className="col-3 field-group">
          <div><span><IconTicket /></span> Grant</div>
          <div><span><IconTicket /></span> Used</div>
          <div><span><IconTicket /></span> Remaining</div>
        </div>
        <div className="col-1"><span><IconCalendar /></span> <span><strong>Expire</strong></span></div>
      </>}
      renderRow={(obj, i, editing, setField) => (
        <div key={obj.txId} className="row">
          <div className="col-3 name-group z-table-name">
            <input type="hidden" name="TxId" value={obj.txId} />
            <div>{obj.yearOfRights}</div>
            <div>{obj.familyName}</div>
          </div>
          <div className="col-5 name-group z-table">
            <div>{obj.passenger}</div>
            <div>{obj.seqNo}</div>
            <div>{obj.rightsFrom}</div>
            <div></div>
          </div>
          <div className="col-3 field-group">
            {(["interGrant", "interUsed", "interRemaining"] as const).map((k) => (
              <div key={k}>
                {editing
                  ? <input type="number" min={0} step={0.5} name={k}
                      value={obj[k] as number} onChange={(e) => setField(i, k, +e.target.value)} />
                  : obj[k]
                }
              </div>
            ))}
          </div>
          <div className="col-1">{obj.expireDate}</div>
        </div>
      )}
    />
  )
}

// ─── Companion / S1100 / S2100 — same structure: year/name + seqNo/rightsFrom + Inter + Dom + Expire
function InterDomSection({
  wrapperClass, title, confirmModalId, confirmMessage, items, isSuperAdmin,
}: {
  wrapperClass: string; title: string; confirmModalId: string; confirmMessage: string
  items: TicketRightsModel[]; isSuperAdmin: boolean
}) {
  return (
    <EditableSection
      wrapperClass={wrapperClass}
      title={title}
      confirmModalId={confirmModalId}
      confirmMessage={confirmMessage}
      items={items}
      isSuperAdmin={isSuperAdmin}
      headCols={<>
        <div className="col-4 name-group com-table-name">
          <div><span><IconCalendar /></span> <strong>Year</strong></div>
          <div><span><IconPerson /></span> <strong>Name</strong></div>
        </div>
        <div className="col-2 name-group com-table">
          <div><strong>Seq No.</strong></div>
          <div><strong>Rights From</strong></div>
        </div>
        <div className="col-4 field-group">
          <div className="col-6">
            <div className="inner-row">
              <div className="row"><div className="col-12 justify-content-center">International Route</div></div>
              <div className="row">
                <div className="col-4 justify-content-center">Grant</div>
                <div className="col-4 justify-content-center">Used</div>
                <div className="col-4 justify-content-center">Remaining</div>
              </div>
            </div>
          </div>
          <div className="col-6 border-left">
            <div className="inner-row">
              <div className="row"><div className="col-12 justify-content-center">Domestic Route</div></div>
              <div className="row">
                <div className="col-4 justify-content-center">Grant</div>
                <div className="col-4 justify-content-center">Used</div>
                <div className="col-4 justify-content-center">Remaining</div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-1"><span><IconCalendar /></span> <strong>Expire</strong></div>
      </>}
      renderRow={(obj, i, editing, setField) => (
        <div key={obj.txId} className="row">
          <div className="col-4 name-group com-table-name">
            <input type="hidden" name="TxId" value={obj.txId} />
            <div className="col">{obj.yearOfRights}</div>
            <div className="col">{obj.familyName}</div>
          </div>
          <div className="col-2 name-group com-table">
            <div className="col">{obj.seqNo}</div>
            <div className="col">{obj.rightsFrom}</div>
          </div>
          <div className="col-4 field-group">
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
            <div className="col-6 border-left">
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
          </div>
          <div className="col-1"><div>{obj.expireDate}</div></div>
        </div>
      )}
    />
  )
}

export function CompanionSectionAdmin({ items, isSuperAdmin }: { items: TicketRightsModel[]; isSuperAdmin: boolean }) {
  return (
    <InterDomSection
      wrapperClass="companion"
      title="Companion"
      confirmModalId="confirmGrantCompanion"
      confirmMessage="Companion Ticket will be granted after click Confirm."
      items={items}
      isSuperAdmin={isSuperAdmin}
    />
  )
}

export function S1100SectionAdmin({ items, isSuperAdmin }: { items: TicketRightsModel[]; isSuperAdmin: boolean }) {
  return (
    <InterDomSection
      wrapperClass="companion"
      title="S1 100%"
      confirmModalId="confirmGrantS1100"
      confirmMessage="S1 100% Ticket will be granted after click Confirm."
      items={items}
      isSuperAdmin={isSuperAdmin}
    />
  )
}

export function S2100SectionAdmin({ items, isSuperAdmin }: { items: TicketRightsModel[]; isSuperAdmin: boolean }) {
  return (
    <InterDomSection
      wrapperClass="companion"
      title="S2 100%"
      confirmModalId="confirmGrantS2100"
      confirmMessage="S2 100% Ticket will be granted after click Confirm."
      items={items}
      isSuperAdmin={isSuperAdmin}
    />
  )
}