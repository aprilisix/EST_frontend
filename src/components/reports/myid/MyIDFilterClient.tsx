'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type {
  MyIDFilters,
  StaffFamilyModel,
} from '@/types/report-types';

declare const $: any;

interface Props {
  initialFilters: MyIDFilters;
  functionOptions: StaffFamilyModel[];
  formAction: string;
  currentPage: number;
  perPage: number;
}

export default function MyIDFilterClient({
  initialFilters,
  functionOptions,
  formAction,
  perPage,
}: Props) {
  const router = useRouter();
  const [filters, setFilters] = useState<MyIDFilters>(initialFilters);

  // init plugin แบบ JSP
  useEffect(() => {
    if (typeof window === "undefined") return;

    // select2
    if ($ && $(".select-2").length) {
      const $els = $(".select-2");

      $els.select2({
        width: "100%",
        minimumResultsForSearch: Infinity, 
      });

      // sync ค่าเข้า React
      $els.on("change", function (e: any) {
        const name = e.target.name;
        const value = e.target.value;

        setFilters((prev) => ({
          ...prev,
          [name]: value,
        }));
      });
    }

    // flatpickr
    if ((window as any).flatpickr) {
      (window as any).flatpickr(".datepicker", {
        dateFormat: "Y-m-d",
      });
    }

  }, []);

  const setField = (key: keyof MyIDFilters) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setFilters((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.set('currentPage', '1');
    params.set('perPage', String(perPage));

    if (filters.registerDate) params.set('registerDate', filters.registerDate);
    if (filters.perNo) params.set('perNo', filters.perNo);
    if (filters.function) params.set('function', filters.function);
    if (filters.doe) params.set('doe', filters.doe);
    if (filters.dot) params.set('dot', filters.dot);
    if (filters.showOnlyNotRegister) params.set('showOnlyNotRegister', 'on');

    router.push(`${formAction}?${params.toString()}`);
  };

  return (
    <div className="container">
      <div className="card-container">

        <div className="search-input-group">

          {/* Register Date */}
          <div className="input-group">
            <label><span>Register Date</span></label>
            <input
              type="text"
              className="datepicker"
              name="registerDate"
              id="filter-registerDate"
              placeholder="Register Date"
              defaultValue={filters.registerDate ?? ""}
              onChange={setField('registerDate')}
            />
          </div>

          {/* Pers No */}
          <div className="input-group">
            <label><span>Pers No.</span></label>
            <input
              type="text"
              name="perNo"
              id="filter-perNo"
              defaultValue={filters.perNo ?? ""}
              onChange={setField('perNo')}
            />
          </div>

          {/* Function */}
          <div className="input-group">
            <label><span>Function</span></label>
            <select
              className="select-2"
              name="function"
              id="filter-function"
              defaultValue={filters.function ?? ""}
            >
              <option value="" disabled>Select</option>
              <option value="All">All</option>
              {functionOptions.map((opt) => (
                <option
                  key={opt.departmentDescGlobal}
                  value={opt.departmentDescGlobal}
                >
                  {opt.departmentDescGlobal}
                </option>
              ))}
            </select>
          </div>

          {/* DOE */}
          <div className="input-group">
            <label><span>DOE</span></label>
            <input
              type="text"
              className="datepicker"
              name="doe"
              id="filter-doe"
              placeholder="DOE"
              defaultValue={filters.doe ?? ""}
              onChange={setField('doe')}
            />
          </div>

          {/* DOT */}
          <div className="input-group">
            <label><span>DOT</span></label>
            <input
              type="text"
              className="datepicker"
              name="dot"
              id="filter-dot"
              placeholder="DOT"
              defaultValue={filters.dot ?? ""}
              onChange={setField('dot')}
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

        {/* Checkbox */}
        <div className="option">
          <label>
            <input
              type="checkbox"
              name="showOnlyNotRegister"
              id="filter-showOnlyNotRegister"
              defaultChecked={filters.showOnlyNotRegister ?? false}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  showOnlyNotRegister: e.target.checked,
                }))
              }
            />{' '}
            Show Only Not Registered
          </label>
        </div>

      </div>
    </div>
  );
}