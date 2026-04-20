"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

declare const bootstrap: any

export default function ConsentModal({
  system,
  show,
}: {
  system: string
  show:   boolean
}) {
  const router = useRouter()

  // เปิด modal ด้วย Bootstrap JS เมื่อ show=true
  useEffect(() => {
    if (!show) return
    if (typeof bootstrap === "undefined") return
    const el = document.getElementById("companionRegistrationConsent")
    if (!el) return
    const modal = new bootstrap.Modal(el, { backdrop: "static" })
    modal.show()

    // enable submit button เมื่อเลือก radio
    const radios = el.querySelectorAll<HTMLInputElement>("input[name='consent']")
    const btn    = el.querySelector<HTMLButtonElement>("#btn_submit_consent")
    const handler = () => { if (btn) btn.disabled = false }
    radios.forEach((r) => r.addEventListener("change", handler))

    // handle submit
    const submitBtn = btn
    const submitHandler = () => {
      const checked = el.querySelector<HTMLInputElement>("input[name='consent']:checked")
      if (!checked) return

      const destination = checked.value === "true"
        ? `/HREST/${system}/Register/Companion?consentResult=true`
        : `/HREST/${system}/Register/Companion/no-consent`

      // ฟัง event hidden.bs.modal แล้วค่อย navigate — ให้ Bootstrap cleanup เสร็จก่อน
      el.addEventListener("hidden.bs.modal", () => {
        document.querySelectorAll(".modal-backdrop").forEach((e) => e.remove())
        document.body.classList.remove("modal-open")
        document.body.style.removeProperty("overflow")
        document.body.style.removeProperty("padding-right")
        router.push(destination)
      }, { once: true })

      modal.hide()
    }
    submitBtn?.addEventListener("click", submitHandler)

    return () => {
      radios.forEach((r) => r.removeEventListener("change", handler))
      submitBtn?.removeEventListener("click", submitHandler)
    }
  }, [show, system, router])

  if (!show) return null

  return (
    <div
      className="modal fade"
      id="companionRegistrationConsent"
      tabIndex={-1}
      aria-labelledby="companionRegistrationConsent"
      aria-hidden="true"
      data-bs-backdrop="static"
    >
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-body">
            <div className="container">
              <img src="/theme/images/consent-logo.png" alt="" className="logo" />
            </div>
            <div className="detail-container">
              <h3>หนังสือขอความยินยอมในการเก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคลสําหรับสิทธิบัตรโดยสารเพื่อนเดินทาง (Companion)</h3>
              <div>
                <p>บริษัท การบินไทย จำกัด (มหาชน) (&quot;บริษัท&quot;) ปฏิบัติตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 โดยได้ทำการแจ้งรายละเอียดเกี่ยวกับ การเก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคลของท่านไว้ใน หนังสือแจ้งการคุ้มครองข้อมูลส่วนบุคคล (Privacy Notice) ตามหลักเกณฑ์ที่กฎหมายว่าด้วยการคุ้มครองข้อมูลส่วนบุคคลกำหนดให้ท่านทราบใน{" "}
                  <a href="https://www.thaiairways.com/th_TH/terms_of_use/index.page" target="_blank" rel="noreferrer">https://www.thaiairways.com/th_TH/terms_of_use/index.page</a>
                </p>
                <p>ขอให้ท่านพิจารณารายละเอียดที่กำหนดไว้ในหนังสือแจ้งการคุ้มครองข้อมูลส่วนบุคคล (Privacy Notice) และ หนังสือฉบับนี้ให้เข้าใจถึงวัตถุประสงค์ ตลอดจนการดำเนินการเกี่ยวกับข้อมูลส่วนบุคคลของท่าน ก่อนที่ท่านจะพิจารณาให้ความยินยอมต่อไป</p>
                <p>ทั้งนี้ บริษัท ขอยืนยันว่าได้กำหนดมาตรการรักษาความปลอดภัยของข้อมูลส่วนบุคคล ทั้งที่อยู่ในรูปแบบเอกสาร และรูปแบบอิเล็กทรอนิกส์ เพื่อป้องกันการสูญหาย เข้าถึง ใช้ เปลี่ยนแปลง แก้ไข หรือเปิดเผยข้อมูลส่วนบุคคล โดยไม่มีสิทธิหรือโดยไม่ชอบด้วยกฎหมาย</p>
                <p>จึงเรียนมาเพื่อขอความยินยอมตามที่กล่าวมาข้างต้น<br />บริษัท การบินไทย จํากัด (มหาชน)</p>
                <p>ในการเก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคลของพนักงาน บริษัท ดำเนินการโดยอาศัยฐานกฎหมายเพื่อการปฏิบัติตามสัญญาจ้างระหว่าง บริษัทกับพนักงาน ซึ่งจะมีการเก็บข้อมูล อันประกอบด้วย ชื่อ-นามสกุล เพศ วันเดือนปีเกิด รายละเอียดติดต่อ เลขประจำตัวประชาชนหรือเลขที่หนังสือเดินทาง และหมายเลขประจำตัวพนักงาน สำหรับในกรณีข้อมูลเพื่อนเดินทาง บริษัท อาศัยฐานกฎหมายฐานความยินยอมในการเก็บ รวบรวม ใช้ และเปิดเผยข้อมูล ซึ่งจะมีการเก็บข้อมูลอันประกอบด้วย ชื่อ-นามสกุล เพศ วัน เดือนปีเกิด รายละเอียดติดต่อ เลขประจำตัวประชาชนหรือเลขที่หนังสือเดินทาง</p>
                <p>ข้าพเจ้าผู้ประสงค์จะขอใช้สิทธิบัตรโดยสารเพื่อนเดินทาง (ในกรณีที่เจ้าของข้อมูลซึ่งเป็นเพื่อนเดินทางดำเนินการ เอง) หรือผู้แทน ผู้ได้รับมอบอำนาจจากเจ้าของข้อมูล (ในกรณีที่พนักงานดำเนินการแทน) ขอให้ค่ายืนยัน ในฐานะเจ้าของหรือผู้แทนของเจ้าของข้อมูลส่วนบุคคลว่าข้าพเจ้าได้รับทราบเงื่อนไขตามหนังสือแจ้งการคุ้มครองข้อมูลส่วนบุคคลของบริษัท รวมถึงเงื่อนไขการรับสิทธิบัตรโดยสารเพื่อนเดินทาง (Companion) ข้างต้น และขอแสดง ความยินยอมในการให้ข้อมูล</p>
                <p>For the Collection, Use and Disclosure of Personal Data<br />For the Purpose of Companion Ticket</p>
                <p>Thai Airways International Public Company Limited (&quot;THAI&quot;) complies with the Personal Data Protection Act B.E.2562 and has informed the details of the collection, use and disclosure of your personal data in the Privacy Notice as prescribed by the Data Protection Act at;{" "}
                  <a href="https://www.thaiairways.com/en_TH/terms_of_use/privacy_policy.page" target="_blank" rel="noreferrer">https://www.thaiairways.com/en_TH/terms_of_use/privacy_policy.page</a>
                </p>
                <p>Please study the purpose and the process for handling of your personal data described in the Privacy Notice and this consent form before giving a consent.</p>
                <p>THAI hereby confirms to you that we have taken security measures to protect your personal data, collected both in paper and electronic forms, from the loss and unlawful access, use, modification or disclosure.</p>
                <p>We request your consent accordingly.<br />Thai Airways International Public Company Limited.</p>
                <p>For the collection use and disclosure of personal data about the employee, which data shall consist of name, surname, gender, date of birth, contact details, citizen ID number (or passport number) and personnel number, THAI relies on the employment contract as the lawful basis for processing.</p>
                <p>For a companion, the personal data about her/him shall consist of name, surname, date of birth and citizen ID number (or passport number), and THAI relies on the consent as the lawful basis for processing.</p>
                <p>I, who intend to obtain the Companion Tickets (In case the data owner exercises his/her own right) or the lawful representative or the assignee of the data owner (In case an employee performs as a lawful agent of the data owner of his/her companion), hereby give my confirmation as the owner or the representative or the assignee of the personal data owner, that I have acknowledged the details of the Privacy Notice including{" "}
                  <a href="#">the conditions for obtaining the Companion Tickets of THAI</a> and agree to give my consent for the purpose as described above.
                </p>
              </div>
            </div>

            {/* radio + submit — ไม่มี form POST จริง ใช้ useEffect handle */}
            <div className="container">
              <div className="radio-group">
                <label>
                  <input type="radio" name="consent" value="true" id="consentCompanion_true" />
                  <span>ยินยอม / Accept</span>
                </label>
                <label>
                  <input type="radio" name="consent" value="false" id="consentCompanion_false" />
                  <span>ไม่ยินยอม / Decline</span>
                </label>
              </div>
              <div className="button-row">
                <button
                  id="btn_submit_consent"
                  className="primary button submit-button"
                  disabled
                >
                  Submit
                </button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}