"use client"

import { useState, useEffect } from "react"
import { TicketRightsModel } from "@/data/mockMyTripStep2"

function fmtExpire(d?: string) {
  if (!d) return ""
  const mon = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
  const [y, m, day] = d.split("-")
  return `${day}${mon[parseInt(m,10)-1]}${y}`
}

function TicketIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.21967 7.71967C6.07902 7.86032 6 8.05109 6 8.25C6 8.44891 6.07902 8.63968 6.21967 8.78033C6.36032 8.92098 6.55109 9 6.75 9H17.25C17.4489 9 17.6397 8.92098 17.7803 8.78033C17.921 8.63968 18 8.44891 18 8.25C18 8.05109 17.921 7.86032 17.7803 7.71967C17.6397 7.57902 17.4489 7.5 17.25 7.5H6.75C6.55109 7.5 6.36032 7.57902 6.21967 7.71967Z" fill="black"/>
      <path d="M6.21967 15.2197C6.07902 15.3603 6 15.5511 6 15.75C6 15.9489 6.07902 16.1397 6.21967 16.2803C6.36032 16.421 6.55109 16.5 6.75 16.5H17.25C17.4489 16.5 17.6397 16.421 17.7803 16.2803C17.921 16.1397 18 15.9489 18 15.75C18 15.5511 17.921 15.3603 17.7803 15.2197C17.6397 15.079 17.4489 15 17.25 15H6.75C6.55109 15 6.36032 15.079 6.21967 15.2197Z" fill="black"/>
      <path d="M6.43934 10.9393C6.72064 10.658 7.10218 10.5 7.5 10.5H16.5C16.8978 10.5 17.2794 10.658 17.5607 10.9393C17.842 11.2206 18 11.6022 18 12C18 12.3978 17.842 12.7794 17.5607 13.0607C17.2794 13.342 16.8978 13.5 16.5 13.5H7.5C7.10218 13.5 6.72064 13.342 6.43934 13.0607C6.15804 12.7794 6 12.3978 6 12C6 11.6022 6.15804 11.2206 6.43934 10.9393Z" fill="black"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M0.65901 5.15901C0.237053 5.58097 0 6.15326 0 6.75V9C0 9.19891 0.0790176 9.38968 0.21967 9.53033C0.360322 9.67098 0.551088 9.75 0.75 9.75C1.34674 9.75 1.91903 9.98705 2.34099 10.409C2.76295 10.831 3 11.4033 3 12C3 12.5967 2.76295 13.169 2.34099 13.591C1.91903 14.0129 1.34674 14.25 0.75 14.25C0.551088 14.25 0.360322 14.329 0.21967 14.4697C0.0790176 14.6103 0 14.8011 0 15V17.25C0 17.8467 0.237053 18.419 0.65901 18.841C1.08097 19.2629 1.65326 19.5 2.25 19.5H21.75C22.3467 19.5 22.919 19.2629 23.341 18.841C23.7629 18.419 24 17.8467 24 17.25V15C24 14.8011 23.921 14.6103 23.7803 14.4697C23.6397 14.329 23.4489 14.25 23.25 14.25C22.6533 14.25 22.081 14.0129 21.659 13.591C21.2371 13.169 21 12.5967 21 12C21 11.4033 21.2371 10.831 21.659 10.409C22.081 9.98705 22.6533 9.75 23.25 9.75C23.4489 9.75 23.6397 9.67098 23.7803 9.53033C23.921 9.38968 24 9.19891 24 9V6.75C24 6.15326 23.7629 5.58097 23.341 5.15901C22.919 4.73705 22.3467 4.5 21.75 4.5H2.25C1.65326 4.5 1.08097 4.73705 0.65901 5.15901ZM1.71967 6.21967C1.86032 6.07902 2.05109 6 2.25 6H21.75C21.9489 6 22.1397 6.07902 22.2803 6.21967C22.421 6.36032 22.5 6.55109 22.5 6.75V8.325C21.6523 8.49714 20.8901 8.95705 20.3427 9.62681C19.7953 10.2966 19.4962 11.135 19.4962 12C19.4962 12.865 19.7953 13.7034 20.3427 14.3732C20.8901 15.043 21.6523 15.5029 22.5 15.675V17.25C22.5 17.4489 22.421 17.6397 22.2803 17.7803C22.1397 17.921 21.9489 18 21.75 18H2.25C2.05109 18 1.86032 17.921 1.71967 17.7803C1.57902 17.6397 1.5 17.4489 1.5 17.25V15.675C2.34772 15.5029 3.10986 15.043 3.65728 14.3732C4.20471 13.7034 4.50376 12.865 4.50376 12C4.50376 11.135 4.20471 10.2966 3.65728 9.62681C3.10986 8.95705 2.34772 8.49714 1.5 8.325V6.75C1.5 6.55109 1.57902 6.36032 1.71967 6.21967Z" fill="black"/>
    </svg>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="item">
      <div className="text-right"><p>{label}</p></div>
      <div><p>: {value}</p></div>
    </div>
  )
}

