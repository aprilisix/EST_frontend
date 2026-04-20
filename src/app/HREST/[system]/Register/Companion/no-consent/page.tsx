// Server Component — NoConsent.jsp
import Link from "next/link"

export default async function RegisterCompanionNoConsentPage({
  params,
}: {
  params: Promise<{ system: string }>
}) {
  const { system } = await params

  return (
    <main>
      <div className="register-companion-no-consent">
        <div className="container">
          <div className="text-center">
            <img src="/images/no-consent.svg" alt="" />
          </div>
          <div className="text-center">
            <h2>ท่านไม่ได้ทำการยินยอม</h2>
          </div>
          <div>
            <p>
              ระบบไม่สามารถลงทะเบียน Companion ได้ เนื่องจากท่านไม่ได้ให้การยินยอม
              เปิดเผยข้อมูลส่วนบุคคล หากต้องการปรับเปลี่ยนความยินยอมกรุณากดปุ่มด้านล่าง
            </p>
          </div>
          <div className="button-row justify-content-center">
            <Link
              href={`/HREST/${system}/Register/Companion?action=force-consent`}
              className="button primary edit-consent"
            >
              Edit Consent
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}