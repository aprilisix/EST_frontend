// Server Component
// แสดงข้อมูลผลลัพธ์การค้นหาในรูปแบบตาราง โดยแปลงค่าที่เป็น code ให้เป็น label
import type { DisplayRow } from "@/data/mockInquireFareResult"
import {
  getTicketTypeLabel,
  getZoneClassLabel,
  getTravelClassLabel,
  getBagUnit,
} from "@/data/mockInquireFareResult"

export default function ResultTable({ displays }: { displays: DisplayRow[] }) {
  const bagUnit = getBagUnit()

  return (
    <div className="summary-table-container">
      <table className="summary-table" style={{ width: "100%" }}>
        <thead>
          <tr className="thead">
            <td style={{ width: 200, padding: 10 }}>TICKET TYPE</td>
            <td style={{ width: 200, padding: 10 }}>PASSENGER</td>
            <td style={{ width: 100, padding: 10 }}>CLASS</td>
            <td style={{ width: 100, padding: 10 }}>ROUTING</td>
            <td style={{ width: 100, padding: 10 }}>DATE</td>
            <td style={{ width: 100, padding: 10 }}>FARE BASIS</td>
            <td style={{ width: 100, padding: 10 }}>BAGGAGE</td>
          </tr>
        </thead>
        <tbody>
          {displays.map((row, i) => (
            <tr key={i} className="tbody" style={{ borderBottom: "1px solid #CCC" }}>
              <td style={{ padding: 10 }}>{getTicketTypeLabel(row.ticketType)}</td>
              <td style={{ padding: 10 }}>{getZoneClassLabel(row.zoneClass)}</td>
              <td style={{ padding: 10 }}>{getTravelClassLabel(row.travelClass)}</td>
              <td style={{ padding: 10 }}>{row.boardPoint}-{row.offPoint}</td>
              <td style={{ padding: 10 }}>{row.date}</td>
              <td style={{ padding: 10 }}>{row.fareBasis}</td>
              <td style={{ padding: 10 }}>{row.bag}{bagUnit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}