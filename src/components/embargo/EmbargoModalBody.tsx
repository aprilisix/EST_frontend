"use client"

import { useRef } from "react"
import { TICKET_TYPE_OPTIONS, mockCityCodeOptions } from "@/data/mockEmbargo"
import { DateInput } from "@/components/shared/DateInput"
import useSelect2Modal from "@/hooks/useSelect2Modal"
import { MultiSelectCheckbox } from "@/components/shared/MultiSelectCheckbox"
import { TwoLaneSelect } from "./TwoLaneSelect"


declare const flatpickr: (el: HTMLElement, options: Record<string, unknown>) => {
  destroy: () => void
  setDate: (date: string, trigger?: boolean) => void
  set: (opt: string, val: unknown) => void
}

interface EmbargoModalBodyProps {
  startDateId: string
  endDateId: string
  startDate: string
  endDate: string
  selectedTicketTypes: string[]
  recurring: boolean
  selectedCityCodes: string[]
  status: "Y" | "N"
  setStartDate: (v: string) => void
  setEndDate: (v: string) => void
  setSelectedTicketTypes: (v: string[]) => void
  setRecurring: (v: boolean) => void
  setSelectedCityCodes: (v: string[]) => void
  setStatus: (v: "Y" | "N") => void
  onStartFpReady?: (fp: ReturnType<typeof flatpickr>) => void
  onEndFpReady?: (fp: ReturnType<typeof flatpickr>) => void
  auditFields?: React.ReactNode
}

export function EmbargoModalBody({
  startDateId, endDateId,
  startDate, endDate,
  selectedTicketTypes, recurring, selectedCityCodes, status,
  setStartDate, setEndDate,
  setSelectedTicketTypes, setRecurring,
  setSelectedCityCodes, setStatus,
  onStartFpReady, onEndFpReady,
  auditFields,
}: EmbargoModalBodyProps) {
  const endFpRef = useRef<ReturnType<typeof flatpickr> | null>(null)
  const modalRef = useRef<HTMLDivElement>(null)
  useSelect2Modal(modalRef)

  return (
    <div ref={modalRef} className="container">
      <div className="row">
        <div className="col-12 col-sm-6">
          <DateInput
            id={startDateId} name="startDate" label="Start Date"
            value={startDate}
            onChange={(v) => { setStartDate(v); endFpRef.current?.set("minDate", v || null) }}
            onReady={onStartFpReady}
            required
          />
        </div>
        <div className="col-12 col-sm-6">
          <DateInput
            id={endDateId} name="endDate" label="End Date"
            value={endDate} onChange={setEndDate}
            onReady={(fp) => { endFpRef.current = fp; onEndFpReady?.(fp) }}
          />
        </div>

        <div className="col-12 col-sm-6" style={{ position: "relative" }}>
          <MultiSelectCheckbox
            name="ticketTypes"
            options={TICKET_TYPE_OPTIONS}
            value={selectedTicketTypes}
            onChange={setSelectedTicketTypes}
          />
        </div>

        <div className="col-12 col-sm-6">
          <div className="input-checkbox">
            <label>
              <input type="checkbox" name="recurring" value="Y"
                checked={recurring} onChange={(e) => setRecurring(e.target.checked)} />
              {" "}<span>Recurring</span>
            </label>
          </div>
        </div>
      </div>

      <div className="row">
        <TwoLaneSelect
          name="cityCodes"
          options={mockCityCodeOptions}
          value={selectedCityCodes}
          onChange={setSelectedCityCodes}
        />
      </div>

      <div className="row">
        <div className="col-12 col-sm-6">
          <div className="input-group">
            <label><span>Status</span></label>
            <select className="select-2" name="status"value={status}
              onChange={(e) => setStatus(e.target.value as "Y" | "N")}
              suppressHydrationWarning>
              <option value="Y">Active</option>
              <option value="N">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {auditFields}
    </div>
  )
}