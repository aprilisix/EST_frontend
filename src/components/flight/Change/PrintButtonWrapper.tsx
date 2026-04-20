"use client"
import dynamic from "next/dynamic"

const PrintButton = dynamic(() => import("./PrintButton"), { ssr: false })

export default function PrintButtonWrapper() {
  return <PrintButton />
}