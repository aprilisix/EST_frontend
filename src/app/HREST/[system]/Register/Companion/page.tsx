// Server Component — Register Companion (index.jsp)
import RequestProgress                       from "@/components/register/RequestProgress"
import ConsentModal                          from "@/components/register/ConsentModal"
import RegisterCompanionFormClientWrapper    from "@/components/register/RegisterCompanionFormClientWrapper"
import {
  MOCK_TITLES, MOCK_COMPANION, MOCK_COMPANION_LOGS,
  MOCK_CONSENT_RESULT, MOCK_IS_NEW, MOCK_IS_ALLOW_REGISTER,
  MOCK_LAST_COMPANION_STATUS,
  calcDisabled, calcExpireDate,
} from "@/data/mockRegisterCompanion"

export default async function RegisterCompanionPage({
  params,
  searchParams,
}: {
  params:       Promise<{ system: string }>
  searchParams: Promise<{ consentResult?: string }>
}) {
  const { system }       = await params
  const sp               = await searchParams

  // TODO: replace mock ด้วย API call
  const titles              = MOCK_TITLES
  const companion           = MOCK_COMPANION
  const logs                = MOCK_COMPANION_LOGS
  const isNew               = MOCK_IS_NEW
  const isAllowRegister     = MOCK_IS_ALLOW_REGISTER
  const lastCompanionStatus = MOCK_LAST_COMPANION_STATUS

  // consentResult มาจาก searchParams หลัง redirect จาก API
  const consentResult = sp.consentResult ?? MOCK_CONSENT_RESULT
  const showConsent   = !consentResult || consentResult === "" || consentResult === "false"


  if (companion && companion.approvedTimestamp) {
    companion.expireDate = calcExpireDate(companion.approvedTimestamp)
  }
  const disabled   = calcDisabled(companion, isNew, isAllowRegister)
  const formAction = `/api/HREST/${system}/Register/Companion`

  return (
    <>
      <main>
        <div id="loading-container" />
        <div className="register-companion-container">
          <div className="page-title">
            <div className="container">
              <div><h5>Register Companion</h5></div>
              <div>{/* Edit Consent button — commented out ใน JSP ต้นฉบับ */}</div>
            </div>
          </div>

          <div className="container">
            {/* Request Progress */}
            <RequestProgress logs={logs} />

            {/* Companion Form — Client */}
            <RegisterCompanionFormClientWrapper
              system={system}
              formAction={formAction}
              titles={titles}
              companion={companion}
              disabled={disabled}
              lastCompanionStatus={lastCompanionStatus}
              docBaseUrl=""
            />
          </div>
        </div>
      </main>

      {/* Consent Modal — แสดงเมื่อยังไม่ consent */}
      <ConsentModal system={system} show={showConsent} />
    </>
  )
}