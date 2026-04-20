import { R1100Section } from "@/components/ticket-rights/R1100Section"
import { R2100SectionWrapper  } from "@/components/ticket-rights/R2100SectionWrapper"
import { ZEDSection } from "@/components/ticket-rights/ZEDSection"
import { R2100MSPSection } from "@/components/ticket-rights/R2100MSPSection"
import { CompanionSection } from "@/components/ticket-rights/CompanionSection"
import {
  MOCK_YEARS,
  MOCK_R1100,
  MOCK_R2100,
  MOCK_ZED,
  MOCK_COMPANION,
  MOCK_R2100MSP,
  MOCK_IS_UNLIMITED,
} from "@/data/mockTicketRights"

export default async function TicketRightsPage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params
  const isExStaff = system === "EX-Square"

  // TODO: replace mock ด้วย API call เมื่อเชื่อม backend
  const r1100 = MOCK_R1100
  const r2100 = MOCK_R2100
  const zed = MOCK_ZED
  const companion = MOCK_COMPANION
  const r2100msp = MOCK_R2100MSP
  const rightsOfYears = MOCK_YEARS
  const isUnlimited = MOCK_IS_UNLIMITED

  return (
    <main>
      <div className="page-title">
        <div className="container">
          <div>
            <h5>Entitled Tickets</h5>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="card-container">

          {isUnlimited && (
            <p style={{ textAlign: "center", fontSize: 25 }}>
              ZLR1 Unlimited for this Personnel Number
            </p>
          )}

          {/* R1 100% — ทุก system */}
          <R1100Section items={r1100} />

          {/* R2 100% + Companion — E-Staff เท่านั้น */}
          {!isExStaff && (
            <R2100SectionWrapper  r2100={r2100} rightsOfYears={rightsOfYears} />
          )}

          {/* ZED — แสดงเมื่อไม่ unlimited */}
          {!isUnlimited && <ZEDSection items={zed} />}

          {/* R2 100% MSP — EX-Square เท่านั้น */}
          {isExStaff && <R2100MSPSection items={r2100msp} />}

          {/* Companion — E-Staff เท่านั้น */}
          {!isExStaff && <CompanionSection items={companion} />}

        </div>
      </div>
    </main>
  )
}