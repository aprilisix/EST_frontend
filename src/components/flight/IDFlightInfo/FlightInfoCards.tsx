// Server Component — Flight Info + Aircraft Config (2 cards side by side)
import type { FlightDataModel, InvDataModel } from "@/data/mockFlightIdInfo"
import { getFlightTimeDisplay } from "@/data/mockFlightIdInfo"

// icon
function CalendarIcon() {
  return (
    <svg width="25" height="24" viewBox="0 0 25 24" fill="none">
      <path d="M20.6298 4H4.62979C3.51979 4 2.63979 4.89 2.63979 6L2.62979 18C2.62979 19.11 3.51979 20 4.62979 20H20.6298C21.7398 20 22.6298 19.11 22.6298 18V6C22.6298 4.89 21.7398 4 20.6298 4ZM20.6298 18H4.62979V12H20.6298V18ZM20.6298 8H4.62979V6H20.6298V8Z" fill="white" />
    </svg>
  )
}

function FlightInfoCard({ flightData, invData }: { flightData: FlightDataModel; invData: InvDataModel }) {
  const timeDisplay = getFlightTimeDisplay(flightData.passengers, invData) // แสดงเวลาบินแบบ formatted
  const notFound    = !invData.route

  return (
    <div className="card-with-header-container">
      <div className="header">
        <span><CalendarIcon /></span>
        <span>Flight Information</span>
      </div>
      <div className="body">
        {notFound ? (
          <div style={{ textAlign: "center" }}>Flight {flightData.flightNumber} not found</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table width="100%" style={{ whiteSpace: "nowrap" }}>
              <tbody>
                <tr>
                  <td style={{ width: 100 }}><strong>Flight</strong></td>
                  <td style={{ width: 100 }}>{flightData.flightNumber}</td>
                  <td style={{ width: 100 }}>{flightData.departureDate}</td>
                  <td style={{ width: 100 }}>{timeDisplay}</td>
                </tr>
                <tr>
                  <td><strong>Sector</strong></td>
                  <td>{invData.route}</td>
                  <td><b>A/C</b> {invData.aircraftType}</td>
                  <td>&nbsp;</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

function AircraftConfigCard({
  flightData,
  invData,
  system,
}: {
  flightData: FlightDataModel
  invData:    InvDataModel
  system:     string
}) {
  const notFound = !invData.route
  const isEstaff = system.toLowerCase() === "e-staff"
  const isExstaff = system.toLowerCase() === "ex-staff"
  const title     = isExstaff ? "Aircraft Configuration" : "Flight Availability"

  const hasF = invData.cabins.some((c) => c.cabinCode === "F")
  const hasU = invData.cabins.some((c) => c.cabinCode === "U")

  const getCabin = (code: string) => invData.cabins.find((c) => c.cabinCode === code)

  return (
    <div className="card-with-header-container">
      <div className="header">
        <span><CalendarIcon /></span>
        <span>{title}</span>
      </div>
      <div className="body">
        {notFound ? (
          <div style={{ textAlign: "center" }}>Flight {flightData.flightNumber} not found</div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table width="100%" style={{ whiteSpace: "nowrap" }}>
              <tbody>
                {/* A/C Config row */}
                <tr>
                  <td style={{ width: 150 }}><strong>A/C Config</strong></td>
                  {hasF && <td style={{ width: 100 }}>F : {getCabin("F")?.cabinCapacity}</td>}
                  <td style={{ width: 100 }}>C : {getCabin("C")?.cabinCapacity}</td>
                  {hasU && <td style={{ width: 100 }}>U : {getCabin("U")?.cabinCapacity}</td>}
                  <td style={{ width: 100 }}>Y : {getCabin("Y")?.cabinCapacity}</td>
                  {!hasF && <td style={{ width: 100 }}>&nbsp;</td>}
                  {!hasU && <td style={{ width: 100 }}>&nbsp;</td>}
                </tr>

                {/* Seat Available row — E-Staff only */}
                {isEstaff ? (
                  <tr>
                    <td><strong>Seat Available</strong></td>
                    {hasF && <td>&nbsp;</td>}
                    <td>C : {getCabin("C")?.netAvailability}</td>
                    {hasU && <td>U : {getCabin("U")?.netAvailability}</td>}
                    <td>Y : {getCabin("Y")?.netAvailability}</td>
                    {!hasF && <td>&nbsp;</td>}
                    {!hasU && <td>&nbsp;</td>}
                  </tr>
                ) : (
                  <tr><td colSpan={5}>&nbsp;</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── Exported combined layout ─────────────────────────────────────────────────
export default function FlightInfoCards({
  flightData,
  invData,
  system,
}: {
  flightData: FlightDataModel
  invData:    InvDataModel
  system:     string
}) {
  return (
    <div className="container">
      <div className="row">
        <div className="col-12 col-lg-6">
          <FlightInfoCard flightData={flightData} invData={invData} />
        </div>
        <div className="col-12 col-lg-6 mt-3 mt-lg-0">
          <AircraftConfigCard flightData={flightData} invData={invData} system={system} />
        </div>
      </div>
    </div>
  )
}