import Link from "next/link"
import ResultSummary from "@/components/inquire-fare/result/ResultSummary"
import { MOCK_RESULT } from "@/data/mockInquireFareResult"

export default async function InquireFareResultPage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params

  // TODO: replace mock ด้วย API call
  const result = MOCK_RESULT

  return (
    <main>
      <div className="page-title">
        <div className="container">
          <div><h5>Inquire Fare</h5></div>
        </div>
      </div>
      <div className="container">
        <ResultSummary data={result} />
        <div className="button-row">
          <Link href={`/HREST/${system}/InquireFare`} className="primary button">
            Back
          </Link>
        </div>
      </div>
    </main>
  )
}