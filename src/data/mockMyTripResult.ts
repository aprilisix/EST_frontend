// ─── Types ────────────────────────────────────────────────────────────────────
export interface TravellerModel {
  ticketNumber: string
  passengerName: string
}

export interface StrHistoryModel {
  pnr:    string
  strNo:  string
  perNo:  string
}

export interface MyTripResultData {
  strHistory:    StrHistoryModel
  travellers:    TravellerModel[]
  ticketsNo:     string   // comma-separated
  email:         string
  baseUrl:       string
}

// ─── Mock ─────────────────────────────────────────────────────────────────────
export const MOCK_RESULT: MyTripResultData = {
  strHistory: {
    pnr:   "6IEIZ4",
    strNo: "STR947223",
    perNo: "PER34145",
  },
  travellers: [
    { ticketNumber: "2172341157135", passengerName: "NATTHAKIT ROMAJASUWAROJ" },
    { ticketNumber: "2172341157136", passengerName: "NATNAREE VANAPHUTI" },
  ],
  ticketsNo: "2172341157135,2172341157136",
  email:     "natthakit.r@thaiairways.com",
  baseUrl:   "https://hrest.thaiairways.com",
}