"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import type { ThaiTouchModel } from "@/data/mockRegisterChild"

declare const bootstrap: any
declare const toastr:    any

export default function SelectChildClient({
  system,
  children,
  action,
  perNo,
  famId,
}: {
  system:   string
  children: ThaiTouchModel[]
  action:   string   // "select" | "edit"
  perNo:    string
  famId:    string
}) {
  const [checked,    setChecked]    = useState<string[]>([])  
  const [modalItems, setModalItems] = useState<ThaiTouchModel[]>([])
  const [submitted,  setSubmitted]  = useState(false)

  const isEdit    = action === "edit"
  const maxSelect = isEdit ? 1 : 3

  // Submit button disabled logic
  const submitDisabled = isEdit
    ? checked.length !== 1
    : checked.length < 1 || checked.length > 3

  const handleCheck = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const handleSubmit = () => {
    // หา items ที่ checked
    const items = children.filter((c) => checked.includes(c.identification_number))
    setModalItems(items)

    // เปิด modal
    if (typeof bootstrap !== "undefined") {
      const el = document.getElementById("selectedChildModal")
      if (el) {
        document.querySelectorAll(".modal-backdrop").forEach((e) => e.remove())
        const modal = new bootstrap.Modal(el)
        modal.show()
        el.addEventListener("hidden.bs.modal", () => {
          document.querySelectorAll(".modal-backdrop").forEach((e) => e.remove())
        }, { once: true })
      }
    }
  }

  const handleConfirm = () => {
    // TODO: POST ไป backend จริง
    // const formData = new FormData()
    // formData.append("selectedItemsHidden", checked.join(","))
    // ...fetch(...)

    // mock — ปิด modal + toastr
    if (typeof bootstrap !== "undefined") {
      const el = document.getElementById("selectedChildModal")
      if (el) bootstrap.Modal.getInstance(el)?.hide()
    }
    setSubmitted(true)
    if (typeof toastr !== "undefined") toastr.success("Submit success (mock)")
  }

  return (
    <>
      <div className="container select-child-container">
        <div className="card-with-header-container">
          <div className="header">
            <span>Selected Child</span>
          </div>
          <div className="body">
            <div className="light-table-container container">
              <div className="light-table">
                {/* Head */}
                <div className="thead">
                  <div className="row">
                    <div />
                    <div style={{ textAlign: "center" }}>SEQ</div>
                    <div>Name</div>
                    <div style={{ textAlign: "center" }}>Date of Birth</div>
                    <div style={{ textAlign: "center" }}>Age</div>
                  </div>
                </div>

                {/* Body */}
                <div className="tbody">
                  {children.map((obj, i) => (
                    <div key={i} className="row">
                      <div style={{ textAlign: "center" }}>
                        <input
                          type="checkbox"
                          name="selectedItems"
                          data-identification-number={`${obj.identification_number}-${obj.employee_no.trim()}`}
                          value={`${obj.first_name_global} ${obj.last_name_global} ${obj.family_sequence}`}
                          checked={checked.includes(obj.identification_number)}
                          onChange={() => handleCheck(obj.identification_number)}
                        />
                      </div>
                      <div style={{ textAlign: "center" }}>{obj.family_sequence}</div>
                      <div>{obj.first_name_global}&nbsp;{obj.last_name_global}</div>
                      <div style={{ textAlign: "center" }}>{obj.birthdate ?? "-"}</div>
                      <div style={{ textAlign: "center" }}>{obj.AGE}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="container">
              <div className="button-row justify-content-end">
                <Link href={`/HREST/${system}/Register/Child`} className="ghost button">
                  Back
                </Link>
                {!submitted && (
                  <button
                    id="submitBtn"
                    className="primary button"
                    disabled={submitDisabled}
                    onClick={handleSubmit}
                  >
                    Submit
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <div
        className="modal fade modal-container"
        id="selectedChildModal"
        tabIndex={-1}
        aria-labelledby="selectedChildModal"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title" id="selectedChildModal">
                <span>Confirmation</span>
              </h1>
            </div>
            <div className="modal-body">
              <ul>
                {modalItems.map((item, i) => (
                  <li key={i}>
                    <p>
                      <strong>
                        {item.first_name_global}&nbsp;{item.last_name_global}&nbsp;{item.family_sequence}
                      </strong>
                    </p>
                  </li>
                ))}
              </ul>
              <strong>
                <p>After confirmation, selected child cannot be changed until end of calendar year.</p>
                <p>In case less than 3 children selection, the rest cannot be added before 1 year.</p>
              </strong>
            </div>
            <div className="modal-footer">
              <div className="container">
                <div className="button-row justify-content-end">
                  <button type="button" className="ghost button" data-bs-dismiss="modal">
                    Close
                  </button>
                  <button
                    type="button"
                    className="primary button"
                    id="confirmSelectedChildButton"
                    onClick={handleConfirm}
                  >
                    Confirm
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}