// Server Component
import HistoryTable      from "@/components/my-trip-history/HistoryTable"
import SearchFormWrapper from "@/components/my-trip-history/SearchFormWrapper"
import PaginationWrapper from "@/components/my-trip-history/PaginationWrapper"
import {
  MOCK_STR_HISTORY_LIST,
  MOCK_PAGINATION,
} from "@/data/mockMyTripHistory"

export default async function MyTripHistoryPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{
    issueMonth?: string; year?: string
    strNumber?:  string; page?: string; perPage?: string
  }>
}) {
  const { system } = await params
  const sp         = await searchParams

  const currentPage = parseInt(sp.page    ?? "1")
  const perPage     = parseInt(sp.perPage ?? String(MOCK_PAGINATION.perPage))

  // DEBUG — ลบออกเมื่อ fix แล้ว
  console.log("searchParams:", sp)

  // TODO: replace ด้วย API call จริง
  // กรองจาก mock data ตาม searchParams
  let items = MOCK_STR_HISTORY_LIST

  if (sp.issueMonth && sp.issueMonth !== "-1") {
    items = items.filter((item) => {
      // issueDate format "dd/mm/yyyy"
      const parts = item.issueDate.split("/")
      return parts[1] === sp.issueMonth
    })
  }

  if (sp.year && sp.year !== "-1") {
    items = items.filter((item) => {
      const parts = item.issueDate.split("/")
      return parts[2] === sp.year
    })
  }

  if (sp.strNumber) {
    items = items.filter((item) =>
      item.strNo.toLowerCase().includes(sp.strNumber!.toLowerCase())
    )
  }

  const totalPages = Math.max(1, Math.ceil(items.length / perPage))

  // paginate
  const start      = (currentPage - 1) * perPage
  const pagedItems = items.slice(start, start + perPage)

  return (
    <main>
      <div id="loading-container" />
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>My Trip</span>
              <span> › </span>
              <span>History</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          <SearchFormWrapper
            defaultMonth={sp.issueMonth}
            defaultYear={sp.year}
            defaultStrNumber={sp.strNumber}
          />
          <PaginationWrapper
            currentPage={currentPage}
            totalPages={totalPages}
            perPage={perPage}
          />
          <HistoryTable
            items={pagedItems}
            system={system}
            formActionBase={`/HREST/${system}/MyTrip/History`}
          />
        </div>
      </div>
    </main>
  )
}