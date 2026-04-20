import { IconPlane } from "./icons"

// แถบหัว section สีม่วง
export function TableEpic({ title }: { title: string }) {
  return (
    <div className="table-epic">
      <span><IconPlane /></span>
      <h2>{title}</h2>
    </div>
  )
}

// Grant / Used / Remaining — header row
export function GURHeader() {
  return (
    <div className="row">
      <div className="col-4 justify-content-center"><div>Grant</div></div>
      <div className="col-4 justify-content-center"><div>Used</div></div>
      <div className="col-4 justify-content-center"><div>Remaining</div></div>
    </div>
  )
}

// Grant / Used / Remaining — data cells
function formatNum(val: number | string) {
  if (typeof val === "number") return val.toFixed(1)
  return val
}

export function GURCells({
  grant,
  used,
  remaining,
}: {
  grant: number | string
  used: number | string
  remaining: number | string
}) {
  return (
    <div className="inner-row">
      <div className="row">
        <div className="col-4 text-center"><div>{formatNum(grant)}</div></div>
        <div className="col-4 text-center"><div>{formatNum(used)}</div></div>
        <div className="col-4 text-center"><div>{formatNum(remaining)}</div></div>
      </div>
    </div>
  )
}