"use client"

import type { PaymentItem } from "@/data/paymentData"

interface Props {
  items: PaymentItem[]
}

export default function PaymentTableClient({ items }: Props) {
  return (
    <div className="table-wrapper payment-table">
      <div className="table-container">
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>Created Timestamp</div>
              <div>Pers No.</div>
              <div>EP Number</div>
              <div>Result Status</div>
              <div>STR</div>
              <div>PNR</div>
              <div>Ticket Number</div>
              <div>Payment Type</div>
              <div>Channel</div>
              <div>Paid Timestamp</div>
              <div>Amount</div>
              <div>Response Timestamp</div>
              <div>Created by</div>
              <div>Ref ID</div>
              <div>TXID</div>
              <div>Payment Remark</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          {items.length === 0 ? (
            <div className="container">
              <div className="row-12 m-3 fw-bold">
                <div className="text-uppercase">Data Not Found</div>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <div className="container" key={item.txid}>
                <div className="row">
                  <div>{item.createdTimestamp}</div>
                  <div>{item.perNo}</div>
                  <div>{item.epNumber ?? "-"}</div>
                  <div>{item.resultStatus}</div>
                  <div>{item.str ?? "-"}</div>
                  <div>{item.pnr ?? "-"}</div>
                  <div>{item.ticketNumber ?? "-"}</div>
                  <div>{item.paymentType ?? "-"}</div>
                  <div>{item.channel}</div>
                  <div>{item.paidTimestamp ?? "-"}</div>
                  <div>{item.amount}</div>
                  <div>{item.responseTimestamp ?? "-"}</div>
                  <div>{item.createdBy}</div>
                  <div>{item.refId ?? "-"}</div>
                  <div>{item.txId ?? "-"}</div>
                  <div>{item.paymentRemark ?? "-"}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}