"use client"
import { useState } from "react"
import type { CitizenRightsModel } from "@/data/mockRightsRemaining"

interface Props {
  rows: CitizenRightsModel[]
  onClose: () => void
  onConfirm: (rows: CitizenRightsModel[]) => void
}

export function UpdateCitizenModal({ rows, onClose, onConfirm }: Props) {
  const [data, setData] = useState<CitizenRightsModel[]>(rows.map((r) => ({ ...r })))
  const [showConfirm, setShowConfirm] = useState(false)

  const setCitizen = (idx: number, val: string) =>
    setData((prev) => prev.map((r, i) => i === idx ? { ...r, citizen: val } : r))

  if (showConfirm) {
    return (
      <>
        <div className="modal-backdrop fade show" style={{ zIndex: 1050 }} onClick={() => setShowConfirm(false)} />
        <div className="modal fade show modal-container" id="confirmUpdateCitizen" role="dialog"
          style={{ display: "block", zIndex: 1055 }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title"><span>Confirmation</span></h1>
              </div>
              <div className="modal-body">
                <div className="container">
                  <p>Citizen information will be updated after you click Confirm.</p>
                </div>
              </div>
              <div className="modal-footer">
                <div className="container">
                  <div className="button-row justify-content-end">
                    <button className="ghost button" onClick={() => setShowConfirm(false)}>Close</button>
                    <button className="primary button" onClick={() => { onConfirm(data); setShowConfirm(false) }}>
                      Confirm
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <div className="modal-backdrop fade show" style={{ zIndex: 1040 }} onClick={onClose} />
      <div className="modal fade show modal-container" id="updateCitizenModal" role="dialog"
        style={{ display: "block", zIndex: 1045 }}>
        <div className="modal-dialog ticket-edit-citizen-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Update Citizen</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <div className="table-wrapper">
                  <div className="ticket-edit-citizen-table">
                    <div className="table-container">
                      <div className="table-head">
                        <div className="container">
                          <div className="row">
                            <div>Family Code</div>
                            <div>Ticket Type</div>
                            <div>Perno</div>
                            <div>RightFrom</div>
                            <div>Year Of Rights</div>
                            <div>Citizen</div>
                          </div>
                        </div>
                      </div>
                      <div className="table-body">
                        <div id="ticket-rights-data" className="container">
                          {data.map((row, i) => (
                            <div key={row.txId} className="row">
                              <div>{row.familyCode}</div>
                              <div>{row.ticketType}</div>
                              <div>{row.perno}</div>
                              <div>{row.rightsFrom}</div>
                              <div>{row.yearOfRights}</div>
                              <div>
                                <input
                                  type="text"
                                  className="string-only"
                                  value={row.citizen}
                                  onChange={(e) => setCitizen(i, e.target.value)}
                                  name={`citizen_${i}`}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <input type="hidden" name="action" value="UPDATE_CITIZEN" />
                <input type="hidden" id="count-of-rights" name="countOfRights" value={data.length} />
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="ghost button" onClick={onClose}>Close</button>
                  <button className="primary button" onClick={() => setShowConfirm(true)}>Confirm</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}