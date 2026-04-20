"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import type { CityAirPortModel } from "@/data/mockFlightInfo"

declare const $: any
declare const flatpickr: any
declare const toastr: any

// ─── SVG Icons ────────────────────────────────────────────────────────────────
function IconFrom() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M20.2544 6.5592C20.3513 6.553 20.4514 6.5561 20.5453 6.58403C20.6921 6.62497 20.8233 6.70917 20.9216 6.82567C21.02 6.94217 21.081 7.08557 21.0967 7.23721C21.1124 7.38886 21.0822 7.54173 21.0098 7.67594C20.9375 7.81015 20.8264 7.91947 20.6911 7.9897L16.3515 10.341L16.1087 10.462L16.0117 10.7289L13.1275 17.6626L12.7877 17.8077L13.6123 13.2261L13.9032 11.6505L12.4968 12.4022L7.60019 15.0444L4.52121 11.6986L4.64223 11.6257L7.47918 12.8871L7.84223 13.0562L8.15719 12.8622L19.9642 6.63212C20.0544 6.58681 20.1535 6.56191 20.2544 6.5592Z" fill="#6F5B90" />
      <path d="M10.5333 7.57777L13.5153 8.30466L11.915 9.12929L10.1695 7.79576L10.5333 7.57777Z" fill="#6F5B90" />
    </svg>
  )
}

