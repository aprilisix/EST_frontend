export type {
  StrHistoryListModel,
  StrHistoryTravellerModel,
  StrHistorySegmentModel,
} from "./mockFlightCancelChange"

export {
  getStrStatusLabel,
  combineTicketType,
  mergeFlightSegments,
  isFlightPast,
  MOCK_FLIGHT_LIST,
  MOCK_PAGINATION,
} from "./mockFlightCancelChange"

// ─── Employee info (from session "TicketByAdminEmployee") ─────────────────────
export interface TicketByAdminEmployee {
  perno:         string
  employeeName:  string
  functionCode:  string
  functionName:  string
  phone:         string
  email:         string
  contactPerson: string
  terminateCode: string
  isClose:       boolean   // "false" = open, "true" = closed
  isActive:      "Y" | "N" // Y = E-Staff, N = Ex-Staff
}

export const MOCK_EMPLOYEE: TicketByAdminEmployee = {
  perno:         "PER34145",
  employeeName:  "Natthakit Romayasuwaroj",
  functionCode:  "F001",
  functionName:  "Cabin Crew",
  phone:         "02-545-2000",
  email:         "natthakit@thaiairways.com",
  contactPerson: "HR Service Center",
  terminateCode: "",
  isClose:       false,
  isActive:      "Y",
}

// ─── Tab list items (role-based visibility handled in component) ──────────────
export interface TabItem {
  label:  string
  path:   string
  active?: boolean
}

export function getTicketByAdminTabs(system: string, activeTab: string): TabItem[] {
  return [
    { label: "Ticket On Hand",     path: `/HREST/${system}/Settings/Master/TicketByAdmin/TicketOnHand` },
    { label: "STR History",        path: `/HREST/${system}/Settings/Master/TicketByAdmin/StrHistory` },
    { label: "Rights Remaining",   path: `/HREST/${system}/Settings/Master/TicketByAdmin/RightsRemaining` },
    { label: "Ticket Requisition", path: `/HREST/${system}/Settings/Master/TicketByAdmin/TicketRequisition` },
    { label: "Family Info",        path: `/HREST/${system}/Settings/Master/TicketByAdmin?page=SEARCH` },
    { label: "Change Flight",      path: `/HREST/${system}/Settings/Master/TicketByAdmin/ChangeFlight` },
    { label: "Cancel Flight",      path: `/HREST/${system}/Settings/Master/TicketByAdmin/CancelFlight` },
  ].map((t) => ({ ...t, active: t.label === activeTab }))
}

// ─── Mock form data (shared between Cancel/Change form pages) ─────────────────
export { MOCK_FORM_DATA } from "./mockFlightCancelChange"