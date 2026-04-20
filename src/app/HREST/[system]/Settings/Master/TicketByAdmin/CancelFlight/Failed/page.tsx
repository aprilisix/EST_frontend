
import Link from "next/link"

export default async function TicketByAdminCancelFlightFailedPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ pnr?: string }>
}) {
  const { system }   = await params
  const { pnr = "" } = await searchParams

  return (
    <main className="master-data-container ticket cancel-flight">
      <div className="flight-edit-result">
        <div className="container">
          <div className="result-card failed">
            <div className="header">
              <div className="icon">
                <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                  <rect width="64" height="64" rx="32" fill="#BC0909" fillOpacity="0.5" />
                  <rect x="8" y="8" width="48" height="48" rx="24" fill="#BC0909" />
                  <path d="M20.6641 20.6641C19.7786 21.5496 19.7786 22.9853 20.6641 23.8708L28.7933 32L20.6641 40.1293C19.7786 41.0147 19.7786 42.4505 20.6641 43.3359C21.5496 44.2214 22.9853 44.2214 23.8708 43.3359L32 35.2066L40.1293 43.3359C41.0147 44.2214 42.4505 44.2214 43.3359 43.3359C44.2214 42.4505 44.2214 41.0147 43.3359 40.1293L35.2066 32L43.3359 23.8708C44.2214 22.9853 44.2214 21.5497 43.3359 20.6642C42.4502 19.7787 41.0147 19.7787 40.1293 20.6642L32 28.7933L23.8708 20.6641C22.9853 19.7786 21.5496 19.7786 20.6641 20.6641Z" fill="white" />
                </svg>
              </div>
              <div className="title">Cancel Flight Failed</div>
              <p>
                <strong>
                  If problem still occurs, please contact HR Service Center <br />
                  Tel. 0-2545-2000 press 2
                </strong>
              </p>
            </div>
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