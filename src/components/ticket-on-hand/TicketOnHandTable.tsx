// Server Component
import type { TicketOnHandModel } from "@/data/mockTicketOnHand"
import CancelButton from "@/components/ticket-on-hand/CancelButton"

export default function TicketOnHandTable({
  tickets,
  system,
}: {
  tickets: TicketOnHandModel[]
  system:  string
}) {
  return (
    <div className="card-container">
      <div className="table-wrapper ticket-on-hand-table">
        <div className="table-container">

          <div className="table-head">
            <div className="container">
              <div className="row">
                <div>Ticket No</div>
                <div>Passenger Name</div>
                <div>Routing</div>
                <div>Action</div>
              </div>
            </div>
          </div>

          <div className="table-body">
            <div className="container">
              {tickets.length === 0 ? (
                <div className="row">
                  <div style={{ gridColumn: "1 / -1", textAlign: "center", padding: 16 }}>
                    No tickets found
                  </div>
                </div>
              ) : (
                tickets.map((ticket) => (
                  <div className="row" key={ticket.ticketNo}>
                    <div>{ticket.ticketNo}</div>
                    <div>{ticket.passengerName}</div>
                    <div>{ticket.routing}</div>
                    <div>
                      <CancelButton
                        ticketNo={ticket.ticketNo}
                        passengerName={ticket.passengerName}
                        system={system}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}