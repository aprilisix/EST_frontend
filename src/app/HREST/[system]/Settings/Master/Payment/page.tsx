import PaymentClientWrapper from "@/components/payment/PaymentClientWrapper"
import { mockPaymentData } from "@/data/paymentData"

export default function PaymentPage() {
  return <PaymentClientWrapper initialItems={mockPaymentData} />
}