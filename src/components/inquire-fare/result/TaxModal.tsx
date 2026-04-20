"use client"

import type { TaxDetail } from "@/data/mockInquireFareResult"

export default function TaxModal({
  taxDetails,
  totalTax,
}: {
  taxDetails: TaxDetail[]
  totalTax: number
}) {
  return (
    <div className="modal fade modal-container" id="taxModal" tabIndex={-1} aria-hidden="true">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title"><span>Tax Details</span></h1>
          </div>
          <div className="modal-body">
            <div className="light-table-container container">
              <div className="light-table">
                <div className="thead">
                  <div className="row">
                    <div className="col-8">TAX</div>
                    <div className="col-4 text-end">Price</div>
                  </div>
                </div>
                <div className="tbody">
                  {taxDetails.map((tax, i) => (
                    <div className="row" key={i}>
                      <div className="col-8">{tax.countryCode}</div>
                      <div className="col-4 text-end">{tax.rate} THB</div>
                    </div>
                  ))}
                  <div className="row summary">
                    <div className="col-8">
                      Total Government or Airport imposed Taxes/Fees/Charges
                    </div>
                    <div className="col-4 text-end">{totalTax} THB</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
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
  )
}