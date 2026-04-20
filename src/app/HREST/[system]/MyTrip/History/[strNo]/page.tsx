// Server Component — STR Detail page
import STRInfoPanel            from "@/components/my-trip-history/STRInfoPanel"
import CouponTable             from "@/components/my-trip-history/CouponTable"
import STRDetailClientWrapper  from "@/components/my-trip-history/STRDetailClientWrapper"
import { MOCK_STR_DETAIL }     from "@/data/mockMyTripHistory"

export default async function STRDetailPage({
  params,
}: {
  params: Promise<{ system: string; strNo: string }>
}) {
  const { system, strNo } = await params

  // TODO: replace mock ด้วย API call
  // const detail = await fetchSTRDetail(strNo)
  const {
    strHistory, travellers, segments, coupons, familyCodes, baseUrl,
  } = MOCK_STR_DETAIL

  const retrievePNR = `${baseUrl}?action=retrievepnr&pnr=${strHistory.pnr}&perno=${strHistory.perNo}`

  return (
    <main className="master-data-container ticket str-mytrip">
      <div id="loading-container" />
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
              <span>My Trip</span>
              <span> › </span>
              <span>History</span>
              <span> › </span>
              <span>STR Detail</span>
            </h5>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card-container">
          {/* Info panel */}
          <STRInfoPanel str={strHistory} retrievePNR={retrievePNR} />

          {/* Coupon table */}
          <CouponTable
            strHistory={strHistory}
            travellers={travellers}
            segments={segments}
            coupons={coupons}
            familyCodes={familyCodes}
            baseUrl={baseUrl}
          />

          {/* Client: buttons + modals */}
          <STRDetailClientWrapper
            system={system}
            strNo={strNo}
            baseUrl={baseUrl}
            perNo={strHistory.perNo}
            retrievePNR={retrievePNR}
          />
        </div>
      </div>
    </main>
  )
}