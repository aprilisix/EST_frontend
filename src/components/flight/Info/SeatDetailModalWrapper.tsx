"use client"
import dynamic from "next/dynamic"

const SeatDetailModal = dynamic(() => import("./SeatDetailModal"), { ssr: false })

export default function SeatDetailModalWrapper() {
  return <SeatDetailModal />
}