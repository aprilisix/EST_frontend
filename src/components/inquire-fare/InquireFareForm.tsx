"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import TicketTypeCard from "@/components/inquire-fare/TicketTypeCard"
import PassengerCard from "@/components/inquire-fare/PassengerCard"
import ClassCard from "@/components/inquire-fare/ClassCard"
import SegmentCard from "@/components/inquire-fare/SegmentCard"
import type { AirportModel } from "@/data/mockInquireFare"

declare const toastr: any

export default function InquireFareForm({
    airports,
    system,
}: {
    airports: AirportModel[]
    system: string
}) {
    const router = useRouter()
    const [ticketType, setTicketType] = useState("")
    const [zoneClass, setZoneClass] = useState("")

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const form = e.currentTarget

        // ── Validate ───────────────────────────────────────────────────────
        const selectedTicket  = (form.querySelector("input[name='ticket_type']:checked") as HTMLInputElement)?.value
        const selectedZone    = (form.querySelector("input[name='zone_class']:checked") as HTMLInputElement)?.value
        const selectedClass   = (form.querySelector("input[name='travel_class']:checked") as HTMLInputElement)?.value
        const selectedTripType = (form.querySelector("input[name='trip-type']:checked") as HTMLInputElement)?.value

        if (!selectedTicket) {
            toastr.warning("Please select Ticket Type")
            return
        }
        if (!selectedZone) {
            toastr.warning("Please select Passenger")
            return
        }
        if (!selectedClass) {
            toastr.warning("Please select Class")
            return
        }

        // ── Validate segments ──────────────────────────────────────────────
        if (selectedTripType === "one-way") {
        
            const origin      = (document.getElementById("origin-0") as HTMLSelectElement)?.value
            const destination = (document.getElementById("destination-0") as HTMLSelectElement)?.value

            if (!origin || !destination) {
                toastr.warning("Please select Origin and Destination")
                return
            }
            if (origin === destination) {
                toastr.warning("Origin and Destination cannot be the same")
                return
            }
        } else {

            const originSelects      = document.querySelectorAll<HTMLSelectElement>("select.origin")
            const destinationSelects = document.querySelectorAll<HTMLSelectElement>("select.destination")

            for (let i = 0; i < originSelects.length; i++) {
                const origin      = originSelects[i].value
                const destination = destinationSelects[i].value

                if (!origin || !destination) {
                    toastr.warning(`Please select Origin and Destination for segment ${i + 1}`)
                    return
                }
                if (origin === destination) {
                    toastr.warning(`Segment ${i + 1}: Origin and Destination cannot be the same`)
                    return
                }
            }
        }

        // TODO: ส่ง API call จริงตรงนี้ แล้วค่อย navigate
        router.push(`/HREST/${system}/InquireFare/result`)
    }

    return (
        <form
            onSubmit={handleSubmit}
            // action={`/HREST/${system}/InquireFare`}
            // method="POST"
            onChange={(e) => {
                const target = e.nativeEvent.target as HTMLInputElement
                if (target.name === "ticket_type") {
                    setTicketType(target.value)
                    setZoneClass("")
                }
                if (target.name === "zone_class") {
                    setZoneClass(target.value)
                }
            }}
        >
            <div className="page-title">
                <div className="container">
                    <div><h5>Inquire Fare</h5></div>
                </div>
            </div>

            <div className="container">
                <TicketTypeCard />
                <PassengerCard />
                <ClassCard ticketType={ticketType} zoneClass={zoneClass} />
                <SegmentCard airports={airports} />
            </div>

            <div className="container">
                <div className="button-row justify-content-end">
                    <Link href={`/HREST/${system}/InquireFare`} className="ghost button">Clear</Link>
                    <button type="submit" className="primary button">Inquire</button>
                </div>
            </div>
        </form>
    )
}