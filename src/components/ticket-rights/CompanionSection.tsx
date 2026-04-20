import { TicketRightsModel } from "./types"
import { TableEpic, GURHeader, GURCells } from "./TablePrimitives"
import { IconPerson, IconCalendar, IconTicket } from "./icons"

export function CompanionSection({ items }: { items: TicketRightsModel[] }) {
  if (!items.length) return null
  return (
    <div className="companion-sector" style={{ marginBottom: 18 }}>
      <div className="table-wrapper">
        <div className="container">
          <div className="table-container">
            <TableEpic title="Companion" />
            <div className="table-head">
              <div className="container">
                <div className="row">
                  <div className="col-1" style={{ padding: "16px 12px" }}>
                    <span><IconCalendar /></span> <span>Year</span>
                  </div>
                  <div className="col-3" style={{ padding: "16px 12px" }}>
                    <span><IconPerson /></span> <span>Name</span>
                  </div>
                  <div className="col-3" style={{ padding: "16px 12px" }}>
                    <div className="inner-row">
                      <div className="row">
                        <div className="col-12 justify-content-center">
                          <span><IconTicket /></span> <span>International Route</span>
                        </div>
                      </div>
                      <GURHeader />
                    </div>
                  </div>
                  <div className="col-3 border-left" style={{ padding: "16px 12px" }}>
                    <div className="inner-row">
                      <div className="row">
                        <div className="col-12 justify-content-center">
                          <span><IconTicket /></span> <span>Domestic Route</span>
                        </div>
                      </div>
                      <GURHeader />
                    </div>
                  </div>
                  <div className="col-2" style={{ padding: "16px 12px" }}>
                    <span><IconCalendar /></span> <span>Expire</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="table-body">
              <div className="container">
                {items.map((obj, i) => (
                  <div key={i} className="row">
                    <div className="col-1" style={{ padding: "16px 12px" }}>{obj.yearOfRights}</div>
                    <div className="col-3" style={{ padding: "16px 12px" }}>{obj.familyName}</div>
                    <div className="col-3" style={{ padding: "16px 12px" }}>
                      <GURCells grant={obj.interGrant} used={obj.interUsed} remaining={obj.interRemaining} />
                    </div>
                    <div className="col-3 border-left" style={{ padding: "16px 12px" }}>
                      <GURCells
                        grant={obj.domGrant ?? "-"}
                        used={obj.domUsed ?? "-"}
                        remaining={obj.domRemaining ?? "-"}
                      />
                    </div>
                    <div className="col-2" style={{ padding: "16px 12px" }}>{obj.expireDate}</div>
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