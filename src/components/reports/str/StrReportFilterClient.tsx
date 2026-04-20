'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { StrReportFilters } from '@/types/report-types';

declare const $: any;

interface Props {
  initialFilters: StrReportFilters;
  formAction: string;
  currentPage: number;
  perPage: number;
}

export default function StrReportFilterClient({
  initialFilters,
  formAction,
  perPage,
}: Props) {
  const router = useRouter();
  const [filters, setFilters] = useState<StrReportFilters>(initialFilters);

  // init plugin
  useEffect(() => {
    if (typeof window === "undefined") return;

    // select2
    if ($ && $(".select-2").length) {
      $(".select-2").select2({
        width: "100%",
      });
    }

    // flatpickr แยก 2 ช่อง
    if ((window as any).flatpickr) {
      (window as any).flatpickr(".datepicker", {
        dateFormat: "Y-m-d",
      });
    }

  }, []);

  const set = (key: keyof StrReportFilters) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setFilters((prev) => ({ ...prev, [key]: e.target.value as string }));

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.set('currentPage', '1');
    params.set('perPage', String(perPage));
   Object.entries(filters).forEach(([k, v]) => {
  if (v !== undefined && v !== null && v !== '') 
    params.set(k, String(v));
});
    router.push(`${formAction}?${params.toString()}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="container">
      <div className="card-container">
        <div className="search-input-group" onKeyDown={handleKeyDown}>
          
          {/* Date Range */}
          <div className="input-group">
            <label>
              <span>Issue Date Range</span>
              <span className="required">*</span>
            </label>

            <div className="date-range-container">
              <input
                type="text"
                className="datepicker"
                placeholder="Start Date"
                value={filters.startDate ?? ""}
                onChange={set("startDate")}
              />

              <input
                type="text"
                className="datepicker"
                placeholder="End Date"
                value={filters.endDate ?? ""}
                onChange={set("endDate")}
              />
            </div>
          </div>

          {/* Active Staff */}
          <div className="input-group">
            <label><span>Active/EX-Staff</span></label>
            <select
              className="select-2"
              value={filters.activeStaff ?? ""}
              onChange={set("activeStaff")}
            >
              <option value="">Select</option>
              <option value="ALL">All</option>
              <option value="Y">Active Staff</option>
              <option value="N">EX-Staff</option>
            </select>
          </div>

          {/* Ticket Type */}
          <div className="input-group">
            <label><span>Ticket type</span></label>
            <select
              className="select-2"
              value={filters.ticketType ?? ""}
              onChange={set("ticketType")}
            >
              <option value="">Select</option>
              <option value="All">All</option>
              <option value="S1100">S1100</option>
              <option value="S2100">S2100</option>
              <option value="R1100">R1100</option>
              <option value="R2100">R2100</option>
              <option value="R2100-MSP">R2100-MSP</option>
              <option value="ZLR1">ZLR1</option>
              <option value="ZLR1C">ZLR1C</option>
              <option value="ZLR1U">ZLR1U</option>
              <option value="ZLR2">ZLR2</option>
              <option value="ZLR2C">ZLR2C</option>
              <option value="ZLR2U">ZLR2U</option>
              <option value="ZHR2">ZHR2</option>
              <option value="ZHR2C">ZHR2C</option>
              <option value="ZHR2U">ZHR2U</option>
            </select>
          </div>

          {/* Personnel Number */}
          <div className="input-group">
            <label><span>Personnel Number</span></label>
            <input
              type="text"
              value={filters.perNo ?? ""}
              onChange={set("perNo")}
            />
          </div>

          {/* Sector */}
          <div className="input-group">
            <label><span>Sector</span></label>
            <input
              type="text"
              value={filters.sector ?? ""}
              onChange={set("sector")}
            />
          </div>

          {/* Zone */}
          <div className="input-group">
            <label><span>Zone</span></label>
            <select
              className="select-2"
              value={filters.station ?? ""}
              onChange={set("station")}
            >
              <option value="">Select</option>
              <option value="ALL">All</option>
              <option value="I">Inter</option>
              <option value="D">Dom</option>
            </select>
          </div>

          {/* Level */}
          <div className="input-group">
            <label><span>Level</span></label>
            <input
              type="text"
              value={filters.empLevel ?? ""}
              onChange={set("empLevel")}
            />
          </div>

          {/* Button */}
          <div className="input-group">
            <button
              type="button"
              className="button primary"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}