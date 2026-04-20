
import CompanionClientWrapper from "@/components/companion/CompanionClientWrapper"
import { mockCompanionList } from "@/data/companionData"

export default function CompanionPage() {
  return <CompanionClientWrapper initialItems={mockCompanionList} />
}