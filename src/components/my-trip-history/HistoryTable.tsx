// Server Component
import Link from "next/link"
import type { StrHistoryModel } from "@/data/mockMyTripHistory"
import { getStrStatusLabel, combineTicketType, getRightOfYear } from "@/data/mockMyTripHistory"

export default function HistoryTable({
  items,
  system,
  formActionBase,
}: {
  items:          StrHistoryModel[]
  system:         string
  formActionBase: string
}) {
  return (
    <div className="my-trip-history">
      <div className="table-wrapper">
        <div className="table-container">
          <div className="table-head">
            <div className="container">
              <div className="row custom-column-css text-center">
                <div>Right Of Year</div>
                <div>STR Number</div>
                <div>Sector</div>
                <div>Issue Date</div>
                <div>Types of Tickets</div>
                <div>Refund/Void</div>
                <div>STR Status</div>
              </div>
            </div>
          </div>
          <div className="table-body">
            <div className="container">
              {!items || items.length === 0 ? (
                <div style={{ padding: 24, textAlign: "center", color: "#888" }}>
                  No records found
                </div>
              ) : (
                items.map((obj) => (
                  <Link
                    key={obj.strNo}
                    href={`/HREST/${system}/MyTrip/History/${obj.strNo}`}
                    className="row custom-column-css text-center"
                  >
                    {/* แปลงสิทธิ์ */}
                    <div>
                      <span>{getRightOfYear(obj.rightOfYear, obj.ticketType.trim())}</span>
                    </div>
                    <div><span>{obj.strNo}</span></div>
                    <div>
                      {obj.strHistorySegmentModels.map((seg, i) => (
                        <span key={i}>{seg.boardPoint}-{seg.offPoint} </span>
                      ))}
                    </div>
                    <div><span>{obj.issueDate}</span></div>
                    {/* รวมประเภทตั๋ว */}
                    <div>
                      <span>{combineTicketType(obj.ticketType.trim(), obj.entitlementClass)}</span>
                    </div>
                    <div><span>{obj.rv}</span></div>
                    {/* แปลง status */}
                    <div>
                      <span>{getStrStatusLabel(obj.strStatus ?? "-")}</span>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}