// component แสดงข้อมูลของแต่ละคน
function ItemCard({ obj, year, children }: { obj: TicketRightsModel; year: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)  // closed by default, click + to expand
  return (
    <div className={`detail item${open ? " show" : ""}`}>
      <div className="head">
        <div><p><strong>{obj.familyName}</strong></p></div>
        <div>
          <button
            type="button"
            className="show-all"
            onClick={(e) => { e.preventDefault(); setOpen(o => !o) }}
            style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}
          >
            {open ? "−" : "+"}
          </button>
        </div>
      </div>
      <div className="body" style={{ display: open ? "block" : "none" }}>
        <Row label="Year"   value={year} />
        <Row label="Expire" value={fmtExpire(obj.expireDate)} />
        {children}
      </div>
    </div>
  )
}

// ─── Per-type cards ───────────────────────────────────────────────────────────

function R1100Card({ items, year }: { items: TicketRightsModel[]; year: string }) {
  if (!items.length) return null
  return <><div className="summary-card multiple">
    <div className="title-group">
      <div className="title"><span><TicketIcon /></span><span>Ticket Rights Remaining</span></div>
      <div className="ticket-type">R1 100%</div>
    </div>
    <div className="item-container">
      {items.map((obj, i) => (
        <ItemCard key={i} obj={obj} year={year}>
          <Row label="(Grant/Used)" value={`${obj.interGrant}/${obj.interUsed}`} />
          <Row label="Remaining"    value={obj.interRemaining} />
        </ItemCard>
      ))}
    </div>
  </div><br /></>
}

function R2100Card({ items, year }: { items: TicketRightsModel[]; year: string }) {
  if (!items.length) return null
  return <><div className="summary-card multiple">
    <div className="title-group">
      <div className="title"><span><TicketIcon /></span><span>Ticket Rights Remaining</span></div>
      <div className="ticket-type">R2 100%</div>
    </div>
    <div className="item-container">
      {items.map((obj, i) => (
        <ItemCard key={i} obj={obj} year={year}>
          <Row label="Inter (Grant/Used)" value={`${obj.interGrant}/${obj.interUsed}`} />
          <Row label="Remaining"          value={obj.interRemaining} />
          <Row label="Dom (Grant/Used)"   value={`${obj.domGrant}/${obj.domUsed}`} />
          <Row label="Remaining"          value={obj.domRemaining ?? ""} />
        </ItemCard>
      ))}
    </div>
  </div><br /></>
}

function R2100MSPCard({ items, year }: { items: TicketRightsModel[]; year: string }) {
  if (!items.length) return null
  const first = items[0]
  return <><div className="summary-card single">
    <div className="title-group">
      <div className="title"><span><TicketIcon /></span><span>Ticket Rights Remaining</span></div>
      <div className="ticket-type">R2 100% MSP</div>
    </div>
    <div className="detail">
      <div className="head">
        <div><p><strong>{first.familyName}</strong></p></div>
        <div className="name-list">{items.slice(1).map((o,i)=><div key={i}>{o.familyName}</div>)}</div>
        <div><a href="#" className="show-all">Show all</a></div>
      </div>
      <div className="body">
        <Row label="Year"               value={year} />
        <Row label="Expire"             value={fmtExpire(first.expireDate)} />
        <Row label="Inter (Grant/Used)" value={`${first.interGrant}/${first.interUsed}`} />
        <Row label="Remaining"          value={first.interRemaining} />
        <Row label="Dom (Grant/Used)"   value={`${first.domGrant}/${first.domUsed}`} />
        <Row label="Remaining"          value={first.domRemaining ?? ""} />
      </div>
    </div>
  </div><br /></>
}

