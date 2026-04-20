"use client"

declare const toastr: any

export default function PNRButton({
  pnr,
  perNo,
  system,
  mode,
}: {
  pnr:    string
  perNo:  string
  system: string
  mode:   "cancel" | "change"
}) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    // TODO: fetch PNR detail จาก backend
    // const url = `/HREST/${system}/Flight/${mode === "cancel" ? "Cancel" : "Change"}?action=retrievepnr&pnr=${pnr}&perno=${perNo}`
    // fetch(url).then(res => res.text()).then(html => { /* show modal */ })
    if (typeof toastr !== "undefined") toastr.info(`PNR: ${pnr} — backend pending`)
  }

  return (
    <span
      style={{ textDecoration: "underline", cursor: "pointer", color: "#6F5B90" }}
      onClick={handleClick}
    >
      {pnr}
    </span>
  )
}