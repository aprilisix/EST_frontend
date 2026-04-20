"use client"

import { useEffect, useRef } from "react"
import { mockSpecialCodes } from "@/data/mockSpecialCondition"

interface Props {
    keyword: string
    specialCode: string
    onKeywordChange: (v: string) => void
    onSpecialCodeChange: (v: string) => void
    onSearch: () => void
}

export default function SpecialConditionFilterClient({
    keyword,
    specialCode,
    onKeywordChange,
    onSpecialCodeChange,
    onSearch,
}: Props) {
    const selectRef = useRef<HTMLSelectElement>(null)

    useEffect(() => {
        if (!selectRef.current) return
        const $ = (window as any).$
        if (!$) return

        const el = $(selectRef.current)

        el.select2({
            width: "100%",
            placeholder: "Select",
            allowClear: true,
        })
        el.val(specialCode).trigger("change")
        el.on("change", function (e: any) {
            onSpecialCodeChange(e.target.value)
        })
        return () => {
            el.select2("destroy")
        }
    }, [])

    useEffect(() => {
        const $ = (window as any).$
        if (!selectRef.current || !$) return

        $(selectRef.current).val(specialCode).trigger("change")
    }, [specialCode])

    return (
        <div className="search-input-container">
            {/* keyword */}
            <div className="input-group mb-3">
                <label />
                <input
                    type="text"
                    id="keyword"
                    name="keyword"
                    placeholder="Pers No."
                    value={keyword}
                    onChange={(e) => onKeywordChange(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && onSearch()}
                />
            </div>

            {/* select2 */}
            <div className="input-group mb-3">
                <select
                    ref={selectRef}
                    id="specialCode"
                    name="specialCode"
                    defaultValue={specialCode}
                    style={{ visibility: "hidden" }}
                >
                    <option value=""></option>
                    <option value="ALL">ALL</option>
                    {mockSpecialCodes.map((s) => (
                        <option key={s.code} value={s.code}>
                            {s.code} : {s.desc}
                        </option>
                    ))}
                </select>
            </div>

            {/* button */}
            <div className="input-group mb-3">
                <button
                    type="button"
                    className="button primary"
                    onClick={onSearch}
                >
                    Search
                </button>
            </div>
        </div>
    )
}