// Server Component — แสดง info grid ด้านบนของ STR Detail
import type { StrHistoryModel } from "@/data/mockMyTripHistory"
import { combineTicketType } from "@/data/mockMyTripHistory"

function InfoItem({ label, value, onClick }: {
  label:    string
  value:    string
  onClick?: string   // data attribute สำหรับ client handler
}) {
  return (
    <div className="item">
      <div className="label">{label}</div>
      {onClick ? (
        <div
          className="value ticket-number-detail-action"
          data-action={onClick}
          style={{ textDecoration: "underline", cursor: "pointer" }}
        >
          {value}
        </div>
      ) : (
        <div className="value">{value}</div>
      )}
    </div>
  )
}

export default function STRInfoPanel({
  str,
  retrievePNR,
}: {
  str:         StrHistoryModel
  retrievePNR: string
}) {
  return (
    <div className="info-list">
      <InfoItem label="STR No."        value={str.strNo} />
      <InfoItem label="Ref STR No."    value={str.refStrNo ?? ""} />
      <InfoItem label="Pers No."       value={str.perNo} />
      <InfoItem label="Function"       value={str.functionName} />
      <InfoItem label="IssueDate"      value={str.requestedDate} />
      <InfoItem label="Type of Ticket" value={combineTicketType(str.ticketType.trim(), str.entitlementClass)} />
      <InfoItem label="Payment Type"   value={str.paymentType} />
      <InfoItem label="Booking Code"   value={str.pnr ?? ""} onClick={retrievePNR} />
      <InfoItem label="Phone No."      value={str.tel} />
      <InfoItem label="Email"          value={str.email} />
      <InfoItem label="Remark"         value={str.strHistoryRemark ?? ""} />
      <InfoItem label="Cancel Date"    value={str.strCancelDate ?? ""} />
    </div>
  )
}