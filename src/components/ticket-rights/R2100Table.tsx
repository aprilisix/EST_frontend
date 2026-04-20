import { TicketRightsModel } from "./types"
import { TableEpic, GURHeader, GURCells } from "./TablePrimitives"
import { IconPerson, IconCalendar, IconTicket } from "./icons"

// Server component — แค่ render table ไม่มี state
export function R2100Table({
  items,
  year,
}: {
  items: TicketRightsModel[]
  year: string
}) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div className="table-wrapper">
        <div className="container">
          <div className="table-container">
            <TableEpic title={`R2 100% (${year})`} />
            <div className="table-head">
              <div className="container">
                <div className="row">
                  <div className="col-4">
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
                  <div className="col-2">
                    <span><IconCalendar /></span> <span>Expire</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="table-body">
              <div className="container">
                {items.map((obj, i) => (
                  <div key={i} className="row">
                    <div className="col-4">{obj.familyName}</div>
                    <div className="col-3">
                      <GURCells
                        grant={obj.interGrant}
                        used={obj.interUsed}
                        remaining={obj.interRemaining}
                      />
                    </div>
                    <div className="col-3 border-left">
                      <GURCells
                        grant={obj.domGrant ?? "-"}
                        used={obj.domUsed ?? "-"}
                        remaining={obj.domRemaining ?? "-"}
                      />
                    </div>
                    <div className="col-2">{obj.expireDate}</div>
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