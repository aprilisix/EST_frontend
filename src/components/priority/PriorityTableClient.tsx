"use client"

import type { PriorityInfoItem } from "@/data/priorityData"

interface Props {
  items: PriorityInfoItem[]
}

export default function PriorityTableClient({ items }: Props) {
  return (
    <div className="table-wrapper">
      <div className="table-container">
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>Type</div>
              <div>Fare Basis</div>
              <div>Level</div>
              <div>RBD</div>
              <div>Class</div>
              <div>OP</div>
              <div>OPI</div>
              <div>RP</div>
              <div>RC</div>
            </div>
          </div>
        </div>
        <div className="table-body">
          <div className="container">
            {items.length === 0 ? (
              <div
                className="row"
                style={{ justifyContent: "center", padding: "24px 0", color: "#6c757d" }}
              >
                No data found
              </div>
            ) : (
              items.map((item) => (
                <div className="row" key={item.txid}>
                  <div>{item.systemName}</div>
                  <div>{item.fareBasisCode}</div>
                  <div>{item.empLevel}</div>
                  <div>{item.rbd}</div>
                  <div>{item.priorityClass}</div>
                  <div>{item.onloadPriority}</div>
                  <div>{item.onloadPriorityCode}</div>
                  <div>{item.regradePriority}</div>
                  <div>{item.regradeCabin}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}