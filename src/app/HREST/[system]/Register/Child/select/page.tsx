// Server Component — Select Child page (SelectChild.jsp)
import SelectChildClientWrapper from "@/components/register/child/SelectChildClientWrapper"
import { MOCK_ALL_CHILDREN, MOCK_PERNO } from "@/data/mockRegisterChild"

export default async function SelectChildPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ action?: string; perNo?: string; famId?: string }>
}) {
  const { system } = await params
  const sp         = await searchParams

  const action = sp.action ?? "select"
  const perNo  = sp.perNo  ?? MOCK_PERNO
  const famId  = sp.famId  ?? ""

  // TODO: fetch จาก backend
  const children = MOCK_ALL_CHILDREN

  return (
    <main>
      <div className="page-title">
        <div className="container">
          <div><h5>Select Child</h5></div>
        </div>
      </div>

      <SelectChildClientWrapper
        system={system}
        children={children}
        action={action}
        perNo={perNo}
        famId={famId}
      />
    </main>
  )
}