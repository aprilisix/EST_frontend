"use client"

import { useRef } from "react"
import { useRouter, useParams } from "next/navigation"
import PassengerCard from "./PassengerCard"
import SegmentCard from "./SegmentCard"
import RoutingCard from "@/components/my-trip/step1/RoutingCard"
import ContactCard from "./ContactCard"
import PaymentCard from "./PaymentCard"
import SeatDetailModal from "./SeatDetailModal"
import {
  PassengerModel, FamilyCodeModel, CityAirport, Step2UserProfile,
} from "@/data/mockMyTripStep2"

declare const toastr: any

interface Step2FormProps {
  formId: string
  actionValue: string
  formAction: string
  partZone: string
  ticketType: string
  passengerJson: string
  passengers: PassengerModel[]
  familyCodes: FamilyCodeModel[]
  airports: CityAirport[]
  rightsOfYears: string[]
  variant: "R" | "Z"
  isHiddenBusinessClass: boolean
  userProfile: Step2UserProfile
  backUrl: string
}

export default function Step2Form({
  formId, actionValue, formAction, partZone, ticketType, passengerJson,
  passengers, familyCodes,
  airports, rightsOfYears, variant, isHiddenBusinessClass,
  userProfile,
  backUrl,
}: Step2FormProps) {
  const formRef = useRef<HTMLFormElement>(null)
  const router = useRouter()
  const params = useParams()
  const system = params?.system as string ?? "ESTAFF"

  function handleSubmit() {
    const form = formRef.current
    if (!form) return

    // ── 1. Passenger ──────────────────────────────────────────────────────────
    const checkedPassengers = form.querySelectorAll<HTMLInputElement>('input[name="passengers"]:checked')
    if (checkedPassengers.length === 0) {
      toastr?.error("Please select at least one passenger")
      return
    }

    // ── 2. Segment — check From / To / Date / flight selected ─────────────────
    const tripType = form.querySelector<HTMLInputElement>('input[name="trip-type"]:checked')?.value ?? "one-way"
    const isReturn = tripType === "round-trip"
    const parts = isReturn ? ["departing", "returning"] : ["oneway-departing"]

    for (const part of parts) {
      const label = part === "returning" ? "Returning" : "Departing"

      // collect all rowIds that exist for this part (id 0,1,2)
      const rowIds: number[] = []
      for (let id = 0; id <= 2; id++) {
        // a row exists if its origin select element is in the DOM
        if (document.getElementById(`${part}-origin-select-${id}`)) rowIds.push(id)
      }

      for (const rowId of rowIds) {
        const origin = (document.getElementById(`${part}-origin-select-${rowId}`) as HTMLSelectElement)?.value
        const dest = (document.getElementById(`${part}-destination-select-${rowId}`) as HTMLSelectElement)?.value
        const date = (document.getElementById(`${part}-picker-${rowId}`) as HTMLInputElement)?.value

        if (!origin) {
          toastr?.error(`Please select Origin (From) for ${label} segment ${rowId + 1}`)
          return
        }
        if (!dest) {
          toastr?.error(`Please select Destination (To) for ${label} segment ${rowId + 1}`)
          return
        }
        if (!date) {
          toastr?.error(`Please select Travel Date for ${label} segment ${rowId + 1}`)
          return
        }

        // check flight selected
        // TODO: uncomment เมื่อ backend พร้อม (ตอนนี้ยังไม่มี flight list จริง)
        // const flightSelected = form.querySelector<HTMLInputElement>(`input[name="${part}-flight-${rowId}"]:checked`)
        // if (!flightSelected) {
        //   toastr?.error(`Please select a flight for ${label} segment ${rowId + 1}`)
        //   return
        // }
      }
    }

    // ── 3. Payment ────────────────────────────────────────────────────────────
    const payment = form.querySelector<HTMLInputElement>('input[name="payment_type"]:checked')
    if (!payment) {
      toastr?.error("Please select a payment method")
      return
    }

    if (payment.value === "CC") {
      const consent = form.querySelector<HTMLInputElement>('input[name="accept-credit-card"]')
      if (!consent?.checked) {
        toastr?.error("Please accept the credit card consent")
        return
      }
    }

    // TODO: uncomment when backend is ready
    // form.submit()

    router.push(`/HREST/${system}/MyTrip/New/result`)
  }

  return (
    <>
      <form id={formId} method="POST" ref={formRef}>
        <input type="hidden" name="action" id="action" value={actionValue} />
        <input type="hidden" name="passengerJson" id="passengerJson" value={passengerJson} />
        <input type="hidden" name="part_zone" id="part_zone" value={partZone} />
        <input type="hidden" name="ticket_type" id="ticket_type" value={ticketType} />
        <input type="hidden" name="type" id="type" />
        <input type="hidden" name="countDeparting" id="count-departing" />
        <input type="hidden" name="countReturning" id="count-returning" />
        <input type="hidden" name="departingId" id="departing-id" />
        <input type="hidden" name="returningId" id="returning-id" />
        <input type="hidden" name="onewayId" id="oneway-id" />
        <input type="hidden" name="minDate" id="min-date" />
        {variant === "Z" && <input type="hidden" name="checkClass" id="check-class" />}

        <RoutingCard partZone={partZone} />

        <PassengerCard
          ticketType={ticketType}
          passengers={passengers}
          familyCodes={familyCodes}
          variant={variant}
        />

        <SegmentCard
          airports={airports}
          rightsOfYears={rightsOfYears}
          partZone={partZone}
          ticketType={ticketType}
          formAction={formAction}
          variant={variant}
          isHiddenBusinessClass={isHiddenBusinessClass}
        />

        <ContactCard profile={userProfile} />

        <PaymentCard
          system={userProfile.system}
          jobStatusCode={userProfile.jobStatusCode}
          canSalaryDeduct={userProfile.canSalaryDeduct}
        />

        <div className="button-row justify-content-end mb-5">
          <a href={backUrl} className="ghost button">Back</a>
          <button
            id="submit-btn"
            type="button"
            className="primary button"
            onClick={handleSubmit}
          >
            Next
          </button>
        </div>
      </form>

      <SeatDetailModal />
    </>
  )
}