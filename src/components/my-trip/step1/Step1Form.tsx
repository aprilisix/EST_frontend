"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import RoutingCard from "@/components/my-trip/step1/RoutingCard"
import TicketTypeCard from "@/components/my-trip/step1/TicketTypeCard"
import ExplanationModal from "@/components/my-trip/step1/ExplanationModal"
import EmbargoModal from "@/components/my-trip/step1/EmbargoModal"
import type { Step1Flags } from "@/data/mockMyTrip"

declare const toastr: any
declare const bootstrap: any

export default function Step1Form({
  flags,
  system,
}: {
  flags: Step1Flags
  system: string
}) {
  const router = useRouter()

  // modal state
  const [modalLabel,  setModalLabel]  = useState("")
  const [modalDetail, setModalDetail] = useState("")

  const handleDetailClick = (value: string, label: string, detail: string) => {
    setModalLabel(label)
    setModalDetail(detail)
    // show Bootstrap modal
    setTimeout(() => {
      const el = document.getElementById("explanationModal")
      if (el && typeof bootstrap !== "undefined") {
        new bootstrap.Modal(el).show()
      }
    }, 0)
  }

  const handleSubmit = () => {
    const partZone   = (document.querySelector("input[name='part_zone']:checked") as HTMLInputElement)?.value
    const ticketType = (document.querySelector("input[name='ticket_type']:checked") as HTMLInputElement)?.value

    if (!partZone || !ticketType) {
      toastr.warning("Please enter required field")
      return
    }

    // TODO: POST to backend → navigate to step2
    router.push(`/HREST/${system}/MyTrip/New/step2?ticketType=${ticketType}&partZone=${partZone}`)
  }

  return (
    <>
      <form id="manage_form">
        {/* Step indicator */}
        <div className="my-trip-step">
          <div className="container">
            <div className="step">Step (1/2)</div>
            <div className="desc">Select Ticket Type</div>
            <div className="step-line-container">
              <div className="active line"></div>
              <div className="line"></div>
            </div>
          </div>
        </div>

        <div className="container">
          <RoutingCard />
          <TicketTypeCard flags={flags} onDetailClick={handleDetailClick} />
        </div>

        <div className="container">
          <div className="button-row justify-content-end">
            <button id="submit-btn" type="button" className="primary button" onClick={handleSubmit}>
              Next
            </button>
          </div>
        </div>
      </form>

      {/* Modals */}
      <ExplanationModal ticketLabel={modalLabel} detail={modalDetail} />
      {flags.embargo && <EmbargoModal />}
    </>
  )
}