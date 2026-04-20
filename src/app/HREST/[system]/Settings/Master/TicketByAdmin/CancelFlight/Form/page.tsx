
import { Suspense } from "react"
import CancelFlightFormClientWrapper from "@/components/ticket-by-admin/CancelFlight/CancelFlightFormClientWrapper"
import { MOCK_FORM_DATA, MOCK_EMPLOYEE } from "@/data/mockTicketByAdminFlight"

export default async function TicketByAdminCancelFlightFormPage({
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

  // TODO: fetch PNR detail + segments from backend
  const { html, segments } = MOCK_FORM_DATA

  return (
    <Suspense>
      <CancelFlightFormClientWrapper
        system={system}
        pnr={pnr}
        txid={txid}
        perNo={perNo}
        employee={MOCK_EMPLOYEE}
        segments={segments}
        html={html}
        formAction={`/api/HREST/${system}/Settings/Master/TicketByAdmin/CancelFlight`}
      />
    </Suspense>
  )
}