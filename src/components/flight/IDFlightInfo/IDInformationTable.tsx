// Server Component — ID Information tables (Cabin C / U / Y / Less than 12HR)
import type { PassengerModel, FlightDataModel, InvDataModel } from "@/data/mockFlightIdInfo"
import { Fragment } from "react"

// ─── Passenger Table ──────────────────────────────────────────────────────────
function PassengerTable({
  passengers,
  headerColor,
  showNumber = true,
}: {
  passengers:  PassengerModel[]
  headerColor: string
  showNumber?: boolean
}) {
  if (passengers.length === 0) return null

  const headerTextColor = headerColor === "#cbcbcb" ? "#000" : "#fff"

  return (
    <div style={{ overflowX: "auto", marginBottom: 8 }}>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          fontSize: 13,
          tableLayout: "auto",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: headerColor, color: headerTextColor }}>
            {showNumber && (
              <th style={thStyle}>No.</th>
            )}
            <th style={{ ...thStyle, minWidth: showNumber ? undefined : 270 }}>
              Last Name
            </th>
            <th style={thStyle}>Sector</th>
            <th style={thStyle}>Cabin</th>
            <th style={thStyle}>Ticket Type</th>
            <th style={thStyle}>YOS (YYMMDD)</th>
            <th style={thStyle}>Flight Status</th>
          </tr>
        </thead>
        <tbody>
          {passengers.map((pax, i) => (
            <tr key={i} style={{ backgroundColor: i % 2 === 0 ? "#fff" : "#fafafa" }}>
              {showNumber && <td style={tdStyle}>{i + 1}</td>}
              <td style={tdStyle}>{pax.lastNameFormatted}</td>
              <td style={tdStyle}>{pax.sector}</td>
              <td style={tdStyle}>{pax.cabin}</td>
              <td style={tdStyle}>{pax.ticketType}</td>
              <td style={tdStyle}>{pax.yos}</td>
              <td style={tdStyle}>{pax.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// ─── Shared cell styles ───────────────────────────────────────────────────────
const thStyle: React.CSSProperties = {
  padding: "8px 10px",
  textAlign: "left",
  fontWeight: 600,
  border: "1px solid rgba(0,0,0,0.15)",
  whiteSpace: "nowrap",
}

const tdStyle: React.CSSProperties = {
  padding: "7px 10px",
  border: "1px solid #ddd",
  whiteSpace: "nowrap",
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function IDInformationTable({
  flightData,
  invData,
}: {
  flightData: FlightDataModel
  invData:    InvDataModel
}) {
  if (!invData.route) return null

  const { passengers, lessThanHR } = flightData

  const cabinC = passengers.filter((p) => p.cabin.toUpperCase() === "C")
  const cabinU = passengers.filter((p) => p.cabin.toUpperCase() === "U")
  const cabinY = passengers.filter((p) => p.cabin.toUpperCase() === "Y")

  const hasAny =
    cabinC.length > 0 ||
    cabinU.length > 0 ||
    cabinY.length > 0 ||
    lessThanHR.length > 0

  return (
    <div className="container" style={{ marginTop: 16 }}>
      <div className="card-with-header-container">
        <div className="header">
          <span>
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none">
              <path
                d="M20.6298 4H4.62979C3.51979 4 2.63979 4.89 2.63979 6L2.62979 18C2.62979 19.11 3.51979 20 4.62979 20H20.6298C21.7398 20 22.6298 19.11 22.6298 18V6C22.6298 4.89 21.7398 4 20.6298 4ZM20.6298 18H4.62979V12H20.6298V18ZM20.6298 8H4.62979V6H20.6298V8Z"
                fill="white"
              />
            </svg>
          </span>
          <span>ID Information</span>
        </div>

        <div className="body">
          {!hasAny ? (
            <div style={{ textAlign: "center" }}>No Data Found</div>
          ) : (
            <>
              {/* Important Note */}
              <div style={{ marginBottom: 16 }}>
                <span style={{ color: "red" }}>
                  <strong>Important Note:</strong>
                  <br />
                  Passenger Name List below is arranged by sequence of boarding priority{" "}
                  <u>except</u> some cases such as booking/listing flight less than 12 hours,
                  downgrade, etc.
                </span>
              </div>

              {/* Cabin C — Business */}
              {cabinC.length > 0 && (
                <PassengerTable passengers={cabinC} headerColor="#341863" />
              )}

              {/* Cabin U — Premium Economy */}
              {cabinU.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <PassengerTable passengers={cabinU} headerColor="#910067" />
                </div>
              )}

              {/* Cabin Y — Economy */}
              {cabinY.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <PassengerTable passengers={cabinY} headerColor="#c90098" />
                </div>
              )}

              {/* Less than 12HR */}
              {lessThanHR.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <p style={{ marginBottom: 6 }}>
                    Passengers book/list flight less than 12 hours.
                  </p>
                  <PassengerTable
                    passengers={lessThanHR}
                    headerColor="#cbcbcb"
                    showNumber={false}
                  />
                </div>
              )}

              {/* Notes */}
              <div style={{ textAlign: "left", marginTop: 16, fontSize: 11 }}>
                <strong>Note :</strong>
                <br />
                * To protect an individual&apos;s personal data according to General Data
                Protection Regulation (GDPR), personal data cannot be displayed.
                <br />
                ** Information shown in ID Flight Info is confidential. Disclosure of the
                confidential information to any third party is against the Company&apos;s
                rules and regulations.
                <br />
                <br />
                <b>Flight Status</b>
                <ul style={{ marginTop: 4, paddingLeft: 20 }}>
                  <li>HK - Segment Confirmed</li>
                  <li>KL - Confirming From waitlist (waiting for update to status HK)</li>
                  <li>HL/RQ - Waitlisted</li>
                  <li>HX - Holding Cancelled</li>
                  <li>SA - Standby if Seat Available</li>
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}