// Server Component
const TICKET_TYPES = [
  { value: "R1100D", label: "R1 100%" },
  { value: "R2100",  label: "R2 100%" },
  { value: "R2",     label: "ZED Standby (R2)" },
  { value: "R1",     label: "ZED Bookable (R1)" },
]

export default function TicketTypeCard() {
  return (
    <div className="card-with-header-container">
      <div className="header">
        <span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <g clipPath="url(#plane)">
              <path d="M12 20.25L8.25 21.75V18.75L9.75 17.25V14.25L2.25 15.75V12.75L9.75 9V4.5C9.75 3.90326 9.98705 3.33097 10.409 2.90901C10.831 2.48705 11.4033 2.25 12 2.25C12.5967 2.25 13.169 2.48705 13.591 2.90901C14.0129 3.33097 14.25 3.90326 14.25 4.5V9L21.75 12.75V15.75L14.25 14.25V17.25L15.75 18.75V21.75L12 20.25Z"
                stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
            <defs><clipPath id="plane"><rect width="24" height="24" fill="white" /></clipPath></defs>
          </svg>
        </span>
        <span>Ticket Type</span>
      </div>
      <div className="body">
        <div className="radio-group">
          {TICKET_TYPES.map((t) => (
            <label key={t.value}>
              <input type="radio" name="ticket_type" value={t.value} hidden />
              <div className="label"><span>{t.label}</span></div>
            </label>
          ))}
        </div>
      </div>
    </div>
  )
}