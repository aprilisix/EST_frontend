"use client"
import { useState } from "react"
import { TableEpic, GURHeader, GURCells } from "@/components/ticket-rights/TablePrimitives"
import { IconPerson, IconTicket } from "@/components/ticket-rights/icons"
import type { TicketRightsModel } from "@/data/mockRightsRemaining"
import { GrantConfirmModal } from "./GrantConfirmModal"

interface Props {
  items: TicketRightsModel[]
  isSuperAdmin: boolean
  onSave: (items: TicketRightsModel[]) => void
}

export function R1100SectionAdmin({ items, isSuperAdmin, onSave }: Props) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<TicketRightsModel[]>(items)
  const [showConfirm, setShowConfirm] = useState(false)

  if (!items.length) return null

  const setField = (idx: number, key: keyof TicketRightsModel, val: number) =>
    setDraft((prev) => prev.map((r, i) => i === idx ? { ...r, [key]: val } : r))

  return (
    <div id="R1100Form">
      {/* class="table-wrapper r1 view" / "table-wrapper r1 editing" */}
      <div className={`table-wrapper r1 ${editing ? "editing" : "view"}`}>
        <div className="container">
          <div className="table-container">
            {/* table-epic with title + action buttons */}
            <div className="table-epic">
              <div className="title">
                <TableEpic title="R1 100%" />
              </div>
              <div className="action">
                {/* view mode */}
                <div className="view" style={{ display: editing ? "none" : undefined }}>
                  {isSuperAdmin && (
                    <button type="button" className="button secondary edit-btn"
                      onClick={() => { setDraft([...items]); setEditing(true) }}>
                      Manual Grant
                    </button>
                  )}
                </div>
                {/* editing mode */}
                <div className="editing" style={{ display: editing ? undefined : "none" }}>
                  <button type="button" className="button ghost cancel-btn"
                    onClick={() => setEditing(false)}>Cancel</button>
                  <button type="button" className="button primary save-btn"
                    onClick={() => setShowConfirm(true)}>Save</button>
                </div>
              </div>
            </div>

            {/* table head */}
            <div className="table-head">
              <div className="container">
                <div className="row">
                  <div className="col">
                    <span><IconPerson /></span> <span><strong>Name</strong></span>
                  </div>
                  <div className="col">
                    <span><IconPerson /></span> <span><strong>Passenger</strong></span>
                  </div>
                  <div className="col">
                    <span><IconPerson /></span> <span><strong>Seq No.</strong></span>
                  </div>
                  <div className="col">
                    <span><strong>Rights From</strong></span>
                  </div>
                  <div className="col justify-content-center">
                    <span><IconTicket /></span> <span>Grant</span>
                  </div>
                  <div className="col justify-content-center">
                    <span><IconTicket /></span> <span>Used</span>
                  </div>
                  <div className="col justify-content-center">
                    <span><IconTicket /></span> <span>Remaining</span>
                  </div>
                </div>
              </div>
            </div>

            {/* table body */}
            <div className="table-body">
              <div className="container">
                {draft.map((obj, i) => (
                  <div key={obj.txId} className="row">
                    <input type="hidden" name="TxId" value={obj.txId} />
                    <div className="col">{obj.familyName}</div>
                    <div className="col">{obj.passenger}</div>
                    <div className="col">{obj.seqNo}</div>
                    <div className="col">{obj.rightsFrom}</div>
                    <div className="col text-center">
                      {editing
                        ? <input type="number" min={0} step={0.5} name="interGrant"
                            value={obj.interGrant} onChange={(e) => setField(i, "interGrant", +e.target.value)} />
                        : obj.interGrant
                      }
                    </div>
                    <div className="col text-center">
                      {editing
                        ? <input type="number" min={0} step={0.5} name="interUsed"
                            value={obj.interUsed} onChange={(e) => setField(i, "interUsed", +e.target.value)} />
                        : obj.interUsed
                      }
                    </div>
                    <div className="col text-center">
                      {editing
                        ? <input type="number" min={0} step={0.5} name="interRemaining"
                            value={obj.interRemaining} onChange={(e) => setField(i, "interRemaining", +e.target.value)} />
                        : obj.interRemaining
                      }
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <input type="hidden" name="action" value="edit" />

      {showConfirm && (
        <GrantConfirmModal
          id="confirmGrantR1"
          message="R1 100% Ticket will be granted after click Confirm."
          onClose={() => setShowConfirm(false)}
          onConfirm={() => { onSave(draft); setEditing(false); setShowConfirm(false) }}
        />
      )}
    </div>
  )
}