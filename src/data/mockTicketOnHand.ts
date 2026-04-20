// ─── Types ────────────────────────────────────────────────────────────────────
export interface TicketOnHandModel {
  ticketNo:      string
  passengerName: string
  routing:       string
}

// ─── Mock ─────────────────────────────────────────────────────────────────────
export const MOCK_TICKETS_ON_HAND: TicketOnHandModel[] = [
  { ticketNo: "2172345892101", passengerName: "Pornnipa Boonpipat",         routing: "BKKPEK" },
  { ticketNo: "2172345892102", passengerName: "Natthakit Romayasuwaroj",    routing: "BKKNRT" },
  { ticketNo: "2172345892103", passengerName: "Natnaree Vanaphuti",         routing: "BKKHKG" },
]