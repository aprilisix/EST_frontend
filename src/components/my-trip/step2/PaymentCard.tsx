"use client"

import { useState } from "react"

interface PaymentCardProps {
  system:          string   // "ESTAFF" | "EXSTAFF" | "EXSQUARE"
  jobStatusCode:   string
  canSalaryDeduct: boolean
}

export default function PaymentCard({
  system, jobStatusCode, canSalaryDeduct,
}: PaymentCardProps) {
  const [selected, setSelected] = useState<string>("")

  const showSalary =
    system.toUpperCase() === "ESTAFF" &&
    jobStatusCode.trim().toLowerCase() !== "outstation" &&
    canSalaryDeduct

  return (
    <div className="card-with-header-container my-trip-payment-method">
      <div className="header">
        <span>
          <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.5557 4H4.55566C3.44566 4 2.56566 4.89 2.56566 6L2.55566 18C2.55566 19.11 3.44566 20 4.55566 20H20.5557C21.6657 20 22.5557 19.11 22.5557 18V6C22.5557 4.89 21.6657 4 20.5557 4ZM20.5557 18H4.55566V12H20.5557V18ZM20.5557 8H4.55566V6H20.5557V8Z" fill="white" />
          </svg>
        </span>
        <span>Select Payment</span>
      </div>

      <div className="body">
        <div className="radio-group hilight horizontal">

          {/* Salary deduct — ESTAFF only */}
          {showSalary && (
            <>
              {(["M1", "M2", "M3", "M4"] as const).map((val, i) => (
                <label key={val}>
                  <input
                    type="radio"
                    name="payment_type"
                    value={val}
                    hidden
                    onChange={() => setSelected(val)}
                  />
                  <div className="label">
                    <span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/theme/images/payment-sl-deduc.png" alt="" />
                    </span>
                    <span className="text-center">
                      Salary Deduct<br />{i + 1} Month{i > 0 ? "s" : ""}
                    </span>
                  </div>
                </label>
              ))}
            </>
          )}

          {/* Debit/Credit Card */}
          <label>
            <input
              type="radio"
              name="payment_type"
              value="CC"
              hidden
              onChange={() => setSelected("CC")}
            />
            <div className="label">
              <span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/theme/images/payment-credit-card.png" alt="" />
              </span>
              <span>Debit/Credit Card</span>
            </div>
          </label>

        </div>
      </div>

      {/* Credit card consent — shown ONLY when CC is selected */}
      {selected === "CC" && (
        <div className="credit-card-msg" style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
          <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "15px" }}>
            <input type="checkbox" name="accept-credit-card" />
            <div>
              <p>
                I confirm that I will be liable for the cost and use of tickets purchased via my login
                account on EST. Applicable payment will be charged on my credit card and I will receive
                a PNR and/or ticket number for travel.
              </p>
              <p>
                ข้าพเจ้า/ผู้ใช้บริการ ยินยอมให้บริษัทเรียกเก็บค่าบัตรโดยสารจากบัตรเครดิตที่ออกผ่านระบบ EST
                ซึ่งใช้รหัส-ชื่อผู้ใช้งานของตนเองในการเข้าระบบ เมื่อชำระค่าบัตรโดยสารแล้ว
                ข้าพเจ้า/ผู้ใช้บริการจะได้รับรหัสสำรองที่นั่งและ/หรือหมายเลขบัตรโดยสารสำหรับการเดินทาง
              </p>
              <p>
                เมื่อกด Apply Requisition แล้ว หากต้องการยกเลิกการชำระเงินด้วยบัตรเครดิต
                กรุณากดปุ่ม <strong>Cancel Payment</strong>
              </p>
              <p>
                If cancel payment is required after Apply Requisition is submitted, please click{" "}
                <strong>Cancel Payment</strong> button.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}