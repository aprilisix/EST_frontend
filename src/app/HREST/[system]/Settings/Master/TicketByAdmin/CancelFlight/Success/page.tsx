
import Link from "next/link"
import { MOCK_FORM_DATA } from "@/data/mockTicketByAdminFlight"

export default async function TicketByAdminCancelFlightSuccessPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ pnr?: string }>
}) {
  const { system }   = await params
  const { pnr = "" } = await searchParams

  // TODO: fetch success HTML from backend
  const html = MOCK_FORM_DATA.html

  return (
    <main className="master-data-container ticket cancel-flight">
      <div className="flight-edit-result">
        <div className="container">
          <div className="result-card">
            <div className="header">
              <div className="icon">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <rect width="64" height="64" rx="32" fill="#0CBC09" fillOpacity="0.5" />
                  <g clipPath="url(#clip0_cancel_success)">
                    <rect x="8" y="8" width="48" height="48" rx="24" fill="#0CBC09" />
                    <path d="M18 32L28 42L48 22" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                  <defs>
                    <clipPath id="clip0_cancel_success">
                      <rect x="8" y="8" width="48" height="48" rx="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="title">Successfully Canceled</div>
            </div>
            <div className="data-raw" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        </div>
      </div>

      <div className="container">
        <div className="button-row justify-content-center">
          <Link
            href={`/HREST/${system}/Settings/Master/TicketByAdmin/CancelFlight`}
            className="primary button"
          >
            Back
          </Link>
        </div>
      </div>

      {/* Language / policy modal */}
      <div className="modal fade modal-container" id="languageModal" tabIndex={-1} aria-hidden="true">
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
                  <p className="title"><strong>Waitlist Clearance</strong></p>
                  <p>Please note that all waitlisted Booking Code will be cancelled automatically at 25 HRS before flight departure due to waitlist clearance policy.</p>
                  <p>After clearance, rebooking can be done if that flight is still open.</p>
                  <p className="title"><strong>No Show Fee</strong></p>
                  <p>Passengers holding bookable tickets (R1), who do not wish to travel on the listed flight, must notify the travel change or cancellation at least 3 hours in advance. For Domestic Thailand bookable ticket (R1) which the cancellation is not notified or notified less than 3 hours prior to flight departure, a fine of 20% of the normal full fare is to be charged.</p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="primary button" data-bs-dismiss="modal">Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}