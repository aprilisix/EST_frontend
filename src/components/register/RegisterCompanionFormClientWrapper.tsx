"use client"
import dynamic from "next/dynamic"
import type { TitleModel, RegisterCompanionModel } from "@/data/mockRegisterCompanion"

const RegisterCompanionFormClient = dynamic(
  () => import("./RegisterCompanionFormClient"),
  { ssr: false }
)

export default function RegisterCompanionFormClientWrapper(props: {
  system:               string
  formAction:           string
  titles:               TitleModel[]
  companion:            RegisterCompanionModel | null
  disabled:             boolean
  lastCompanionStatus:  string
  docBaseUrl:           string
}) {
  return <RegisterCompanionFormClient {...props} />
}