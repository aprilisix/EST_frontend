"use client"

import type { CodeDescItem } from "@/data/codeDescItem"

interface Props {
  codeLabel: string  
  items: CodeDescItem[]
  onRowClick: (item: CodeDescItem) => void
}

export default function CodeDescTableClient({ codeLabel, items, onRowClick }: Props) {
  return (
    <div className="table-wrapper">
      <div className="table-container">
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>{codeLabel}</div>
              <div>Description</div>
              <div>Created Datetime</div>
              <div>Created by</div>
              <div>Changed Datetime</div>
              <div>Changed by</div>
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
                <div
                  className="row"
                  key={item.txid}
                  style={{ cursor: "pointer" }}
                  onClick={() => onRowClick(item)}
                >
                  <div>{item.code}</div>
                  <div>{item.desc}</div>
                  <div>{item.createdDate ?? ""}</div>
                  <div>{item.createdBy ?? ""}</div>
                  <div>{item.modDate && item.modDate !== "null" ? item.modDate : ""}</div>
                  <div>{item.modBy && item.modBy !== "null" ? item.modBy : ""}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}