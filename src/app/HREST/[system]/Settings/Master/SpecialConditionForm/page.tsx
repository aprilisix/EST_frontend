import { Suspense } from "react"
import SpecialConditionFormClient from "@/components/special-condition/SpecialConditionFormClient"

export default function SpecialConditionFormPage() {
  return (
    <Suspense>
      <SpecialConditionFormClient />
    </Suspense>
  )
}