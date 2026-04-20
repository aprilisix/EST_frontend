import { Suspense } from "react"
import SpecialConditionClientWrapper from "@/components/special-condition/SpecialConditionClientWrapper"
import SpecialConditionFormClient from "@/components/special-condition/SpecialConditionFormClient"

interface Props {
  searchParams: Promise<{ action?: string; txid?: string }>
}

export default async function SpecialConditionPage({ searchParams }: Props) {
  const { action, txid } = await searchParams
  const isFormPage = action === "add" || action === "update" || action === "view"

  return (
    <Suspense>
      {isFormPage
        ? <SpecialConditionFormClient action={action!} txid={txid} />
        : <SpecialConditionClientWrapper />
      }
    </Suspense>
  )
}