export type AirportItem = {
  txid: string
  code: string
  desc: string
  cityCode: string | null
  tgStation: "Y" | "N"
  partZone: "D" | "I" | null
  region: string | null
  zoneCode: string | null
  hardship: "Y" | "N"
  createdDate: string | null
  createdBy: string | null
  modDate: string | null
  modBy: string | null
}

export type CityCodeOption = { code: string }
export type ZoneCodeOption = { code: string; desc: string }
export type RegionCodeOption = { code: string }

// ─── Dropdown options ─────────────────────────────────────────────────────────
export const mockCityCodes: CityCodeOption[] = [
  { code: "BKK" }, { code: "CNX" }, { code: "HKT" }, { code: "USM" },
  { code: "KBV" }, { code: "NRT" }, { code: "SIN" }, { code: "HKG" },
  { code: "LHR" }, { code: "CDG" },
]

export const mockZoneCodes: ZoneCodeOption[] = [
  { code: "Z1", desc: "Zone 1" },
  { code: "Z2", desc: "Zone 2" },
  { code: "Z3", desc: "Zone 3" },
  { code: "Z4", desc: "Zone 4" },
]

export const mockRegionCodes: RegionCodeOption[] = [
  { code: "AS" }, { code: "EU" }, { code: "AM" }, { code: "AF" }, { code: "OC" },
]

// ─── Airport data ─────────────────────────────────────────────────────────────
export const mockAirports: AirportItem[] = [
  {
    txid: "1", code: "BKK", desc: "Suvarnabhumi Airport",
    cityCode: "BKK", tgStation: "Y", partZone: "D",
    region: "AS", zoneCode: "Z1", hardship: "N",
    createdDate: "2024-01-10", createdBy: "ADMIN",
    modDate: null, modBy: null,
  },
  {
    txid: "2", code: "DMK", desc: "Don Mueang International Airport",
    cityCode: "BKK", tgStation: "Y", partZone: "D",
    region: "AS", zoneCode: "Z1", hardship: "N",
    createdDate: "2024-01-10", createdBy: "ADMIN",
    modDate: "2024-06-01", modBy: "ADMIN",
  },
  {
    txid: "3", code: "CNX", desc: "Chiang Mai International Airport",
    cityCode: "CNX", tgStation: "Y", partZone: "D",
    region: "AS", zoneCode: "Z1", hardship: "N",
    createdDate: "2024-01-11", createdBy: "ADMIN",
    modDate: null, modBy: null,
  },
  {
    txid: "4", code: "HKT", desc: "Phuket International Airport",
    cityCode: "HKT", tgStation: "Y", partZone: "D",
    region: "AS", zoneCode: "Z1", hardship: "N",
    createdDate: "2024-01-11", createdBy: "ADMIN",
    modDate: null, modBy: null,
  },
  {
    txid: "5", code: "NRT", desc: "Narita International Airport",
    cityCode: "NRT", tgStation: "Y", partZone: "I",
    region: "AS", zoneCode: "Z2", hardship: "N",
    createdDate: "2024-01-12", createdBy: "ADMIN",
    modDate: null, modBy: null,
  },
  {
    txid: "6", code: "SIN", desc: "Singapore Changi Airport",
    cityCode: "SIN", tgStation: "Y", partZone: "I",
    region: "AS", zoneCode: "Z2", hardship: "N",
    createdDate: "2024-01-12", createdBy: "ADMIN",
    modDate: "2024-07-15", modBy: "34145",
  },
  {
    txid: "7", code: "LHR", desc: "London Heathrow Airport",
    cityCode: "LHR", tgStation: "Y", partZone: "I",
    region: "EU", zoneCode: "Z3", hardship: "N",
    createdDate: "2024-01-13", createdBy: "ADMIN",
    modDate: null, modBy: null,
  },
  {
    txid: "8", code: "CDG", desc: "Charles de Gaulle Airport",
    cityCode: "CDG", tgStation: "Y", partZone: "I",
    region: "EU", zoneCode: "Z3", hardship: "N",
    createdDate: "2024-01-13", createdBy: "ADMIN",
    modDate: null, modBy: null,
  },
  {
    txid: "9", code: "KBV", desc: "Krabi Airport",
    cityCode: "KBV", tgStation: "N", partZone: "D",
    region: "AS", zoneCode: "Z1", hardship: "Y",
    createdDate: "2024-02-01", createdBy: "34145",
    modDate: null, modBy: null,
  },
  {
    txid: "10", code: "USM", desc: "Koh Samui Airport",
    cityCode: "USM", tgStation: "N", partZone: "D",
    region: "AS", zoneCode: "Z1", hardship: "Y",
    createdDate: "2024-02-01", createdBy: "34145",
    modDate: "2024-08-20", modBy: "34145",
  },
  {
    txid: "11", code: "HKG", desc: "Hong Kong International Airport",
    cityCode: "HKG", tgStation: "Y", partZone: "I",
    region: "AS", zoneCode: "Z2", hardship: "N",
    createdDate: "2024-02-05", createdBy: "ADMIN",
    modDate: null, modBy: null,
  },
  {
    txid: "12", code: "LAX", desc: "Los Angeles International Airport",
    cityCode: null, tgStation: "Y", partZone: "I",
    region: "AM", zoneCode: "Z4", hardship: "N",
    createdDate: "2024-02-10", createdBy: "ADMIN",
    modDate: null, modBy: null,
  },
]

export function filterAirports({ keyword = "" }: { keyword?: string }) {
  if (!keyword.trim()) return mockAirports
  const kw = keyword.trim().toLowerCase()
  return mockAirports.filter(
    (item) =>
      item.code.toLowerCase().includes(kw) ||
      item.desc.toLowerCase().includes(kw) ||
      (item.cityCode ?? "").toLowerCase().includes(kw)
  )
}

export function paginateAirports<T>(items: T[], currentPage: number, perPage: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const safePage = Math.min(Math.max(1, currentPage), totalPages)
  const start = (safePage - 1) * perPage
  return {
    items: items.slice(start, start + perPage),
    currentPage: safePage,
    totalPages,
    perPage,
  }
}