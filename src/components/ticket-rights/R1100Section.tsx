import { TicketRightsModel } from "./types"
import { TableEpic } from "./TablePrimitives"
import { IconPerson, IconTicket } from "./icons"

export function R1100Section({ items }: { items: TicketRightsModel[] }) {
  if (!items.length) return null
  return (
    <div className="table-wrapper">
      <div className="container">
        <div className="table-container">
          <TableEpic title="R1 100%" />
          <div className="table-head">
            <div className="container">
              <div className="row">
                <div className="col-6">
                  <span><IconPerson /></span> <span>Name</span>
                </div>
                <div className="col-2 justify-content-center">
                  <span><IconTicket /></span> <span>Grant</span>
                </div>
                <div className="col-2 justify-content-center">
                  <span><IconTicket /></span> <span>Used</span>
                </div>
                <div className="col-2 justify-content-center">
                  <span><IconTicket /></span> <span>Remaining</span>
                </div>
              </div>
            </div>
          </div>
          <div className="table-body">
            <div className="container">
              {items.map((obj, i) => (
                <div key={i} className="row">
                  <div className="col-6">{obj.familyName}</div>
                  <div className="col-2 text-center">{obj.interGrant}</div>
                  <div className="col-2 text-center">{obj.interUsed}</div>
                  <div className="col-2 text-center">{obj.interRemaining}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}