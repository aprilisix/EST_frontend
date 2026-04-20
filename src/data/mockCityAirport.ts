export type CityAirportItem = {
  airportCode: string
  thDomestic: "Y" | "N" | "*"   // Y=DOM, N=INTER, *=*
  enableFlag: "Y" | "N"
  cityCode: string
  countryCode: string
  cityName: string
  destAirport: string
}

export const mockCityAirports: CityAirportItem[] = [
  { airportCode: "BKK", thDomestic: "Y", enableFlag: "Y", cityCode: "BKK", countryCode: "TH",  cityName: "BANGKOK",       destAirport: "DMK" },
  { airportCode: "DMK", thDomestic: "Y", enableFlag: "Y", cityCode: "BKK", countryCode: "TH",  cityName: "BANGKOK",       destAirport: "BKK" },
  { airportCode: "CNX", thDomestic: "Y", enableFlag: "Y", cityCode: "CNX", countryCode: "TH",  cityName: "CHIANG MAI",    destAirport: "" },
  { airportCode: "HKT", thDomestic: "Y", enableFlag: "Y", cityCode: "HKT", countryCode: "TH",  cityName: "PHUKET",        destAirport: "" },
  { airportCode: "KBV", thDomestic: "Y", enableFlag: "Y", cityCode: "KBV", countryCode: "TH",  cityName: "KRABI",         destAirport: "" },
  { airportCode: "USM", thDomestic: "Y", enableFlag: "Y", cityCode: "USM", countryCode: "TH",  cityName: "KOH SAMUI",     destAirport: "" },
  { airportCode: "NRT", thDomestic: "N", enableFlag: "Y", cityCode: "TYO", countryCode: "JP",  cityName: "TOKYO",         destAirport: "HND" },
  { airportCode: "SIN", thDomestic: "N", enableFlag: "Y", cityCode: "SIN", countryCode: "SG",  cityName: "SINGAPORE",     destAirport: "" },
  { airportCode: "HKG", thDomestic: "N", enableFlag: "Y", cityCode: "HKG", countryCode: "HK",  cityName: "HONG KONG",     destAirport: "" },
  { airportCode: "LHR", thDomestic: "N", enableFlag: "Y", cityCode: "LON", countryCode: "GB",  cityName: "LONDON",        destAirport: "LGW" },
  { airportCode: "CDG", thDomestic: "N", enableFlag: "Y", cityCode: "PAR", countryCode: "FR",  cityName: "PARIS",         destAirport: "ORY" },
  { airportCode: "LAX", thDomestic: "N", enableFlag: "N", cityCode: "LAX", countryCode: "US",  cityName: "LOS ANGELES",   destAirport: "" },
]

export function filterCityAirports({ keyword = "" }: { keyword?: string }) {
  if (!keyword.trim()) return mockCityAirports
  const kw = keyword.trim().toLowerCase()
  return mockCityAirports.filter(
    (i) =>
      i.airportCode.toLowerCase().includes(kw) ||
      i.cityCode.toLowerCase().includes(kw) ||
      i.cityName.toLowerCase().includes(kw) ||
      i.countryCode.toLowerCase().includes(kw)
  )
}

export function paginateCityAirports<T>(items: T[], currentPage: number, perPage: number) {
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