import LevelClientWrapper from "@/components/level/LevelClientWrapper"
import { mockLevelData, typeOptions } from "@/data/levelData"

const MOCK_IS_SUPER_ADMIN = true

export default function LevelPage() {
  return (
    <LevelClientWrapper
      initialItems={mockLevelData}
      typeOptions={typeOptions}
      isSuperAdmin={MOCK_IS_SUPER_ADMIN}
    />
  )
}