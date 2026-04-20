"use client"

// Business hidden when: ticket=R1100D/R2100 OR zone=ZHZPA/ZLZEI/ZLZEC
export function showBusiness(ticketType: string, zoneClass: string) {
  // ถ้าเป็น ticket แบบ R1 100% หรือ R2 100% ห้าม Business
  if (ticketType === "R1100D" || ticketType === "R2100") return false
  // ถ้าเป็น passenger บางประเภท ห้าม Business
  if (zoneClass === "ZHZPA" || zoneClass === "ZLZEI" || zoneClass === "ZLZEC") return false
  return true
}

export default function ClassCard({
  ticketType,
  zoneClass,
}: {
  ticketType: string
  zoneClass: string
}) {
  const canShowBusiness = showBusiness(ticketType, zoneClass)

  return (
    <div className="card-with-header-container class-sector">
      <div className="header">
        <span>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M5.35 6.13938C4.45 5.49938 4.23 4.25938 4.86 3.34938C5.49 2.44938 6.74 2.22938 7.65 2.85938C8.55 3.49938 8.77 4.73938 8.14 5.64938C7.5 6.54938 6.26 6.76938 5.35 6.13938ZM16 19.4994H8.93C7.45 19.4994 6.19 18.4194 5.97 16.9594L4 7.49938H2L3.99 17.2594C4.37 19.6994 6.47 21.4994 8.94 21.4994H16V19.4994ZM16.23 15.4994H11.35L10.32 11.3994C11.9 12.2894 13.6 12.9394 15.47 12.6194V10.4894C13.84 10.7994 12.03 10.2194 10.78 9.23938L9.14 7.96938C8.91 7.78938 8.65 7.66938 8.38 7.58938C8.06 7.49938 7.72 7.46938 7.39 7.52938H7.37C6.14 7.74938 5.32 8.91938 5.53 10.1394L6.88 16.0594C7.16 17.4794 8.39 18.4994 9.83 18.4994H16.68L20.5 21.4994L22 19.9994L16.23 15.4994Z"
              fill="white" />
          </svg>
        </span>
        <span>Class</span>
      </div>
      <div className="body">
        <div className="radio-group hilight">
          <label>
            <input type="radio" value="N" name="travel_class" hidden />
            <div className="label"><span>Economy</span></div>
          </label>
          {canShowBusiness && (
            <label id="business-travel-option">
              <input type="radio" value="R" name="travel_class" hidden />
              <div className="label"><span>Business</span></div>
            </label>
          )}
        </div>
      </div>
    </div>
  )
}