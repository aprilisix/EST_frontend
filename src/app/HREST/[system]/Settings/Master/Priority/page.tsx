import PriorityClientWrapper from "@/components/priority/PriorityClientWrapper"
import { mockPriorityData } from "@/data/priorityData"

const MOCK_IS_SUPER_ADMIN = true

export default function PriorityPage() {
  return (
    <PriorityClientWrapper
      initialItems={mockPriorityData}
      isSuperAdmin={MOCK_IS_SUPER_ADMIN}
    />
  )
}