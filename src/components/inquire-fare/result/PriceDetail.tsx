// Server Component
import type { MonetaryDetail } from "@/data/mockInquireFareResult"

function MoneyIcon() {
  return (
    <svg width="16" height="17" viewBox="0 0 16 17" fill="none">
      <g clipPath="url(#money)">
        <path fillRule="evenodd" clipRule="evenodd" d="M11 15.5C12.0609 15.5 13.0783 15.0786 13.8284 14.3284C14.5786 13.5783 15 12.5609 15 11.5C15 10.4391 14.5786 9.42172 13.8284 8.67157C13.0783 7.92143 12.0609 7.5 11 7.5C9.93913 7.5 8.92172 7.92143 8.17157 8.67157C7.42143 9.42172 7 10.4391 7 11.5C7 12.5609 7.42143 13.5783 8.17157 14.3284C8.92172 15.0786 9.93913 15.5 11 15.5ZM16 11.5C16 12.8261 15.4732 14.0979 14.5355 15.0355C13.5979 15.9732 12.3261 16.5 11 16.5C9.67392 16.5 8.40215 15.9732 7.46447 15.0355C6.52678 14.0979 6 12.8261 6 11.5C6 10.1739 6.52678 8.90215 7.46447 7.96447C8.40215 7.02678 9.67392 6.5 11 6.5C12.3261 6.5 13.5979 7.02678 14.5355 7.96447C15.4732 8.90215 16 10.1739 16 11.5Z" fill="#6F5B90" />
        <path d="M9.438 12.444C9.485 13.04 9.956 13.504 10.801 13.56V14H11.176V13.557C12.051 13.496 12.562 13.028 12.562 12.35C12.562 11.732 12.172 11.414 11.472 11.25L11.176 11.18V9.98C11.552 10.023 11.79 10.228 11.847 10.512H12.505C12.458 9.937 11.965 9.488 11.176 9.439V9H10.801V9.45C10.054 9.523 9.546 9.972 9.546 10.608C9.546 11.17 9.924 11.528 10.553 11.674L10.801 11.735V13.007C10.417 12.949 10.162 12.737 10.105 12.444H9.438ZM10.798 11.09C10.429 11.005 10.229 10.83 10.229 10.568C10.229 10.274 10.445 10.054 10.801 9.99V11.09H10.798ZM11.23 11.836C11.679 11.94 11.885 12.108 11.885 12.405C11.885 12.744 11.628 12.976 11.176 13.019V11.824L11.23 11.836Z" fill="#6F5B90" />
        <path d="M1 0.5C0.734784 0.5 0.48043 0.605357 0.292893 0.792893C0.105357 0.98043 0 1.23478 0 1.5V9.5C0 9.76522 0.105357 10.0196 0.292893 10.2071C0.48043 10.3946 0.734784 10.5 1 10.5H5.083C5.141 10.156 5.228 9.822 5.341 9.5H3C3 8.96957 2.78929 8.46086 2.41421 8.08579C2.03914 7.71071 1.53043 7.5 1 7.5V3.5C1.53043 3.5 2.03914 3.28929 2.41421 2.91421C2.78929 2.53914 3 2.03043 3 1.5H13C13 2.03043 13.2107 2.53914 13.5858 2.91421C13.9609 3.28929 14.4696 3.5 15 3.5V7.028C15.38 7.368 15.717 7.756 16 8.182V1.5C16 1.23478 15.8946 0.98043 15.7071 0.792893C15.5196 0.605357 15.2652 0.5 15 0.5H1Z" fill="#6F5B90" />
        <path d="M9.998 5.583L10 5.5C9.99979 5.15559 9.91066 4.81707 9.74121 4.51723C9.57177 4.21738 9.32777 3.96638 9.03284 3.78852C8.73791 3.61066 8.40205 3.51198 8.05778 3.50202C7.71352 3.49207 7.37252 3.57119 7.06781 3.73172C6.7631 3.89225 6.50501 4.12874 6.31853 4.4183C6.13205 4.70786 6.02351 5.04066 6.00341 5.38448C5.98331 5.7283 6.05234 6.07149 6.20381 6.3808C6.35529 6.69011 6.58407 6.95506 6.868 7.15C7.73176 6.32727 8.82176 5.78157 9.998 5.583Z" fill="#6F5B90" />
      </g>
      <defs><clipPath id="money"><rect width="16" height="16" fill="white" transform="translate(0 0.5)" /></clipPath></defs>
    </svg>
  )
}

export default function PriceDetail({
  monetaryDetails,
}: {
  monetaryDetails: MonetaryDetail[]
}) {
  const total = monetaryDetails.find((m) => m.typeQualifier === "XOB")
  const usd   = monetaryDetails.find((m) => m.typeQualifier === "B")
  const thb   = monetaryDetails.find((m) => m.typeQualifier === "E")

  const rateUsed = usd && thb
    ? (parseFloat(thb.amount.replace(/,/g, "")) / parseFloat(usd.amount.replace(/,/g, ""))).toFixed(4)
    : "-"

  return (
    <div className="price-row">
      <div className="left">
        <div className="price-total">
          <div className="label">Total</div>
          <div className="price">THB {total?.amount ?? "-"}</div>
        </div>
      </div>
      <div className="right">
        <div className="price-detail">
          <div className="item">
            <div className="label"><span><MoneyIcon /></span><span>FARE</span></div>
            <div className="price">USD {usd?.amount ?? "-"} / THB {thb?.amount ?? "-"}</div>
          </div>
          <div className="item">
            <div className="label"><span><MoneyIcon /></span><span>TAX</span></div>
            <div className="detail">
              : <a href="#" className="see-all-tax" data-bs-toggle="modal" data-bs-target="#taxModal">
                  See all TAX
                </a>
            </div>
          </div>
          <div className="item">
            <div className="label"><span><MoneyIcon /></span><span>Rate Used</span></div>
            <div className="detail">: 1 USD = {rateUsed} THB</div>
          </div>
        </div>
      </div>
    </div>
  )
}