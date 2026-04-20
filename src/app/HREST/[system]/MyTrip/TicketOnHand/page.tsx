// Server Component
import TicketOnHandTable from "@/components/ticket-on-hand/TicketOnHandTable"
import { MOCK_TICKETS_ON_HAND } from "@/data/mockTicketOnHand"

export default async function TicketOnHandPage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params

  // TODO: replace mock ด้วย API call
  // const tickets = await fetchTicketsOnHand(userId)
  const tickets = MOCK_TICKETS_ON_HAND

  return (
    <main className="master-data-container master-data-general">
      <div className="page-title">
        <div className="container">
          <div>
            <h5><span>Ticket On Hand</span></h5>
          </div>
        </div>
      </div>
      <div className="container">
        <TicketOnHandTable tickets={tickets} system={system} />
      </div>
    </main>
  )
}