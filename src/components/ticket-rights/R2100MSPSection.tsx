import { TicketRightsModel } from "./types"
import { TableEpic, GURHeader, GURCells } from "./TablePrimitives"
import { IconPerson, IconTicket } from "./icons"

export function R2100MSPSection({ items }: { items: TicketRightsModel[] }) {
  if (!items.length) return null
  return (
    <div className="r2100MSP-sector" style={{ marginBottom: 18 }}>
      <div className="table-wrapper">
        <div className="container">
          <div className="table-container">
            <TableEpic title="R2 100% MSP" />
            <div className="table-head">
              <div className="container">
                <div className="row">
                  <div className="col-6">
                    <span><IconPerson /></span> <span>Name</span>
                  </div>
                  <div className="col-3">
                    <div className="inner-row">
                      <div className="row">
                        <div className="col-12 justify-content-center">
                          <span><IconTicket /></span> <span>International Route</span>
                        </div>
                      </div>
                      <GURHeader />
                    </div>
                  </div>
                  <div className="col-3 border-left">
                    <div className="inner-row">
                      <div className="row">
                        <div className="col-12 justify-content-center">
                          <span><IconTicket /></span> <span>Domestic Route</span>
                        </div>
                      </div>
                      <GURHeader />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="table-body">
              <div className="container">
                {items.map((obj, i) => (
                  <div key={i} className="row">
                    <div className="col-6">{obj.familyName}</div>
                    <div className="col-3">
                      <GURCells grant={obj.interGrant} used={obj.interUsed} remaining={obj.interRemaining} />
                    </div>
                    <div className="col-3 border-left">
                      <GURCells
                        grant={obj.domGrant ?? "-"}
                        used={obj.domUsed ?? "-"}
                        remaining={obj.domRemaining ?? "-"}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}