import type { TicketRightsModel } from "@/components/ticket-rights/types"

export const MOCK_YEARS = ["2026", "2025", "2024"]

export const MOCK_R1100: TicketRightsModel[] = [
  { familyName: "Natthakit Romayasuwaroj", interGrant: "4.0", interUsed: "1.0", interRemaining: "3.0" },
  { familyName: "Spouse Romayasuwaroj",    interGrant: "4.0", interUsed: "0.0", interRemaining: "4.0" },
  { familyName: "Child Romayasuwaroj",     interGrant: "2.0", interUsed: "2.0", interRemaining: "0.0" },
]

export const MOCK_R2100: Record<string, TicketRightsModel[]> = {
  "2026": [
    { familyName: "Natthakit Romayasuwaroj", interGrant: "1.0", interUsed: "0.0", interRemaining: "1.0", domGrant: "1.0", domUsed: "0.0", domRemaining: "1.0", expireDate: "31/12/2026" },
  ],
  "2025": [
    { familyName: "Natthakit Romayasuwaroj", interGrant: "2.0", interUsed: "1.0", interRemaining: "1.0", domGrant: "4.0", domUsed: "2.0", domRemaining: "2.0", expireDate: "31/12/2025" },
  ],
  "2024": [
    { familyName: "Natthakit Romayasuwaroj", interGrant: "2.0", interUsed: "2.0", interRemaining: "0.0", domGrant: "4.0", domUsed: "4.0", domRemaining: "0.0", expireDate: "31/12/2024" },
  ],
}

export const MOCK_ZED: TicketRightsModel[] = [
  { yearOfRights: "2026", familyName: "Natthakit Romayasuwaroj", interGrant: "6.0", interUsed: "0.0", interRemaining: "6.0", expireDate: "31/12/2026" },
  { yearOfRights: "2025", familyName: "Natthakit Romayasuwaroj", interGrant: "6.0", interUsed: "6.0", interRemaining: "0.0", expireDate: "31/12/2025" },
]

export const MOCK_COMPANION: TicketRightsModel[] = [
  { yearOfRights: "2026", familyName: "NATNAREE VANAPHUTI", interGrant: "2.0", interUsed: "0.0", interRemaining: "2.0", domGrant: "2.0", domUsed: "0.0", domRemaining: "2.0", expireDate: "31/12/2026" },
]

export const MOCK_R2100MSP: TicketRightsModel[] = [
  { familyName: "Natthakit Romayasuwaroj", interGrant: "1.0", interUsed: "0.0", interRemaining: "1.0", domGrant: "2.0", domUsed: "1.0", domRemaining: "1.0" },
]

export const MOCK_IS_UNLIMITED = false