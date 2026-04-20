"use client"

import dynamic from "next/dynamic"

const StrHistoryFormClient = dynamic(
  () => import("./StrHistoryFormClient"),
  { ssr: false }
)

export default function StrHistoryFormWrapper(props: any) {
  return <StrHistoryFormClient {...props} />
}