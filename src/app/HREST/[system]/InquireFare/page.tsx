import InquireFareFormWrapper from "@/components/inquire-fare/InquireFareFormWrapper"
import { MOCK_AIRPORT_LIST } from "@/data/mockInquireFare"

export default async function InquireFarePage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params

  // TODO: replace mock ด้วย API call
  const airports = MOCK_AIRPORT_LIST

  return (
    <main>
      <InquireFareFormWrapper airports={airports} system={system} />
    </main>
  )
}