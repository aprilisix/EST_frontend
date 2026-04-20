"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"

declare const flatpickr: any
declare const toastr:    any

export default function IDFlightSearchForm({
  defaultFlightNumber1,
  defaultFlightDate1,
  defaultFlightNumber2,
  defaultFlightDate2,
  defaultType,
}: {
  defaultFlightNumber1?: string
  defaultFlightDate1?:   string
  defaultFlightNumber2?: string
  defaultFlightDate2?:   string
  defaultType?:          string
}) {
  const router   = useRouter()
  const pathname = usePathname()
  const [tripType, setTripType] = useState<"oneway" | "roundtrip">(
    defaultType === "roundtrip" ? "roundtrip" : "oneway"
  )

  useEffect(() => {
    if (typeof flatpickr !== "undefined") {
      flatpickr(".datepicker", {
        enableTime:    false,
        disableMobile: true,
        dateFormat:    "d/m/Y",
      })
    }
  }, [])

  const handleSearch = () => {
    const fn1 = (document.getElementById("flightNumber1") as HTMLInputElement)?.value ?? ""
    const fd1 = (document.getElementById("flightDate1")   as HTMLInputElement)?.value ?? ""

    if (!fn1 || !fd1) {
      if (typeof toastr !== "undefined") toastr.error("Please enter Flight number and Departure Date")
      else alert("Please enter Flight number and Departure Date")
      return
    }

    const params = new URLSearchParams()
    params.set("type",          tripType)
    params.set("flightNumber1", fn1)
    params.set("flightDate1",   fd1)

    if (tripType === "roundtrip") {
      const fn2 = (document.getElementById("flightNumber2") as HTMLInputElement)?.value ?? ""
      const fd2 = (document.getElementById("flightDate2")   as HTMLInputElement)?.value ?? ""
      if (!fn2 || !fd2) {
        if (typeof toastr !== "undefined") toastr.error("Please enter Return Flight number and Departure Date")
        else alert("Please enter Return Flight number and Departure Date")
        return
      }
      params.set("flightNumber2", fn2)
      params.set("flightDate2",   fd2)
    }

    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="card-container">
      {/* Trip type toggle */}
      <div className="option">
        <label>
          <input
            type="radio" name="type" value="oneway"
            checked={tripType === "oneway"}
            onChange={() => setTripType("oneway")}
          />
          {" "}One Way &nbsp;&nbsp;
          <input
            type="radio" name="type" value="roundtrip"
            checked={tripType === "roundtrip"}
            onChange={() => setTripType("roundtrip")}
          />
          {" "}Roundtrip
        </label>
      </div>

      <br />

      {/* Flight 1 */}
      <div className="search-input-group">
        <div className="input-group">
          <label><span>Flight number</span></label>
          <input type="text" name="flightNumber1" id="flightNumber1" defaultValue={defaultFlightNumber1 ?? "TG"} />
        </div>
        <div className="input-group">
          <label><span>Departure Date</span></label>
          <input type="text" className="datepicker flatpickr-input"
            name="flightDate1" id="flightDate1" defaultValue={defaultFlightDate1 ?? ""} suppressHydrationWarning />
        </div>
        {tripType === "oneway" && (
          <div className="input-group">
            <button type="button" className="button primary" onClick={handleSearch}>Search</button>
          </div>
        )}
      </div>

      {/* Flight 2 — Roundtrip only */}
      {tripType === "roundtrip" && (
        <>
          <br />
          <div className="search-input-group">
            <div className="input-group">
              <label><span>Flight number</span></label>
              <input type="text" name="flightNumber2" id="flightNumber2" defaultValue={defaultFlightNumber2 ?? "TG"} />
            </div>
            <div className="input-group">
              <label><span>Departure Date</span></label>
              <input type="text" className="datepicker flatpickr-input"
                name="flightDate2" id="flightDate2" defaultValue={defaultFlightDate2 ?? ""} suppressHydrationWarning />
            </div>
            <div className="input-group">
              <button type="button" className="button primary" onClick={handleSearch}>Search</button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}