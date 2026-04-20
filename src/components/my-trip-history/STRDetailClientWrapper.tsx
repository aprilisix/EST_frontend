"use client"
import dynamic from "next/dynamic"

const STRDetailClient = dynamic(() => import("./STRDetailClient"), { ssr: false })

export default function STRDetailClientWrapper({
  system,
  strNo,
  baseUrl,
  perNo,
  retrievePNR,
}: {
  system:      string
  strNo:       string
  baseUrl:     string
  perNo:       string
  retrievePNR: string
}) {
  return (
    <STRDetailClient
      system={system}
      strNo={strNo}
      baseUrl={baseUrl}
      perNo={perNo}
      retrievePNR={retrievePNR}
    />
  )
}