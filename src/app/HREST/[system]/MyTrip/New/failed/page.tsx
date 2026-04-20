import FailedCard            from "@/components/my-trip/failed/FailedCard"
import ResultDetail          from "@/components/my-trip/result/ResultDetail"
import LanguageModalWrapper  from "@/components/my-trip/failed/LanguageModalWrapper"

export default async function MyTripFailedPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ msg?: string }>
}) {
  const { system }   = await params
  const { msg = "" } = await searchParams

  const formActionRedirect = `/HREST/${system}/MyTrip`

  return (
    <main>
      <div className="my-trip-result">
        <div className="container">
          <FailedCard message={msg} />
          <ResultDetail />
        </div>
      </div>

      <div className="container">
        <div className="button-row justify-content-center">
          <a href={formActionRedirect} className="primary button">Back</a>
        </div>
      </div>

      {/* Client modal — ผ่าน Wrapper */}
      <LanguageModalWrapper />
    </main>
  )
}