function ZEDCard({ items, year }: { items: TicketRightsModel[]; year: string }) {
  if (!items.length) return null
  return <div className="summary-card multiple">
    <div className="title-group">
      <div className="title"><span><TicketIcon /></span><span>Ticket Rights Remaining</span></div>
      <div className="ticket-type">ZED</div>
    </div>
    <div className="item-container">
      {items.map((obj, i) => {
        const isCOM    = obj.familyCode?.toUpperCase() === "COM"
        const hasInter = obj.interGrant !== undefined && obj.interGrant !== "-1"
        return (
          <ItemCard key={i} obj={obj} year={year}>
            {hasInter && !isCOM && <>
              <Row label="(Grant/Used)" value={`${obj.interGrant}/${obj.interUsed}`} />
              <Row label="Remaining"    value={obj.interRemaining} />
            </>}
            {hasInter && isCOM && <>
              <Row label="Inter (Grant/Used)" value={`${obj.interGrant}/${obj.interUsed}`} />
              <Row label="Remaining"          value={obj.interRemaining} />
              <Row label="Dom (Grant/Used)"   value={`${obj.domGrant}/${obj.domUsed}`} />
              <Row label="Remaining"          value={obj.domRemaining ?? ""} />
            </>}
          </ItemCard>
        )
      })}
    </div>
  </div>
}

// ─── Public exports ───────────────────────────────────────────────────────────

type GroupedYear = { R1100: TicketRightsModel[]; R2100: TicketRightsModel[]; R2100MSP: TicketRightsModel[]; ZED: TicketRightsModel[] }

export function TicketRightsSummaryR({
  ticketType, years, groupedData, system,
}: {
  ticketType:  string
  years:       string[]
  groupedData: Record<string, GroupedYear>
  system:      string
}) {
  const tt          = ticketType.toUpperCase()
  const isExUser    = ["EXSTAFF","EXSQUARE"].includes(system.toUpperCase())
  const currentYear = new Date().getFullYear().toString()
  const defaultYear = years.includes(currentYear) ? currentYear : (years[0] ?? "")

  const [selectedYear, setSelectedYear] = useState(defaultYear)


  useEffect(() => {
    const yearSelectIds = [
      "oneway-entitled-ticket-year",
      "departing-entitled-ticket-year",
      "returning-entitled-ticket-year",
    ]

    function handleChange(e: Event) {
      const val = (e.target as HTMLSelectElement).value
      if (val && years.includes(val)) setSelectedYear(val)
    }

    document.addEventListener("change", (e) => {
      const el = e.target as HTMLSelectElement
      if (yearSelectIds.includes(el.id)) handleChange(e)
    })
  }, [years])

  const g = groupedData[selectedYear] ?? { R1100:[], R2100:[], R2100MSP:[], ZED:[] }

  return (
    <div className="summary-section" id={`ticket-right-${selectedYear}`}>
      {tt === "R1100"     && <R1100Card    items={g.R1100}    year={selectedYear}/>}
      {tt === "R2100"     && <R2100Card    items={g.R2100}    year={selectedYear}/>}
      {isExUser && tt === "R2100-MSP" && <R2100MSPCard items={g.R2100MSP} year={selectedYear}/>}
      {ticketType.startsWith("Z") && <ZEDCard items={g.ZED} year={selectedYear}/>}
    </div>
  )
}

export function TicketRightsSummaryZ({
  ticketType, R1100, R2100, R2100MSP, ZED, system,
}: {
  ticketType: string
  R1100:      TicketRightsModel[]
  R2100:      TicketRightsModel[]
  R2100MSP:   TicketRightsModel[]
  ZED:        TicketRightsModel[]
  system:     string
}) {
  const tt       = ticketType.toUpperCase()
  const isExUser = ["EXSTAFF","EXSQUARE"].includes(system.toUpperCase())
  const year     = new Date().getFullYear().toString()
  return (
    <div className="summary-section">
      {tt === "R1100"  && <R1100Card    items={R1100}    year={year}/>}
      {tt === "R2100"  && <R2100Card    items={R2100}    year={year}/>}
      {isExUser && tt === "R2100MSP" && <R2100MSPCard items={R2100MSP} year={year}/>}
      {ticketType.startsWith("Z") && <ZEDCard items={ZED} year={year}/>}
    </div>
  )
}