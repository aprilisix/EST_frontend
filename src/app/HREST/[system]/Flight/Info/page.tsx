// Server Component
import IDFlightSearchFormWrapper from "@/components/flight/IDFlightInfo/IDFlightSearchFormWrapper"
import FlightInfoCards           from "@/components/flight/IDFlightInfo/FlightInfoCards"
import IDInformationTable        from "@/components/flight/IDFlightInfo/IDInformationTable"
import {
  MOCK_FLIGHT_DATA_1, MOCK_INV_DATA_1,
  MOCK_FLIGHT_DATA_2, MOCK_INV_DATA_2,
} from "@/data/mockFlightIdInfo"

export default async function IDFlightInfoPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{
    type?:          string
    flightNumber1?: string
    flightDate1?:   string
    flightNumber2?: string
    flightDate2?:   string
  }>
}) {
  const { system } = await params
  const sp         = await searchParams

  const isRoundtrip   = sp.type === "roundtrip"
  const hasFlightData = !!sp.flightNumber1 && !!sp.flightDate1

  // TODO: replace mock ด้วย API call
  // const { flightData1, invData1 } = hasFlightData
  //   ? await fetchIDFlightInfo(sp.flightNumber1, sp.flightDate1)
  //   : { flightData1: null, invData1: null }
  const flightData1 = hasFlightData ? MOCK_FLIGHT_DATA_1 : null
  const invData1    = hasFlightData ? MOCK_INV_DATA_1    : null

  const flightData2 = hasFlightData && isRoundtrip && sp.flightNumber2
    ? MOCK_FLIGHT_DATA_2 : null
  const invData2    = hasFlightData && isRoundtrip && sp.flightNumber2
    ? MOCK_INV_DATA_2    : null

  return (
    <main className="report-str">
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Flight</span>
              <span> › </span>
              <span>ID Flight Info</span>
            </h5>
          </div>
        </div>
      </div>

      {/* Search Form */}
      <div className="container">
        <IDFlightSearchFormWrapper
          defaultFlightNumber1={sp.flightNumber1}
          defaultFlightDate1={sp.flightDate1}
          defaultFlightNumber2={sp.flightNumber2}
          defaultFlightDate2={sp.flightDate2}
          defaultType={sp.type}
        />
      </div>

      {/* Flight 1 Results */}
      {flightData1 && invData1 && (
        <>
          <br />
          <FlightInfoCards flightData={flightData1} invData={invData1} system={system} />
          {invData1.route && (
            <IDInformationTable flightData={flightData1} invData={invData1} />
          )}
        </>
      )}

      {/* Flight 2 Results — Roundtrip */}
      {flightData2 && invData2 && (
        <>
          <br />
          <FlightInfoCards flightData={flightData2} invData={invData2} system={system} />
          {invData2.route && (
            <IDInformationTable flightData={flightData2} invData={invData2} />
          )}
        </>
      )}
    </main>
  )
}