// Server Component — Change Flight Form
import Link from "next/link"
import ChangeFlightFormClientWrapper from "@/components/flight/Change/ChangeFlightFormClientWrapper"
import { MOCK_FORM_DATA } from "@/data/mockFlightCancelChange"

export default async function ChangeFlightFormPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ pnr?: string; txid?: string; perno?: string }>
}) {
  const { system } = await params
  const sp         = await searchParams

  const pnr   = sp.pnr   ?? MOCK_FORM_DATA.pnr
  const txid  = sp.txid  ?? MOCK_FORM_DATA.txId
  const perNo = sp.perno ?? MOCK_FORM_DATA.perNo

  // TODO: fetch จาก backend ด้วย pnr + txid
  // const { html, segments, str, email } = await fetchChangeFlightForm(pnr, txid, perNo)
  const { html, segments } = MOCK_FORM_DATA
  const strStatus        = "" as string  // TODO: จาก str.getStrStatus()
  const email            = ""  // TODO: จาก backend
  const ticketType       = "R2100"  // TODO: จาก str.getTicketType()
  const entitlementClass = "N"      // TODO: จาก str.getEntitlementClass()
  const formAction       = `/api/HREST/${system}/Flight/Change`

  return (
    <main>
      <div id="loading-container" />
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>Flight</span><span> › </span>
              <span>Change Flight</span><span> › </span>
              <span>{pnr}</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          {/* PNR Detail */}
          <div className="flight-detail-raw">
            <div className="title">
              <span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21.009 3.2002H3.2C1.99 3.2002 1.011 4.1902 1.011 5.4002V9.80019C2.221 9.80019 3.2 10.7902 3.2 12.0002C3.2 13.2102 2.221 14.2002 1 14.2002V18.6002C1 19.8102 1.99 20.8002 3.2 20.8002H20.8C22.01 20.8002 23 19.8102 23 18.6002V5.4002C23 4.1902 22.109 3.2002 21.009 3.2002ZM18.303 13.4302L8.557 16.0262L6.731 12.8582L7.754 12.5832L9.14 13.6722L11.769 12.9682L9.129 8.3922L10.669 7.9742L15.08 12.0882L17.764 11.3732C18.325 11.2192 18.908 11.5602 19.062 12.1212C19.205 12.6822 18.875 13.2652 18.303 13.4302Z" fill="#6F5B90" />
                </svg>
              </span>
              <span>{pnr}</span>
            </div>
            <div className="detail">
              {/* strStatus "C" = cancelled → แสดง error */}
              {strStatus === "C" ? (
                <>
                  <h5>Unable to retrieve PNR {pnr},</h5><br />
                  <p>Please contact HR Service Center for your services.</p>
                </>
              ) : (
                <div dangerouslySetInnerHTML={{ __html: html }} />
              )}
            </div>
          </div>
        </div>

        {/* Change Flight Form — Client */}
        <ChangeFlightFormClientWrapper
          system={system}
          pnr={pnr}
          txid={txid}
          perNo={perNo}
          email={email}
          ticketType={ticketType}
          entitlementClass={entitlementClass}
          strStatus={strStatus}
          segments={segments}
          formAction={formAction}
        />

    </div>
    </main>
  )
}