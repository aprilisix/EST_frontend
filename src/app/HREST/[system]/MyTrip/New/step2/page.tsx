// app/HREST/[system]/MyTrip/New/step2/page.tsx  — SERVER page

import { TicketRightsSummaryR, TicketRightsSummaryZ } from "@/components/my-trip/step2/TicketRightsSummary"
import Step2Form from "@/components/my-trip/step2/Step2Form"
import { MOCK_STEP2_R_DATA, MOCK_STEP2_Z_DATA } from "@/data/mockMyTripStep2"

interface PageProps {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ ticketType?: string; partZone?: string }>
}

export default async function Step2Page({ params, searchParams }: PageProps) {
  const { system }               = await params
  const { ticketType: qt, partZone: qz } = await searchParams

  // ticketType และ partZone มาจาก step1 query params
  const ticketType = qt ?? "R2100"
  const partZone   = qz ?? "I"
  const isZType    = ticketType.startsWith("Z")

  // TODO: replace mock ด้วย API call จริง
  // ใช้ ticketType และ partZone จาก URL override ค่า mock
  const rData = { ...MOCK_STEP2_R_DATA, ticketType, partZone }
  const zData = { ...MOCK_STEP2_Z_DATA, ticketType, partZone }

  const backUrl = `/HREST/${system}/MyTrip/New`

  return (
    <>
      <div className="page-title">
        <div className="container">
          <div><h5>My Trip</h5></div>
        </div>
      </div>

      <div className="my-trip-step">
        <div className="container">
          <div className="step">Step (2/2)</div>
          <div className="desc">Select Ticket Type</div>
          <div className="step-line-container">
            <div className="active line"></div>
            <div className="active line"></div>
          </div>
        </div>
      </div>

      <div className="container my-trip-layout-with-summary">

        {/* LEFT: Ticket Rights Summary */}
        {!isZType ? (
          <TicketRightsSummaryR
            ticketType={ticketType}
            years={rData.years}
            groupedData={rData.groupedData}
            system={rData.userProfile.system}
          />
        ) : (
          <TicketRightsSummaryZ
            ticketType={ticketType}
            R1100={zData.R1100}
            R2100={zData.R2100}
            R2100MSP={zData.R2100MSP}
            ZED={zData.ZED}
            system={zData.userProfile.system}
          />
        )}

        {/* RIGHT: Form section */}
        <div className="form-section">
          {!isZType ? (
            <Step2Form
              formId="manage_step_2r_form"
              actionValue="SaveStep2R"
              formAction={rData.formAction}
              partZone={partZone}
              ticketType={ticketType}
              passengerJson={JSON.stringify({ data: rData.passengerList })}
              passengers={rData.passengerList}
              familyCodes={rData.familyCodes}
              airports={rData.cityAirports}
              rightsOfYears={rData.rightsOfYears}
              variant="R"
              isHiddenBusinessClass={false}
              userProfile={rData.userProfile}
              backUrl={backUrl}
            />
          ) : (
            <Step2Form
              formId="manage_step_2z_form"
              actionValue="SaveStep2Z"
              formAction={zData.formAction}
              partZone={partZone}
              ticketType={ticketType}
              passengerJson={JSON.stringify({ data: zData.passengerList })}
              passengers={zData.passengerList}
              familyCodes={zData.familyCodes}
              airports={zData.cityAirports}
              rightsOfYears={zData.rightsOfYears}
              variant="Z"
              isHiddenBusinessClass={zData.userProfile.isHiddenBusinessClass}
              userProfile={zData.userProfile}
              backUrl={backUrl}
            />
          )}
        </div>

      </div>
    </>
  )
}