// Server Component
import ResultCard        from "@/components/my-trip/result/ResultCard"
import ResultDetail      from "@/components/my-trip/result/ResultDetail"
import ResultModalWrapper from "@/components/my-trip/result/ResultModalWrapper"
import { MOCK_RESULT }   from "@/data/mockMyTripResult"

export default async function MyTripResultPage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params

  // TODO: replace mock ด้วยข้อมูลจาก session / API
  const data             = MOCK_RESULT
  const formActionRedirect = `/HREST/${system}/MyTrip/New`

  return (
    <main>
      <div className="my-trip-result">
        <div className="container">
          <ResultCard
            data={data}
            system={system}
            formActionRedirect={formActionRedirect}
          />
          <ResultDetail />
        </div>
      </div>

      <div className="container">
        <div className="button-row justify-content-center">
          <a href={formActionRedirect} className="primary button">Back</a>
        </div>
      </div>

      {/* Client modals — ผ่าน Wrapper เพื่อหลีกเลี่ยง ssr:false ใน Server Component */}
      <ResultModalWrapper
        baseUrl={data.baseUrl}
        perNo={data.strHistory.perNo}
      />
    </main>
  )
}