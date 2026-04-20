'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { SummaryReportFilters } from '@/types/report-types';

declare const $: any;

interface Props {
  initialFilters: SummaryReportFilters;
  ticketTypeList: string[];
  formAction: string;
}

export default function SummaryFilterClient({
  initialFilters,
  ticketTypeList,
  formAction,
}: Props) {
  const router = useRouter();
  const [filters, setFilters] = useState<SummaryReportFilters>(initialFilters);

  // init plugin + sync select2
  useEffect(() => {
    if (typeof window === "undefined") return;

    // select2
    if ($ && $(".select-2").length) {
      const $el = $(".select-2");

      $el.select2({
        width: "100%",
      });

      // sync select2 -> React
      $el.on("change", function (e: any) {
        const value = e.target.value;

        setFilters((prev) => ({
          ...prev,
          ticketType: value,
        }));
      });
    }

    // datepicker
    if ((window as any).flatpickr) {
      (window as any).flatpickr(".datepicker", {
        dateFormat: "Y-m-d",
      });
    }

  }, []);

    // Helper: set input field
  const set = (key: keyof SummaryReportFilters) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setFilters((prev) => ({ ...prev, [key]: e.target.value as string }));

    // Function: Search
  const handleSearch = () => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
  if (v !== undefined && v !== null && v !== '') 
    params.set(k, String(v));
});
    router.push(`${formAction}?${params.toString()}`);
  };

  return (
    <div className="container">
      <div className="card-container">
        <div className="search-input-group">

          {/* Period */}
          <div className="input-group">
            <label>
              <span>Period</span>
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

          {/* Ticket Type*/}
          <div className="input-group">
            <label><span>Ticket Type</span></label>
            <select
              className="select-2"
              defaultValue={filters.ticketType ?? "All"} // ใช้ defaultValue
            >
              <option value="All">All</option>
              {ticketTypeList.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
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