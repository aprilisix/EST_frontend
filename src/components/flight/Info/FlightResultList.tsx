// Server Component — แสดง flight result list
import type { FlightInfoModel } from "@/data/mockFlightInfo"
import { formatSeatList, formatDuration, formatTime } from "@/data/mockFlightInfo"

function PlaneIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <g clipPath="url(#plane-clip)">
        <path d="M10.0203 6.25406L10.6879 6.21198L13.4492 8.45066L11.1202 8.53443L10.0203 6.25406Z" fill="#6F5B90" />
        <path d="M2.3026 7.33172L2.66389 7.31406L4.83451 9.91507L5.06111 10.2109L5.44519 10.1859L20.5475 9.76252C20.6737 9.75597 20.799 9.77351 20.9161 9.8141C21.0333 9.85469 21.1398 9.9175 21.2294 9.99884C21.3191 10.0802 21.39 10.1784 21.438 10.2876C21.4861 10.3969 21.5102 10.515 21.509 10.6349C21.5116 10.7548 21.4884 10.8747 21.4415 10.9876C21.3946 11.1006 21.3246 11.2042 21.2358 11.2924C21.147 11.3807 21.0412 11.4517 20.9245 11.5014C20.8078 11.551 20.6827 11.5782 20.5565 11.5814L14.9644 11.7782L14.6819 11.7958L14.4729 11.9614L7.88043 17.3537L7.23908 17.3133L10.6215 13.174L11.6545 11.9071L9.99948 11.9712L3.6544 12.1894L2.3026 7.33172Z" fill="#6F5B90" />
        <path fillRule="evenodd" clipRule="evenodd" d="M16.4533 14.4521C16.6024 14.1826 16.8558 13.9767 17.1579 13.8796C17.4601 13.7825 17.786 13.8022 18.0642 13.9344C18.3424 14.0665 18.5499 14.3004 18.6412 14.5844C18.7325 14.8684 18.7 15.1793 18.5509 15.4488C18.4019 15.7183 18.1484 15.9242 17.8463 16.0213C17.5442 16.1184 17.2182 16.0987 16.94 15.9665C16.6619 15.8344 16.4543 15.6006 16.363 15.3166C16.2718 15.0325 16.3042 14.7216 16.4533 14.4521Z" fill="#6F5B90" />
      </g>
      <defs><clipPath id="plane-clip"><rect width="24" height="24" fill="white" /></clipPath></defs>
    </svg>
  )
}

function SeatIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M7.59 5.66207C6.81 4.88207 6.81 3.61207 7.59 2.83207C8.37 2.05207 9.64 2.05207 10.42 2.83207C11.2 3.61207 11.2 4.88207 10.42 5.66207C9.63 6.45207 8.37 6.45207 7.59 5.66207ZM6 16.2521V7.25207H4V16.2521C4 19.0121 6.24 21.2521 9 21.2521H15V19.2521H9C7.34 19.2521 6 17.9121 6 16.2521ZM20 20.3221L14.93 15.2521H11.5V11.5721C12.9 12.7221 15.1 13.7321 17 13.7321V11.5721C15.34 11.5921 13.39 10.7021 12.33 9.53207L10.93 7.98207C10.74 7.77207 10.5 7.60207 10.24 7.48207C9.95 7.34207 9.62 7.25207 9.28 7.25207H9.25C8.01 7.25207 7 8.26207 7 9.50207V15.2521C7 16.9121 8.34 18.2521 10 18.2521H15.07L18.57 21.7521L20 20.3221Z" fill="#6F5B90" />
    </svg>
  )
}

// แสดงเที่ยวบินแต่ละรอบ
function FlightResultItem({ flight }: { flight: FlightInfoModel }) {
  const flightNo   = `${flight.marketingCompany}${flight.flightIdentification}`
  const depTime    = formatTime(flight.departureDate, flight.departureTime)
  const arrTime    = formatTime(flight.arrivalDate,   flight.arrivalTime)
  const duration   = formatDuration(flight.flightDetails.legDuration)
  const seatList   = formatSeatList(flight.productClassDetail)

  return (
    <div className="flight-info-result-item">
      <div className="flight-line-container">
        <div className="flight-code">{flightNo}</div>
        <div className="route-line">
          <div className="text">{flight.departureLocation} {depTime}</div>
          <div className="line-group">
            <div className="top">
              <div className="dash" />
              <div className="plane"><PlaneIcon /></div>
              <div className="solid" />
            </div>
            <div className="bottom" id="time-deff">{duration}</div>
          </div>
          <div className="text">{flight.arrivalLocation} {arrTime}</div>
        </div>
      </div>

      <div className="flight-detail-container">
        <div className="seat-section">
          <div className="label">
            <div><SeatIcon /></div>
            <div>
              <strong>Seat Available</strong>
              {/* seat-detail-modal — click handler อยู่ใน SeatDetailModal Client Component */}
              <a href="#" className="seat-detail-modal">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M7.99967 14.6663C4.31767 14.6663 1.33301 11.6817 1.33301 7.99967C1.33301 4.31767 4.31767 1.33301 7.99967 1.33301C11.6817 1.33301 14.6663 4.31767 14.6663 7.99967C14.6663 11.6817 11.6817 14.6663 7.99967 14.6663ZM7.33301 7.33301V11.333H8.66634V7.33301H7.33301ZM7.33301 4.66634V5.99967H8.66634V4.66634H7.33301Z" fill="#351964" />
                </svg>
              </a>
            </div>
          </div>
          <div className="seat-list">{seatList}</div>
        </div>
        <div className="aircraft-section">
          <div><strong>Aircraft Type:</strong></div>
          <div>{flight.flightDetails.typeOfAircraft}</div>
        </div>
      </div>

      {/* seat-detail ซ่อนไว้ — SeatDetailModal จะ copy innerHTML ตอน click */}
      <div className="seat-detail">
        <ul>
          <li>
            <p><strong>Class</strong></p>
            <p>Business = C, D, J, I (Staff = R)</p>
            <p>Premium Economy = U (Staff = E)</p>
            <p>Economy = Y, B, M, H, Q, T, K, S, X, V, W, L (Staff = N)</p>
          </li>
          <li>
            <p><strong>Number of seat available</strong></p>
            <p>9 = 9 or more than 9 seats available</p>
            <p>RL, EL, NL = waitlisted for bookable ticket</p>
          </li>
          <li>
            <p><strong>Please note that number of seat shown is a rough information.</strong></p>
          </li>
        </ul>
      </div>
    </div>
  )
}

// รับ array ของ flights
export default function FlightResultList({ flights }: { flights: FlightInfoModel[] }) {
  if (!flights || flights.length === 0) return null
  return (
    <div className="flight-info-search-result">
      {flights.map((f, i) => (
        <FlightResultItem
          key={`${f.marketingCompany}${f.flightIdentification}-${i}`}
          flight={f}
        />
      ))}
    </div>
  )
}