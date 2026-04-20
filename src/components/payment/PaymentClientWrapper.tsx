"use client"

import dynamic from "next/dynamic"
import type { PaymentItem } from "@/data/paymentData"

const PaymentPageClient = dynamic(() => import("@/components/payment/PaymentPageClient"), {
  ssr: false,
})

interface Props {
  initialItems: PaymentItem[]
}

export default function PaymentClientWrapper({ initialItems }: Props) {
  return <PaymentPageClient initialItems={initialItems} />
}