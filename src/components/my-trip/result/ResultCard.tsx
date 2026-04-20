// Server Component
import type { MyTripResultData } from "@/data/mockMyTripResult"

export default function ResultCard({
  data,
  system,
  formActionRedirect,
}: {
  data:               MyTripResultData
  system:             string
  formActionRedirect: string
}) {
  const { strHistory, travellers } = data

  // แยก ticket เป็น 2 column
  const even = travellers.filter((_, i) => i % 2 === 0)
  const odd  = travellers.filter((_, i) => i % 2 !== 0)

  return (
    <div className="result-card">
      {/* Icon */}
      <div className="icon">
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
          <rect width="64" height="64" rx="32" fill="#0CBC09" fillOpacity="0.5" />
          <g clipPath="url(#clip-result)">
            <rect x="8" y="8" width="48" height="48" rx="24" fill="#0CBC09" />
            <path d="M18 32L28 42L48 22" stroke="white"
              strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <defs>
            <clipPath id="clip-result">
              <rect x="8" y="8" width="48" height="48" rx="24" fill="white" />
            </clipPath>
          </defs>
        </svg>
      </div>

      <div className="title">Successfully Issued</div>

      {/* Booking code + STR */}
      <div className="section">
        <div>
          <p><strong>Booking Code</strong></p>
          <div
            className="ticket-number-detail-action"
            style={{ textDecoration: "underline", cursor: "pointer" }}
            data-pnr={strHistory.pnr.trim()}
            data-perno={strHistory.perNo.trim()}
            id="booking-code-btn"
          >
            {strHistory.pnr}
          </div>
        </div>
        <div>
          <p><strong>STR Number</strong></p>
          <p className="item">{strHistory.strNo}</p>
        </div>
      </div>

      {/* Ticket numbers — 2 column */}
      <div className="section">
        <div>
          <p className="strong">Ticket Number</p>
          {even.map((t) => (
            <p
              key={t.ticketNumber}
              className="ticket-number-detail-action"
              style={{ textDecoration: "underline", cursor: "pointer" }}
              data-ticket={t.ticketNumber}
              data-perno={strHistory.perNo}
            >
              {t.ticketNumber || "-"}
            </p>
          ))}
        </div>
        <div>
          <br />
          {odd.map((t) => (
            <p
              key={t.ticketNumber}
              className="ticket-number-detail-action"
              style={{ textDecoration: "underline", cursor: "pointer" }}
              data-ticket={t.ticketNumber}
              data-perno={strHistory.perNo}
            >
              {t.ticketNumber || "-"}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}