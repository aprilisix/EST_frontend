import { Suspense }                    from "react"
import TBAChangeFlightFormWrapper      from "@/components/ticket-by-admin/ChangeFlight/TBAChangeFlightFormWrapper"
import { MOCK_FORM_DATA, MOCK_EMPLOYEE } from "@/data/mockTicketByAdminFlight"

export default async function TicketByAdminChangeFlightFormPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ pnr?: string; txid?: string; perNo?: string }>
}) {
  const { system } = await params
  const sp         = await searchParams

  const pnr   = sp.pnr   ?? MOCK_FORM_DATA.pnr
  const txid  = sp.txid  ?? MOCK_FORM_DATA.txId
  const perNo = sp.perNo ?? MOCK_FORM_DATA.perNo

  // TODO: fetch from backend
  const { html, segments } = MOCK_FORM_DATA
  const strStatus        = ""
  const email            = MOCK_EMPLOYEE.email
  const ticketType       = "R2100"
  const entitlementClass = "N"

  return (
    <Suspense>
      <TBAChangeFlightFormWrapper
        system={system}
        pnr={pnr}
        txid={txid}
        perNo={perNo}
        employee={MOCK_EMPLOYEE}
        html={html}
        segments={segments}
        strStatus={strStatus}
        email={email}
        ticketType={ticketType}
        entitlementClass={entitlementClass}
        formAction={`/api/HREST/${system}/Settings/Master/TicketByAdmin/ChangeFlight`}
      />
    </Suspense>
  )
}