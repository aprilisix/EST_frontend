import Link from "next/link"
import PrintButtonWrapper from "@/components/flight/Change/PrintButtonWrapper"

export default async function TicketByAdminChangeFlightSuccessPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ pnr?: string; perno?: string }>
}) {
  const { system }               = await params
  const { pnr = "", perno = "" } = await searchParams

  // TODO: fetch html from backend
  const html = "<p>Booking detail HTML from API</p>"

  return (
    <main className="master-data-container ticket cancel-flight">
      <div className="flight-edit-result">
        <div className="container">
          <div className="result-card">
            <div className="header">
              <div className="icon">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <rect width="64" height="64" rx="32" fill="#0CBC09" fillOpacity="0.5" />
                  <g clipPath="url(#clip0_tba_change_success)">
                    <rect x="8" y="8" width="48" height="48" rx="24" fill="#0CBC09" />
                    <path d="M18 32L28 42L48 22" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                  <defs>
                    <clipPath id="clip0_tba_change_success">
                      <rect x="8" y="8" width="48" height="48" rx="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </div>
              <div className="title">Successfully Changed Flight</div>
            </div>

            <div className="data-raw" dangerouslySetInnerHTML={{ __html: html }} />

            {/* Print + Download */}
            <div className="button-container">
              <PrintButtonWrapper />
              <a
                href={`/HREST/${system}/Settings/Master/TicketByAdmin/ChangeFlight?action=downloadPDF&pnr=${pnr}&perno=${perno}`}
                className="button download"
              >
                <span>
                  <svg width="17" height="16" viewBox="0 0 17 16" fill="none">
                    <path fillRule="evenodd" clipRule="evenodd" d="M2.50065 9.33398C2.86884 9.33398 3.16732 9.63246 3.16732 10.0007V12.6673C3.16732 12.8441 3.23756 13.0137 3.36258 13.1387C3.4876 13.2637 3.65717 13.334 3.83398 13.334H13.1673C13.3441 13.334 13.5137 13.2637 13.6387 13.1387C13.7637 13.0137 13.834 12.8441 13.834 12.6673V10.0007C13.834 9.63246 14.1325 9.33398 14.5007 9.33398C14.8688 9.33398 15.1673 9.63246 15.1673 10.0007V12.6673C15.1673 13.1978 14.9566 13.7065 14.5815 14.0815C14.2065 14.4566 13.6978 14.6673 13.1673 14.6673H3.83398C3.30355 14.6673 2.79484 14.4566 2.41977 14.0815C2.0447 13.7065 1.83398 13.1978 1.83398 12.6673V10.0007C1.83398 9.63246 2.13246 9.33398 2.50065 9.33398Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M4.69526 6.19526C4.95561 5.93491 5.37772 5.93491 5.63807 6.19526L8.5 9.05719L11.3619 6.19526C11.6223 5.93491 12.0444 5.93491 12.3047 6.19526C12.5651 6.45561 12.5651 6.87772 12.3047 7.13807L8.9714 10.4714C8.71106 10.7318 8.28894 10.7318 8.0286 10.4714L4.69526 7.13807C4.43491 6.87772 4.43491 6.45561 4.69526 6.19526Z" fill="white" />
                    <path fillRule="evenodd" clipRule="evenodd" d="M8.50065 1.33398C8.86884 1.33398 9.16732 1.63246 9.16732 2.00065V10.0007C9.16732 10.3688 8.86884 10.6673 8.50065 10.6673C8.13246 10.6673 7.83398 10.3688 7.83398 10.0007V2.00065C7.83398 1.63246 8.13246 1.33398 8.50065 1.33398Z" fill="white" />
                  </svg>
                  <span>Download</span>
                </span>
              </a>
            </div>

            <iframe
              style={{ display: "none" }}
              src={`/HREST/${system}/Settings/Master/TicketByAdmin/ChangeFlight?action=printPDF&pnr=${pnr}&perno=${perno}`}
              width="100%"
              height="600px"
            />

            <div className="flight-status">
              <strong>Flight Status:</strong><br />
              HK-Segment Confirmed<br />
              KL - Confirming From waitlist (waiting for update to status HK)<br />
              HL/RQ - Waitlisted<br />
              HX - Holding Cancelled<br />
              SA - Standby if Seat Available
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="button-row justify-content-center">
          <Link
            href={`/HREST/${system}/Settings/Master/TicketByAdmin/ChangeFlight`}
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