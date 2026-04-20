
import { Suspense } from "react"
import CancelFlightListClientWrapper from "@/components/ticket-by-admin/CancelFlight/CancelFlightListClientWrapper"
import {
  MOCK_FLIGHT_LIST,
  MOCK_PAGINATION,
  MOCK_EMPLOYEE,
} from "@/data/mockTicketByAdminFlight"

export default async function TicketByAdminCancelFlightPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ issueMonth?: string; strNo?: string; page?: string; perNo?: string }>
}) {
  const { system } = await params
  const sp         = await searchParams

  const currentPage = parseInt(sp.page ?? "1")
  const perPage     = MOCK_PAGINATION.perPage

  // TODO: replace with API call using sp.perNo / sp.issueMonth / sp.strNo
  let items = MOCK_FLIGHT_LIST
  if (sp.strNo) items = items.filter((i) => i.strNo.includes(sp.strNo!))
  const totalPages = Math.max(1, Math.ceil(items.length / perPage))
  const pagedItems = items.slice((currentPage - 1) * perPage, currentPage * perPage)

  return (
    <Suspense>
      <CancelFlightListClientWrapper
        system={system}
        employee={MOCK_EMPLOYEE}
        items={pagedItems}
        currentPage={currentPage}
        totalPages={totalPages}
        perPage={perPage}
        defaultIssueMonth={sp.issueMonth}
        defaultStrNo={sp.strNo}
      />
    </Suspense>
  )
}