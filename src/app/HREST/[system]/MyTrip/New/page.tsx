// Server Component
import Step1FormWrapper from "@/components/my-trip/step1/Step1FormWrapper"
import { MOCK_STEP1_FLAGS } from "@/data/mockMyTrip"

export default async function MyTripNewPage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params

  // TODO: replace mock ด้วย API call
  const flags = MOCK_STEP1_FLAGS

  return (
    <main>
      <div className="page-title">
        <div className="container">
          <div><h5>My Trip</h5></div>
        </div>
      </div>
      <Step1FormWrapper flags={flags} system={system} />
    </main>
  )
}