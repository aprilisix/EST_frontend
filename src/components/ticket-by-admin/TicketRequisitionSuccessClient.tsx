"use client"
import { useParams } from "next/navigation"
import Link from "next/link"

interface Props {
  pnr: string
  strNo: string
  perNo: string
  tickets: string[]
}

export default function TicketRequisitionSuccessClient({ pnr, strNo, perNo, tickets }: Props) {
  const params = useParams()
  const system = (params?.system as string) ?? "E-Staff"
  const backUrl = `/HREST/${system}/Settings/Master/TicketByAdmin/StrHistory?perno=${perNo}`

  const evenTickets = tickets.filter((_, i) => i % 2 === 0)
  const oddTickets  = tickets.filter((_, i) => i % 2 !== 0)

  return (
    <main>
      <div className="my-trip-result">
        <div className="container">
          <div className="result-card">
            <div className="icon">
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="64" height="64" rx="32" fill="#0CBC09" fillOpacity="0.5" />
                <g clipPath="url(#clip0_success)">
                  <rect x="8" y="8" width="48" height="48" rx="24" fill="#0CBC09" />
                  <path d="M18 32L28 42L48 22" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </g>
                <defs>
                  <clipPath id="clip0_success">
                    <rect x="8" y="8" width="48" height="48" rx="24" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <div className="title">Successfully Issued</div>

            <div className="section">
              <div>
                <p><strong>Booking Code</strong></p>
                <div className="ticket-number-detail-action"
                  style={{ textDecoration: "underline", cursor: "pointer" }}
                  onClick={() => alert(`PNR: ${pnr} — TODO: fetch detail`)}>
                  {pnr}
                </div>
              </div>
              <div>
                <p><strong>STR Number</strong></p>
                <p className="item">{strNo}</p>
              </div>
            </div>

            <div className="section">
              <div>
                <p className="strong">Ticket Number</p>
                {evenTickets.map((t) => (
                  <p key={t} className="ticket-number-detail-action"
                    style={{ textDecoration: "underline", cursor: "pointer" }}
                    onClick={() => alert(`Ticket: ${t} — TODO: fetch detail`)}>
                    {t || "-"}
                  </p>
                ))}
              </div>
              <div>
                <br />
                {oddTickets.map((t) => (
                  <p key={t} className="ticket-number-detail-action"
                    style={{ textDecoration: "underline", cursor: "pointer" }}
                    onClick={() => alert(`Ticket: ${t} — TODO: fetch detail`)}>
                    {t || "-"}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Result detail instructions */}
          <div className="result-detail">
            <p className="title">
              <strong>เพื่อป้องกันถูกปฏิเสธการเดินทาง</strong>
            </p>
            <p>โปรดตรวจสอบผลการขอออกบัตรโดยสารทุกครั้ง กรุณาตรวจสอบความถูกต้องของการสำรองที่นั่งและการออกบัตรโดยสาร ดังนี้</p>
            <ol>
              <li><p><strong>Click Booking Code</strong> เพื่อตรวจสอบว่าระบบทำสำรองที่นั่งในเส้นทางและเที่ยวบินอย่างถูกต้อง</p></li>
              <li><p><strong>Click Link ที่หมายเลขบัตรโดยสาร</strong> เพื่อตรวจสอบว่าระบบออกบัตรโดยสาร สำเร็จอย่างถูกต้อง</p></li>
            </ol>
            <p className="title"><strong>No Show Fee</strong></p>
            <p>บัตรโดยสารเส้นทางบินภายในประเทศที่ได้สํารองที่นั่งไว้แล้ว (Confirmed Space) และไม่ได้แจ้งยกเลิกการเดินทาง จะถูกปรับค่า No Show Fee ในอัตรา 20% ของราคาเต็มของค่าโดยสาร</p>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="button-row justify-content-center">
          <Link href={backUrl} className="primary button">Back</Link>
        </div>
      </div>

      {/* Language Modal (EN version) */}
      <div className="modal fade modal-container" id="languageModal"
        aria-labelledby="languageModal" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-body">
              <div className="container">
                <div className="result-detail">
                  <p className="title">To avoid being denied boarding, please ensure that the information and the status on the tickets are accurate by following these steps:</p>
                  <ol>
                    <li><p><strong>Click Booking Code</strong> to check the reservation accuracy.</p></li>
                    <li><p><strong>Click Link at the Ticket Number</strong> to check the ticket accuracy.</p></li>
                  </ol>
                  <p className="title"><strong>No Show Fee</strong></p>
                  <p>Passengers holding bookable tickets (R1), who do not wish to travel on the listed flight, must notify the travel change or cancellation at least 3 hours in advance.</p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="primary button">Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}