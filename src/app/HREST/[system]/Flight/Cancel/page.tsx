// Server Component — Cancel Flight list (index.jsp)
import FlightListTable             from "@/components/flight/shared/FlightListTable"
import FlightListSearchFormWrapper from "@/components/flight/shared/FlightListSearchFormWrapper"
import PaginationWrapper           from "@/components/my-trip-history/PaginationWrapper"
import { MOCK_FLIGHT_LIST, MOCK_PAGINATION } from "@/data/mockFlightCancelChange"

export default async function CancelFlightPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ issueMonth?: string; strNo?: string; page?: string }>
}) {
  const { system } = await params
  const sp         = await searchParams

  const currentPage = parseInt(sp.page ?? "1")
  const perPage     = MOCK_PAGINATION.perPage

  // TODO: replace mock ด้วย API call
  let items = MOCK_FLIGHT_LIST
  if (sp.strNo) items = items.filter((i) => i.strNo.includes(sp.strNo!))
  const totalPages  = Math.max(1, Math.ceil(items.length / perPage))
  const pagedItems  = items.slice((currentPage - 1) * perPage, currentPage * perPage)

  const formActionBase = `/HREST/${system}/Flight/Cancel`

  return (
    <main>
      <div id="loading-container" />
      <div className="page-title">
        <div className="container">
          <div><h5><span>Flight</span><span> › </span><span>Cancel Flight</span></h5></div>
        </div>
      </div>
      <div className="container">
        <div className="card-container">
          <div className="change-flight-table">
            <FlightListSearchFormWrapper
              defaultIssueMonth={sp.issueMonth}
              defaultStrNo={sp.strNo}
            />
            <PaginationWrapper
              currentPage={currentPage}
              totalPages={totalPages}
              perPage={perPage}
            />
            <FlightListTable
              items={pagedItems}
              system={system}
              mode="cancel"
              formActionBase={formActionBase}
            />
          </div>
        </div>
      </div>
    </main>
  )
}