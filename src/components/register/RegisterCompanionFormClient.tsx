"use client"

import { useState, useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import type { TitleModel, RegisterCompanionModel } from "@/data/mockRegisterCompanion"

declare const $:          any
declare const flatpickr:  any
declare const toastr:     any
declare const bootstrap:  any

// ─── Upload Icon ──────────────────────────────────────────────────────────────
function UploadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <g clipPath="url(#upload-clip1)">
        <rect width="16" height="16" fill="white" fillOpacity="0.01" />
        <g clipPath="url(#upload-clip2)">
          <path d="M0.5 9.89894C0.632608 9.89894 0.759785 9.95162 0.853553 10.0454C0.947322 10.1392 1 10.2663 1 10.3989V12.8989C1 13.1642 1.10536 13.4185 1.29289 13.606C1.48043 13.7936 1.73478 13.8989 2 13.8989H14C14.2652 13.8989 14.5196 13.7936 14.7071 13.606C14.8946 13.4185 15 13.1642 15 12.8989V10.3989C15 10.2663 15.0527 10.1392 15.1464 10.0454C15.2402 9.95162 15.3674 9.89894 15.5 9.89894C15.6326 9.89894 15.7598 9.95162 15.8536 10.0454C15.9473 10.1392 16 10.2663 16 10.3989V12.8989C16 13.4294 15.7893 13.9381 15.4142 14.3132C15.0391 14.6882 14.5304 14.8989 14 14.8989H2C1.46957 14.8989 0.960859 14.6882 0.585786 14.3132C0.210714 13.9381 0 13.4294 0 12.8989V10.3989C0 10.2663 0.0526784 10.1392 0.146447 10.0454C0.240215 9.95162 0.367392 9.89894 0.5 9.89894Z" fill="white" />
          <path d="M7.646 1.14494C7.69245 1.09838 7.74762 1.06143 7.80837 1.03623C7.86911 1.01102 7.93423 0.998047 8 0.998047C8.06577 0.998047 8.13089 1.01102 8.19163 1.03623C8.25238 1.06143 8.30755 1.09838 8.354 1.14494L11.354 4.14494C11.4479 4.23883 11.5006 4.36616 11.5006 4.49894C11.5006 4.63172 11.4479 4.75905 11.354 4.85294C11.2601 4.94683 11.1328 4.99957 11 4.99957C10.8672 4.99957 10.7399 4.94683 10.646 4.85294L8.5 2.70594V11.4989C8.5 11.6315 8.44732 11.7587 8.35355 11.8525C8.25979 11.9463 8.13261 11.9989 8 11.9989C7.86739 11.9989 7.74021 11.9463 7.64645 11.8525C7.55268 11.7587 7.5 11.6315 7.5 11.4989V2.70594L5.354 4.85294C5.30751 4.89943 5.25232 4.93631 5.19158 4.96146C5.13084 4.98662 5.06574 4.99957 5 4.99957C4.93426 4.99957 4.86916 4.98662 4.80842 4.96146C4.74768 4.93631 4.69249 4.89943 4.646 4.85294C4.59951 4.80645 4.56264 4.75126 4.53748 4.69052C4.51232 4.62978 4.49937 4.56468 4.49937 4.49894C4.49937 4.4332 4.51232 4.3681 4.53748 4.30736C4.56264 4.24662 4.59951 4.19143 4.646 4.14494L7.646 1.14494Z" fill="white" />
        </g>
      </g>
      <defs>
        <clipPath id="upload-clip1"><rect width="16" height="16" fill="white" /></clipPath>
        <clipPath id="upload-clip2"><rect width="16" height="16" fill="white" /></clipPath>
      </defs>
    </svg>
  )
}

function FileIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <g clipPath="url(#file-clip1)">
        <rect width="14" height="14" fill="white" fillOpacity="0.01" />
        <g clipPath="url(#file-clip2)">
          <path d="M12.25 3.93652V12.249C12.25 12.7132 12.0656 13.1583 11.7374 13.4865C11.4092 13.8146 10.9641 13.999 10.5 13.999H3.5C3.03587 13.999 2.59075 13.8146 2.26256 13.4865C1.93437 13.1583 1.75 12.7132 1.75 12.249V1.74902C1.75 1.28489 1.93437 0.839775 2.26256 0.511587C2.59075 0.183398 3.03587-0.000976562 3.5-0.000976562H8.3125L12.25 3.93652ZM9.625 3.93652C9.2769 3.93652 8.94306 3.79824 8.69692 3.5521C8.45078 3.30596 8.3125 2.97212 8.3125 2.62402V0.874023H3.5C3.26794 0.874023 3.04538 0.966211 2.88128 1.1303C2.71719 1.2944 2.625 1.51696 2.625 1.74902V12.249C2.625 12.4811 2.71719 12.7036 2.88128 12.8677C3.04538 13.0318 3.26794 13.124 3.5 13.124H10.5C10.7321 13.124 10.9546 13.0318 11.1187 12.8677C11.2828 12.7036 11.375 12.4811 11.375 12.249V3.93652H9.625Z" fill="#0D6EFD" />
        </g>
      </g>
      <defs>
        <clipPath id="file-clip1"><rect width="14" height="14" fill="white" /></clipPath>
        <clipPath id="file-clip2"><rect width="14" height="14" fill="white" /></clipPath>
      </defs>
    </svg>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function RegisterCompanionFormClient({
  system,
  formAction,
  titles,
  companion,
  disabled,
  lastCompanionStatus,
  docBaseUrl,
}: {
  system:               string
  formAction:           string
  titles:               TitleModel[]
  companion:            RegisterCompanionModel | null
  disabled:             boolean
  lastCompanionStatus:  string
  docBaseUrl:           string
}) {
  const [mounted,       setMounted]       = useState(false)
  const [confirmOpen,   setConfirmOpen]   = useState(false)
  const [submitted,     setSubmitted]     = useState(false)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => { setMounted(true) }, [])

  // init select2 + flatpickr
  useEffect(() => {
    if (!mounted) return
    if (typeof $ !== "undefined" && $.fn?.select2) {
      $(".select-2").select2({ minimumResultsForSearch: 10 })
      // init consent radio enable/disable
      $("input[name='consent']").on("change", () => {
        $("#btn_submit_consent").prop("disabled", false)
      })
    }
    if (typeof flatpickr !== "undefined") {
      flatpickr(".datepicker", {
        enableTime: false, disableMobile: true,
        dateFormat: "d/m/Y", maxDate: "today",
      })
    }
  }, [mounted])

  const handleSubmit = () => {
    // ปิด confirmImportModal ก่อน
    if (typeof bootstrap !== "undefined") {
      const el = document.getElementById("confirmImportModal")
      if (el) bootstrap.Modal.getInstance(el)?.hide()
    }
    setSubmitted(true)
    // TODO: call API จริงเมื่อ backend พร้อม
    // if (formRef.current) formRef.current.submit()
    if (typeof toastr !== "undefined") toastr.success("Submit success (mock)")
  }

  return (
    <>
      <form
        id="manage_form"
        ref={formRef}
        method="POST"
        action={formAction}
        encType="multipart/form-data"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="register-companion-form">
          <div className="title">ข้อมูลของเพื่อนเดินทาง Companion&apos;s Information</div>

          {/* Description */}
          <div className="desc">
            <p>
              ตามประกาศบริษัท การบินไทย จํากัด (มหาชน) ที่ 016/2566 เรื่อง
              การให้สิทธิบัตรโดยสารเพื่อนเดินทาง (Companion)
              สําหรับพนักงานปัจจุบันที่ไม่มีคู่สมรส (สถานะโสด หม้าย หรือ หย่าร้าง)
              โดยมีหลักเกณฑ์ดังนี้ According to the management Circular No. 016/2023,
              Staff Ticket Benefits for Employee&apos;s Companion. The conditions are as follow:{" "}
              <a href={`${docBaseUrl}/servlet/Document?path=Announcement&filename=20240909100117715120-1.pdf`} target="_blank" rel="noreferrer">
                ประกาศบริษัท เลขที่ 016/2566
              </a>
            </p>
          </div>

          <br /><br />

          {/* Register / Expire Date — แสดงเฉพาะเมื่อมีข้อมูล */}
          {(companion?.approvedTimestamp || companion?.expireDate) && (
            <div>
              <div className="row">
                <div className="col-12 col-md-6">
                  <div className="input-group">
                    <span className="title">
                      Register Date : {companion?.approvedTimestamp ?? ""}
                    </span>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="input-group">
                    <span className="title">
                      Expire Date : {companion?.expireDate ?? ""}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Form fields */}
          <div className="form-group">
            {/* Title */}
            <div className="row">
              <div className="col-12 col-md-12 col-lg-6 col-xl-4">
                <div className="input-group">
                  <label>คำนำหน้าชื่อ</label>
                  <div className="desc">Title</div>
                  <select
                    name="title"
                    className="select-2"
                    required
                    disabled={disabled}
                    defaultValue={companion?.title?.replace(".", "").toUpperCase() ?? ""}
                    suppressHydrationWarning
                  >
                    <option value="" disabled>Select</option>
                    {titles.map((t) => (
                      <option key={t.code} value={t.code}>{t.desc}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Name row */}
            <div className="row">
              <div className="col-12 col-md-12 col-lg-6 col-xl-4">
                <div className="input-group">
                  <label>ชื่อ (ภาษาอังกฤษ)</label>
                  <div className="desc">First name</div>
                  <input type="text" name="firstName" className="input-uppercase string-only"
                    maxLength={100} disabled={disabled} required
                    defaultValue={companion?.firstname ?? ""} />
                </div>
              </div>
              <div className="col-12 col-md-12 col-lg-6 col-xl-4">
                <div className="input-group">
                  <label>ชื่อกลาง (ภาษาอังกฤษ)</label>
                  <div className="desc">Middle name</div>
                  <input type="text" name="middleName" className="input-uppercase string-only"
                    maxLength={100} disabled={disabled}
                    defaultValue={companion?.middlename ?? ""} />
                </div>
              </div>
              <div className="col-12 col-md-12 col-lg-6 col-xl-4">
                <div className="input-group">
                  <label>นามสกุล (ภาษาอังกฤษ)</label>
                  <div className="desc">Last name</div>
                  <input type="text" name="lastName" className="input-uppercase string-only"
                    maxLength={100} disabled={disabled} required
                    defaultValue={companion?.lastname ?? ""} />
                </div>
              </div>
            </div>

            {/* DOB + Email */}
            <div className="row">
              <div className="col-12 col-md-12 col-lg-6 col-xl-6">
                <div className="input-group">
                  <label>วันเกิด</label>
                  <div className="desc">Date of Birth</div>
                  <input type="text" name="dob" className="datepicker" required disabled={disabled}
                    placeholder="Select Date" defaultValue={companion?.dob ?? ""} suppressHydrationWarning />
                </div>
              </div>
              <div className="col-12 col-md-12 col-lg-6 col-xl-6">
                <div className="input-group">
                  <label>อีเมล</label>
                  <div className="desc">Email</div>
                  <input type="text" name="email" maxLength={200} disabled={disabled} required
                    defaultValue={companion?.email ?? ""} />
                </div>
              </div>
            </div>

            {/* ID */}
            <div className="row">
              <div className="col-12 col-md-12 col-lg-12 col-xl-6">
                <div className="input-group">
                  <label>เลขที่บัตรประชาชน</label>
                  <div className="desc">Thai Citizen ID</div>
                  <input type="text" name="citizenId" maxLength={13} disabled={disabled}
                    defaultValue={companion?.citizenId ?? ""} />
                </div>
              </div>
              <div className="col-12 col-md-12 col-lg-12 col-xl-6">
                <div className="input-group">
                  <label>เลขที่หนังสือเดินทาง (ต่างชาติ)</label>
                  <div className="desc">Passport ID (for non-Thai)</div>
                  <input type="text" name="passportId" id="passportId" maxLength={50} disabled={disabled}
                    defaultValue={companion?.passportNo ?? ""} />
                </div>
              </div>
            </div>
          </div>

          {/* Upload */}
          <div className="upload-container">
            <div>
              <p><strong>สำหรับเพื่อนเดินทางชาวไทย</strong></p>
              <p>Upload สำเนาบัตรประชาชนของเพื่อนเดินทาง (พนักงานและเพื่อนเดินทางเซ็นรับรองสำเนาถูกต้อง)</p>
              <p>Please upload a copy of your companion&apos;s citizen ID with signatures from both the companion and the staff.</p>
              <br />
              <p><strong>สำหรับเพื่อนเดินทางชาวต่างชาติ</strong></p>
              <p>Upload สําเนาหน้า Passport ของเพื่อนเดินทาง (พนักงานและเพื่อนเดินทางเซ็นรับรองสําเนาถูกต้อง)</p>
              <p>Please upload a copy of your companion&apos;s passport with signatures from both the companion and the staff.</p>
              <br />
            </div>
            <div className="upload-btn">
              <label>
                <div className="btn" style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <span><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><g clipPath="url(#clip0_2079_14445)"><rect width="16" height="16" fill="white" fillOpacity="0.01" /><g clipPath="url(#clip1_2079_14445)"><path d="M0.5 9.89894C0.632608 9.89894 0.759785 9.95162 0.853553 10.0454C0.947322 10.1392 1 10.2663 1 10.3989V12.8989C1 13.1642 1.10536 13.4185 1.29289 13.606C1.48043 13.7936 1.73478 13.8989 2 13.8989H14C14.2652 13.8989 14.5196 13.7936 14.7071 13.606C14.8946 13.4185 15 13.1642 15 12.8989V10.3989C15 10.2663 15.0527 10.1392 15.1464 10.0454C15.2402 9.95162 15.3674 9.89894 15.5 9.89894C15.6326 9.89894 15.7598 9.95162 15.8536 10.0454C15.9473 10.1392 16 10.2663 16 10.3989V12.8989C16 13.4294 15.7893 13.9381 15.4142 14.3132C15.0391 14.6882 14.5304 14.8989 14 14.8989H2C1.46957 14.8989 0.960859 14.6882 0.585786 14.3132C0.210714 13.9381 0 13.4294 0 12.8989V10.3989C0 10.2663 0.0526784 10.1392 0.146447 10.0454C0.240215 9.95162 0.367392 9.89894 0.5 9.89894Z" fill="white" /><path d="M7.646 1.14494C7.69245 1.09838 7.74762 1.06143 7.80837 1.03623C7.86911 1.01102 7.93423 0.998047 8 0.998047C8.06577 0.998047 8.13089 1.01102 8.19163 1.03623C8.25238 1.06143 8.30755 1.09838 8.354 1.14494L11.354 4.14494C11.4479 4.23883 11.5006 4.36616 11.5006 4.49894C11.5006 4.63172 11.4479 4.75905 11.354 4.85294C11.2601 4.94683 11.1328 4.99957 11 4.99957C10.8672 4.99957 10.7399 4.94683 10.646 4.85294L8.5 2.70594V11.4989C8.5 11.6315 8.44732 11.7587 8.35355 11.8525C8.25979 11.9463 8.13261 11.9989 8 11.9989C7.86739 11.9989 7.74021 11.9463 7.64645 11.8525C7.55268 11.7587 7.5 11.6315 7.5 11.4989V2.70594L5.354 4.85294C5.30751 4.89943 5.25232 4.93631 5.19158 4.96146C5.13084 4.98662 5.06574 4.99957 5 4.99957C4.93426 4.99957 4.86916 4.98662 4.80842 4.96146C4.74768 4.93631 4.69249 4.89943 4.646 4.85294C4.59951 4.80645 4.56264 4.75126 4.53748 4.69052C4.51232 4.62978 4.49937 4.56468 4.49937 4.49894C4.49937 4.4332 4.51232 4.3681 4.53748 4.30736C4.56264 4.24662 4.59951 4.19143 4.646 4.14494L7.646 1.14494Z" fill="white" /></g></g><defs><clipPath id="clip0_2079_14445"><rect width="16" height="16" fill="white" /></clipPath><clipPath id="clip1_2079_14445"><rect width="16" height="16" fill="white" /></clipPath></defs></svg></span> <span>Upload</span>
                </div>
                <input
                  type="file"
                  name="file1"
                  accept=".pdf"
                  disabled={disabled}
                  style={{ marginLeft: 15 }}
                />
              </label>
            </div>
          </div>

          {/* Uploaded file */}
          <div className="uploaded-file-container">
            {companion?.file1 && (
              <ul>
                <li>
                  <a href={`${docBaseUrl}/servlet/Document?path=Companion&filename=${companion.file1}`} target="_blank" rel="noreferrer">
                    <span><FileIcon /></span>
                    <span>{companion.fileLabel1 ?? "File"}</span>
                  </a>
                </li>
              </ul>
            )}
            <div className="file-status">
              <div><strong>File numbers limit : </strong>1</div>
              <div><strong>Single File size limit : </strong>10mb</div>
              <div><strong>Allow file spec : </strong>PDF</div>
            </div>
          </div>

          <div className="error-line">
            <div>*เพื่อนเดินทางต้องอายุครบ 18 ปีบริบูรณ์</div>
          </div>

          {/* Hidden fields */}
          <div className="button-row justify-content-end">
            <input type="hidden" name="txId"                value={companion?.txId ?? ""} />
            <input type="hidden" name="fileLabel1"          value={companion?.fileLabel1 ?? ""} />
            <input type="hidden" name="fileName1"           value={companion?.file1 ?? ""} />
            <input type="hidden" name="action"              value="save" />
            <input type="hidden" name="lastCompanionStatus" value={lastCompanionStatus} />
            {!disabled && !submitted && (
              <button
                type="button"
                className="button primary -button"
                data-bs-toggle="modal"
                data-bs-target="#confirmImportModal"
              >
                Submit
              </button>
            )}
          </div>
        </div>
      </form>

      {/* confirmImportModal */}
      <div className="modal fade modal-container" id="confirmImportModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Confirmation</span></h1>
            </div>
            <div className="modal-body">
              <div className="container">
                <br />
                <p>Please check accuracy before submitting. If submitted, cannot be edited.</p>
              </div>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="ghost button" type="button" data-bs-dismiss="modal">Close</button>
                  <button className="primary button" type="button" onClick={handleSubmit}>Confirm</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* thaiDetailModal */}
      <div className="modal fade modal-container" id="thaiDetailModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Explanation</span></h1>
            </div>
            <div className="modal-body">Thai Modal</div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="primary button" data-bs-dismiss="modal">Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* interDetailModal */}
      <div className="modal fade modal-container" id="interDetailModal" tabIndex={-1} aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title"><span>Explanation</span></h1>
            </div>
            <div className="modal-body">Inter Modal</div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button className="primary button" data-bs-dismiss="modal">Close</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}