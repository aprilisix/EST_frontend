import FlightSearchFormWrapper from "@/components/flight/Info/FlightSearchFormWrapper"
import FlightResultList        from "@/components/flight/Info/FlightResultList"
import SeatDetailModalWrapper  from "@/components/flight/Info/SeatDetailModalWrapper"
import { MOCK_AIRPORTS, MOCK_FLIGHTS } from "@/data/mockFlightInfo"
export default async function FlightPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{
    departure?: string
    arrival?:   string
    date?:      string
  }>
}) {
  const { system } = await params
  const sp         = await searchParams

  // TODO: replace mock ด้วย API call
  // const airports = await fetchAirports()
  const airports = MOCK_AIRPORTS

  // filter mock flights ตาม departure + arrival + date
  // TODO: replace ด้วย API call เมื่อ backend พร้อม
  // const flights = sp.departure && sp.arrival && sp.date
  //   ? await fetchFlights(sp.departure, sp.arrival, sp.date)
  //   : []
  const flights = sp.departure && sp.arrival && sp.date
    ? MOCK_FLIGHTS.filter(
        (f) =>
          f.departureLocation === sp.departure &&
          f.arrivalLocation   === sp.arrival
      )
    : []

  return (
    <main>
      <div id="loading-container" />
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Flight</span>
              <span> › </span>
              <span>Flight Information</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          {/* Search form */}
          <FlightSearchFormWrapper
            airports={airports}
            defaultDeparture={sp.departure}
            defaultArrival={sp.arrival}
            defaultDate={sp.date}
          />

          {/* Results */}
          <FlightResultList flights={flights} />
        </div>
      </div>

      {/* Seat detail modal — Client */}
      <SeatDetailModalWrapper />
    </main>
  )
}