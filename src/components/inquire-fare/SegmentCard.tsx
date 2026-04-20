"use client"

import { useState, useEffect } from "react"
import type { AirportModel } from "@/data/mockInquireFare"

declare const $: any

interface SegmentRow { id: number }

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

function AirportSelect({
    id, name, airports, extraClass = "",
}: {
    id: string; name: string; airports: AirportModel[]; extraClass?: string
}) {
    return (
        <select
            className={`select-2 ${extraClass}`}
            id={id}
            name={name}
            defaultValue=""
            suppressHydrationWarning
        >
            <option disabled value="">Select</option>
            {airports.map((a) => (
                <option key={a.airPortCode} value={a.airPortCode}>
                    {a.airPortCode} : {a.cityName}
                </option>
            ))}
        </select>
    )
}

function SegmentRow({
    row, airports, showRemove, onRemove,
}: {
    row: SegmentRow; airports: AirportModel[]; showRemove: boolean; onRemove: (id: number) => void
}) {
    return (
        <div className="input-group-row">
            <div className="input-section">
                <div className="input-group">
                    <label><span><IconFrom /></span><span>From</span></label>
                    <AirportSelect id={`origin-${row.id}`} name="origin" airports={airports} extraClass="origin" />
                </div>
                <div className="input-group">
                    <label><span><IconTo /></span><span>To</span></label>
                    <AirportSelect id={`destination-${row.id}`} name="destination" airports={airports} extraClass="destination" />
                </div>
            </div>
            {showRemove && (
                <div className="remove-button" onClick={() => onRemove(row.id)} style={{ cursor: "pointer" }}>
                    <div className="button">
                        <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
                            <path d="M12 22.5C9.21523 22.5 6.54451 21.3938 4.57538 19.4246C2.60625 17.4555 1.5 14.7848 1.5 12C1.5 9.21523 2.60625 6.54451 4.57538 4.57538C6.54451 2.60625 9.21523 1.5 12 1.5C14.7848 1.5 17.4555 2.60625 19.4246 4.57538C21.3938 6.54451 22.5 9.21523 22.5 12C22.5 14.7848 21.3938 17.4555 19.4246 19.4246C17.4555 21.3938 14.7848 22.5 12 22.5ZM12 24C15.1826 24 18.2348 22.7357 20.4853 20.4853C22.7357 18.2348 24 15.1826 24 12C24 8.8174 22.7357 5.76515 20.4853 3.51472C18.2348 1.26428 15.1826 0 12 0C8.8174 0 5.76515 1.26428 3.51472 3.51472C1.26428 5.76515 0 8.8174 0 12C0 15.1826 1.26428 18.2348 3.51472 20.4853C5.76515 22.7357 8.8174 24 12 24Z" fill="black" />
                            <path d="M6 12C6 11.8011 6.07902 11.6103 6.21967 11.4697C6.36032 11.329 6.55109 11.25 6.75 11.25H17.25C17.4489 11.25 17.6397 11.329 17.7803 11.4697C17.921 11.6103 18 11.8011 18 12C18 12.1989 17.921 12.3897 17.7803 12.5303C17.6397 12.671 17.4489 12.75 17.25 12.75H6.75C6.55109 12.75 6.36032 12.671 6.21967 12.5303C6.07902 12.3897 6 12.1989 6 12Z" fill="black" />
                        </svg>
                    </div>
                </div>
            )}
        </div>
    )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function SegmentCard({
    airports, onTripTypeChange,
}: {
    airports: AirportModel[]
    onTripTypeChange?: (type: "one-way" | "round-trip") => void
}) {
    const [mounted, setMounted]     = useState(false)
    const [tripType, setTripType]   = useState<"one-way" | "round-trip">("one-way")
    const [rows, setRows]           = useState<SegmentRow[]>([{ id: 1 }])
    const [nextId, setNextId]       = useState(2)

    // render หลัง mount เท่านั้น — กัน hydration mismatch จาก select2
    useEffect(() => { setMounted(true) }, [])

    // destroy ก่อน init ใหม่ กัน duplicate เมื่อ rows/tripType เปลี่ยน
    useEffect(() => {
        if (!mounted) return
        if (typeof $ === "undefined" || !$.fn?.select2) return
        $(".select-2").each(function (this: any) {
            if ($(this).data("select2")) $(this).select2("destroy")
        })
        $(".select-2").select2({ minimumResultsForSearch: 10 })
    }, [mounted, rows, tripType])

    const handleTripType = (type: "one-way" | "round-trip") => {
        setTripType(type)
        setRows([{ id: 1 }])
        setNextId(2)
        onTripTypeChange?.(type)
    }

    const addRow = () => {
        setRows((prev) => [...prev, { id: nextId }])
        setNextId((n) => n + 1)
    }

    const removeRow = (id: number) => {
        setRows((prev) => prev.filter((r) => r.id !== id))
    }

    return (
        <div className="card-with-header-container segment-sector">
            <div className="header">
                <span>
                    <svg width="24" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#seg-ticket)">
                            <path
                                d="M0.992506 5.15901C0.570549 5.58097 0.333496 6.15326 0.333496 6.75V9C0.333496 9.19891 0.412514 9.38968 0.553166 9.53033C0.693818 9.67098 0.884584 9.75 1.0835 9.75C1.68023 9.75 2.25253 9.98705 2.67449 10.409C3.09644 10.831 3.3335 11.4033 3.3335 12C3.3335 12.5967 3.09644 13.169 2.67449 13.591C2.25253 14.0129 1.68023 14.25 1.0835 14.25C0.884584 14.25 0.693818 14.329 0.553166 14.4697C0.412514 14.6103 0.333496 14.8011 0.333496 15V17.25C0.333496 17.8467 0.570549 18.419 0.992506 18.841C1.41446 19.2629 1.98676 19.5 2.5835 19.5H22.0835C22.6802 19.5 23.2525 19.2629 23.6745 18.841C24.0964 18.419 24.3335 17.8467 24.3335 17.25V15C24.3335 14.8011 24.2545 14.6103 24.1138 14.4697C23.9732 14.329 23.7824 14.25 23.5835 14.25C22.9868 14.25 22.4145 14.0129 21.9925 13.591C21.5705 13.169 21.3335 12.5967 21.3335 12C21.3335 11.4033 21.5705 10.831 21.9925 10.409C22.4145 9.98705 22.9868 9.75 23.5835 9.75C23.7824 9.75 23.9732 9.67098 24.1138 9.53033C24.2545 9.38968 24.3335 9.19891 24.3335 9V6.75C24.3335 6.15326 24.0964 5.58097 23.6745 5.15901C23.2525 4.73705 22.6802 4.5 22.0835 4.5H2.5835C1.98676 4.5 1.41446 4.73705 0.992506 5.15901Z"
                                stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                            />
                            <path d="M7.0835 8.25H17.5835" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M7.0835 15.75H17.5835" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                            <path d="M7.8335 12H16.8335" stroke="white" strokeWidth="3" strokeLinecap="round" />
                        </g>
                        <defs>
                            <clipPath id="seg-ticket"><rect width="24" height="24" fill="white" transform="translate(0.333496)" /></clipPath>
                        </defs>
                    </svg>
                </span>
                <span>Select Segments</span>
            </div>
            <div className="body">
                <div className="inquire-fare-segment-select">

                    {/* Trip type toggle */}
                    <div className="type-select-row nav" role="tablist">
                        {(["one-way", "round-trip"] as const).map((type) => (
                            <label key={type} onClick={() => handleTripType(type)}>
                                <input type="radio" name="trip-type" value={type} defaultChecked={type === "one-way"} hidden />
                                <div className="button">{type === "one-way" ? "One-way" : "Return"}</div>
                            </label>
                        ))}
                    </div>

                    {/* render หลัง mount เท่านั้น กัน hydration mismatch */}
                    {mounted && (
                        <div className="location-select">
                            <div className="type-name">Departing</div>

                            {/* One-way: reuse SegmentRow เหมือน Return */}
                            <div className="input-group-dynamic-row-container">
                            {tripType === "one-way" && (
                                <SegmentRow
                                    row={{ id: 0 }}
                                    airports={airports}
                                    showRemove={false}
                                    onRemove={() => {}}
                                />
                            )}
                            </div>

                            {/* Return: dynamic rows */}
                            {tripType === "round-trip" && (
                                <>
                                    <div className="input-group-dynamic-row-container">
                                        {rows.map((row) => (
                                            <SegmentRow
                                                key={row.id}
                                                row={row}
                                                airports={airports}
                                                showRemove={rows.length > 1}
                                                onRemove={removeRow}
                                            />
                                        ))}
                                    </div>
                                    <div className="add-row-button">
                                        <div className="button" onClick={addRow} style={{ cursor: "pointer" }}>+</div>
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}