function IconTo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <g clipPath="url(#to-clip)">
        <path d="M10.0206 6.25418L10.6882 6.2121L13.4495 8.45078L11.1204 8.53456L10.0206 6.25418Z" fill="#6F5B90" />
        <path d="M2.30285 7.33184L2.66414 7.31418L4.83475 9.91519L5.06136 10.211L5.44543 10.186L20.5477 9.76264C20.6739 9.75609 20.7992 9.77363 20.9164 9.81422C21.0335 9.85481 21.14 9.91763 21.2297 9.99896C21.3193 10.0803 21.3903 10.1785 21.4383 10.2877C21.4863 10.397 21.5104 10.5151 21.5093 10.6351C21.5116 10.7549 21.4887 10.8748 21.4417 10.9877C21.3948 11.1007 21.3249 11.2043 21.2361 11.2926C21.1473 11.3808 21.0414 11.4518 20.9247 11.5015C20.8081 11.5511 20.6829 11.5783 20.5568 11.5816L14.9647 11.7784L14.6821 11.7959L14.4731 11.9615L7.88067 17.3538L7.23932 17.3134L10.6218 13.1742L11.6548 11.9072L9.99973 11.9713L3.65464 12.1895L2.30285 7.33184Z" fill="#6F5B90" />
        <path fillRule="evenodd" clipRule="evenodd" d="M16.4535 14.4522C16.6026 14.1828 16.8561 13.9768 17.1582 13.8797C17.4603 13.7826 17.7863 13.8023 18.0644 13.9345C18.3426 14.0667 18.5502 14.3005 18.6414 14.5845C18.7327 14.8685 18.7002 15.1794 18.5512 15.4489C18.4021 15.7184 18.1486 15.9243 17.8465 16.0214C17.5444 16.1185 17.2184 16.0988 16.9403 15.9666C16.6621 15.8345 16.4546 15.6007 16.3633 15.3167C16.272 15.0327 16.3045 14.7217 16.4535 14.4522Z" fill="#6F5B90" />
      </g>
      <defs><clipPath id="to-clip"><rect width="24" height="24" fill="white" /></clipPath></defs>
    </svg>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function FlightSearchForm({
  airports,
  defaultDeparture,
  defaultArrival,
  defaultDate,
}: {
  airports:         CityAirPortModel[]
  defaultDeparture?: string
  defaultArrival?:   string
  defaultDate?:      string
}) {
  const router   = useRouter()
  const pathname = usePathname()
  const [date, setDate] = useState(defaultDate ?? "")

  useEffect(() => {
    if (typeof $ !== "undefined" && $.fn?.select2) {
      $("#filter-departure").select2({ minimumResultsForSearch: 10 })
      $("#filter-arrival").select2({ minimumResultsForSearch: 10 })
      // restore default values
      if (defaultDeparture) {
        $("#filter-departure").val(defaultDeparture).trigger("change.select2")
      }
      if (defaultArrival) {
        $("#filter-arrival").val(defaultArrival).trigger("change.select2")
      }
    }
    if (typeof flatpickr !== "undefined") {
      flatpickr("#filter-date", {
        enableTime: false, disableMobile: true,
        dateFormat: "d/m/Y", minDate: "today",
      })
    }
  }, [])

  const handleSearch = () => {
  
    const departure = ($("#filter-departure").val() as string) ?? ""
    const arrival   = ($("#filter-arrival").val()   as string) ?? ""
    const d         = (document.getElementById("filter-date") as HTMLInputElement)?.value ?? ""

    if (!departure || !arrival || !d) {
      if (typeof toastr !== "undefined") {
        ; (window as any).toastr?.error("Please select From, To and Travel Date")
      }
      return
    }
    const params = new URLSearchParams()
    params.set("departure", departure)
    params.set("arrival",   arrival)
    params.set("date",      d)
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <form id="filterForm" onSubmit={(e) => { e.preventDefault(); handleSearch() }}>
      <div className="flight-search-input-section">
        {/* From */}
        <div className="input-group pb-4">
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span><IconFrom /></span>
            <span>From</span>
          </label>
          <select className="select-2" id="filter-departure" name="filterDeparture" defaultValue="">
            <option disabled value="">Select</option>
            {airports.map((a) => (
              <option key={a.airPortCode} value={a.airPortCode}>
                {a.airPortCode} : {a.cityName}
              </option>
            ))}
          </select>
        </div>

        {/* To */}
        <div className="input-group">
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span><IconTo /></span>
            <span>To</span>
          </label>
          <select className="select-2" id="filter-arrival" name="filterArrival" defaultValue="">
            <option disabled value="">Select</option>
            {airports.map((a) => (
              <option key={a.airPortCode} value={a.airPortCode}>
                {a.airPortCode} : {a.cityName}
              </option>
            ))}
          </select>
        </div>

        {/* Date */}
        <div className="input-group">
          <label style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <span>
              <svg width="25" height="24" viewBox="0 0 25 24" fill="none">
                <path d="M15.9005 12.1825C15.9587 12.2406 16.0049 12.3095 16.0364 12.3855C16.0679 12.4614 16.0841 12.5428 16.0841 12.625C16.0841 12.7072 16.0679 12.7886 16.0364 12.8645C16.0049 12.9405 15.9587 13.0094 15.9005 13.0675L12.1505 16.8175C12.0925 16.8757 12.0235 16.9219 11.9475 16.9534C11.8716 16.9849 11.7902 17.0011 11.708 17.0011C11.6258 17.0011 11.5444 16.9849 11.4685 16.9534C11.3925 16.9219 11.3236 16.8757 11.2655 16.8175L9.39051 14.9425C9.3324 14.8844 9.2863 14.8154 9.25485 14.7395C9.2234 14.6636 9.20722 14.5822 9.20722 14.5C9.20722 14.4178 9.2234 14.3364 9.25485 14.2605C9.2863 14.1846 9.3324 14.1156 9.39051 14.0575C9.50787 13.9401 9.66704 13.8742 9.83301 13.8742C9.91519 13.8742 9.99656 13.8904 10.0725 13.9218C10.1484 13.9533 10.2174 13.9994 10.2755 14.0575L11.708 15.4913L15.0155 12.1825C15.0736 12.1243 15.1425 12.0781 15.2185 12.0466C15.2944 12.0151 15.3758 11.9989 15.458 11.9989C15.5402 11.9989 15.6216 12.0151 15.6975 12.0466C15.7735 12.0781 15.8425 12.1243 15.9005 12.1825Z" fill="#6F5B90" />
                <path d="M6.70801 2C6.87377 2 7.03274 2.06585 7.14995 2.18306C7.26716 2.30027 7.33301 2.45924 7.33301 2.625V3.25H17.333V2.625C17.333 2.45924 17.3989 2.30027 17.5161 2.18306C17.6333 2.06585 17.7922 2 17.958 2C18.1238 2 18.2827 2.06585 18.4 2.18306C18.5172 2.30027 18.583 2.45924 18.583 2.625V3.25H19.833C20.496 3.25 21.1319 3.51339 21.6008 3.98223C22.0696 4.45107 22.333 5.08696 22.333 5.75V19.5C22.333 20.163 22.0696 20.7989 21.6008 21.2678C21.1319 21.7366 20.496 22 19.833 22H4.83301C4.16997 22 3.53408 21.7366 3.06524 21.2678C2.5964 20.7989 2.33301 20.163 2.33301 19.5V5.75C2.33301 5.08696 2.5964 4.45107 3.06524 3.98223C3.53408 3.51339 4.16997 3.25 4.83301 3.25H6.08301V2.625C6.08301 2.45924 6.14886 2.30027 6.26607 2.18306C6.38328 2.06585 6.54225 2 6.70801 2ZM4.83301 4.5C4.50149 4.5 4.18354 4.6317 3.94912 4.86612C3.7147 5.10054 3.58301 5.41848 3.58301 5.75V19.5C3.58301 19.8315 3.7147 20.1495 3.94912 20.3839C4.18354 20.6183 4.50149 20.75 4.83301 20.75H19.833C20.1645 20.75 20.4825 20.6183 20.7169 20.3839C20.9513 20.1495 21.083 19.8315 21.083 19.5V5.75C21.083 5.41848 20.9513 5.10054 20.7169 4.86612C20.4825 4.6317 20.1645 4.5 19.833 4.5H4.83301Z" fill="#6F5B90" />
                <path d="M5.45801 7C5.45801 6.83424 5.52386 6.67527 5.64107 6.55806C5.75828 6.44085 5.91725 6.375 6.08301 6.375H18.583C18.7488 6.375 18.9077 6.44085 19.025 6.55806C19.1422 6.67527 19.208 6.83424 19.208 7V8.25C19.208 8.41576 19.1422 8.57473 19.025 8.69194C18.9077 8.80915 18.7488 8.875 18.583 8.875H6.08301C5.91725 8.875 5.75828 8.80915 5.64107 8.69194C5.52386 8.57473 5.45801 8.41576 5.45801 8.25V7Z" fill="#6F5B90" />
              </svg>
            </span>
            <span>Travel Date</span>
          </label>
          <input
            type="text"
            className="datepicker-flight-date"
            placeholder="Select Date"
            id="filter-date"
            name="filterDate"
            defaultValue={defaultDate ?? ""}
            suppressHydrationWarning
          />
        </div>

        {/* Search Button */}
        <div className="input-group">
          <button
            type="button"
            className="button primary"
            style={{ marginTop: 27 }}
            onClick={handleSearch}
          >
            Search
          </button>
        </div>
      </div>
    </form>
  )
}