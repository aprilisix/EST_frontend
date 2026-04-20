"use client"

import type { StaffLevelItem } from "@/data/levelData"

interface Props {
  items: StaffLevelItem[]
}

export default function LevelTableClient({ items }: Props) {
  return (
    <div className="table-wrapper">
      <div className="table-container">
        <div className="table-head">
          <div className="container">
            <div className="row">
              <div>Type</div>
              <div>Pers ID</div>
              <div>Level</div>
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
                  <div>{item.levelType}</div>
                  <div>{item.perNo}</div>
                  <div>{item.level}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}