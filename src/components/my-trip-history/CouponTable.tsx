// Server Component — ตาราง coupon ใน STR Detail
import type {
  StrHistoryTravellerModel,
  StrHistorySegmentModel,
  StrHistoryCouponModel,
  FamilyCodeModel,
  StrHistoryModel,
} from "@/data/mockMyTripHistory"
import { getRightOfYear, combineTicketType } from "@/data/mockMyTripHistory"

function formatThousand(val: string): string {
  const n = parseFloat(val)
  if (isNaN(n)) return val
  return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export default function CouponTable({
  strHistory,
  travellers,
  segments,
  coupons,
  familyCodes,
  baseUrl,
}: {
  strHistory:  StrHistoryModel
  travellers:  StrHistoryTravellerModel[]
  segments:    StrHistorySegmentModel[]
  coupons:     StrHistoryCouponModel[]
  familyCodes: FamilyCodeModel[]
  baseUrl:     string
}) {
  const getFamilyDesc = (code: string) =>
    familyCodes.find((f) => f.code.trim().toLowerCase() === code.trim().toLowerCase())?.desc ?? code

  const isStrActive = strHistory.strStatus === "Y"

  return (
    <div className="my-trip-history-form">
      <div className="table-wrapper">
        <div className="table-container">
          <div className="table-head">
            <div className="container">
              <div className="row custom-column-css">
                <div>Select</div>
                <div>Passenger</div>
                <div>Seq No.</div>
                <div>Name of Passenger</div>
                <div>Right of Year</div>
                <div>Ticket No.</div>
                <div>Sector</div>
                <div>Dep/Arr</div>
                <div>Zone</div>
                <div>R/V</div>
                <div>Refund / Void</div>
                <div>Deduct Zone</div>
                <div>Deduct Right</div>
                <div>Flight No.</div>
                <div>Flight Date</div>
                <div>Ticket Fare (THB)</div>
              </div>
            </div>
          </div>
          {/* Table Body */}
          <div className="table-body">
            <div className="container">
              {coupons.map((coupon, index) => {
                const seg = segments.find((s) => s.txId === coupon.strHistorySegmentTxid)
                const trv = travellers.find((t) => t.txId === coupon.strHistoryTravellerTxid)
                if (!seg || !trv) return null

                // Business Logic
                const isRV        = coupon.couponStatus === "R" || coupon.couponStatus === "V"
                const isRefundReq = trv.strHistoryTravellerRemark === "Y"
                const canSelect   = !isRV && !isRefundReq && isStrActive

                const ticketLabel = combineTicketType(
                  strHistory.ticketType.trim(),
                  strHistory.entitlementClass
                )

                return (
                  <div key={index} className="row custom-column-css">
                    <div>
                      {/* Select (checkbox) */}
                      {canSelect ? (
                        <input
                          type="checkbox"
                          className="ticket-checkbox"
                          id={`action-checkbox-${index}`}
                          name={`action-checkbox-${index}`}
                          data-ticket={trv.ticketNumber}
                          value={trv.ticketNumber}
                        />
                      ) : isRefundReq ? (
                        <p>Refund requested</p>
                      ) : null}
                    </div>
                    <div>{getFamilyDesc(trv.familyCode)}</div>
                    <div>{trv.familySequence}</div>
                    <div>
                      {trv.title} {trv.firstname} {trv.middlename} {trv.lastname}
                    </div>
                    <div>
                      {seg.rightOfYear
                        ? getRightOfYear(seg.rightOfYear, ticketLabel)
                        : ""}
                    </div>
                    {/* Ticket No — clickable, handled by client */}
                    <div
                      className="ticket-number-detail-action"
                      data-ticket={trv.ticketNumber}
                      data-perno={strHistory.perNo}
                      data-baseurl={baseUrl}
                      style={{ textDecoration: "underline", cursor: "pointer" }}
                    >
                      {trv.ticketNumber && trv.ticketNumber !== "null"
                        ? trv.ticketNumber
                        : ""}
                    </div>
                    <div>{seg.boardPoint}-{seg.offPoint}</div>
                    <div>{seg.depArr}</div>
                    <div>{seg.routingZone}</div>
                    <div>{isRV ? coupon.couponStatus : ""}</div>
                    <div>{isRV ? coupon.couponTimestamp : ""}</div>
                    <div>{trv.deductZone}</div>
                    <div>{seg.useRight}</div>
                    <div>{seg.flightNo}</div>
                    <div>{seg.flightDate}</div>
                    <div>{formatThousand(trv.fare)}</div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}