'use client';

import { useRef, useState, useEffect } from 'react';

interface ExportAction {
  label: string;
  /** hidden field value for `action` */
  action: string;
  formId: string;
  url: string;
  /** current filter values to embed as hidden inputs */
  filters: Record<string, string | boolean | undefined>;
}

interface ReportPageTitleProps {
  breadcrumb?: string;
  title: string;
  exportActions?: ExportAction[];
}

const ChevronRight = () => (
  <svg width="6" height="11" viewBox="0 0 6 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd" clipRule="evenodd"
      d="M0.125526 0.612651C0.292893 0.46245 0.56425 0.46245 0.731617 0.612651L5.87447 5.22804C6.04184 5.37824 6.04184 5.62176 5.87447 5.77196L0.731617 10.3873C0.56425 10.5376 0.292893 10.5376 0.125526 10.3873C-0.0418419 10.2371 -0.0418419 9.99362 0.125526 9.84342L4.96534 5.5L0.125526 1.15658C-0.0418419 1.00638 -0.0418419 0.762853 0.125526 0.612651Z"
      fill="#212529"
    />
  </svg>
);

const ChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clipPath="url(#clip0_export)">
      <rect width="12" height="12" fill="white" fillOpacity="0.01" />
      <path d="M1.5 3.75L6 8.25L10.5 3.75" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <clipPath id="clip0_export"><rect width="12" height="12" fill="white" /></clipPath>
    </defs>
  </svg>
);

export default function ReportPageTitle({
  breadcrumb = 'Reports',
  title,
  exportActions = [],
}: ReportPageTitleProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleExport = (formId: string) => {
    const form = document.getElementById(formId) as HTMLFormElement | null;
    if (form) form.submit();
    setDropdownOpen(false);
  };

  return (
    <>
      {/* Title bar */}
      <div className="page-title">
        <div className="container">
          <div>
            <h5>
               {/* Breadcrumb + Title */}
              <span>{breadcrumb}</span>{' '}
              <span><ChevronRight /></span>{' '}
              <span>{title}</span>
            </h5>
          </div>

            {/* Export Dropdown*/}
          {exportActions.length > 0 && (
            <div className="button-dropdown-group" ref={dropdownRef}>
              <button
                className="button dropdown"
                type="button"
                onClick={() => setDropdownOpen((v) => !v)}
              >
                <span>Export</span> <span><ChevronDown /></span>
              </button>

              {/* Dropdown List */}
              {dropdownOpen && (
                <ul>
                  {exportActions.map((ea) => (
                    <li key={ea.formId}>
                      <button
                        className="button ghost"
                        type="button"
                        onClick={() => handleExport(ea.formId)}
                      >
                        {ea.label}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Hidden export forms — rendered outside the title bar to avoid nesting */}
      {exportActions.map((ea) => (
        <form
          key={ea.formId}
          id={ea.formId}
          action={ea.url}
          method="post"
          style={{ display: 'none' }}
        >
          <input type="hidden" name="action" value={ea.action} />
          {Object.entries(ea.filters).map(([key, value]) =>
            value !== undefined ? (
              <input
                key={key}
                type="hidden"
                name={key}
                value={String(value)}
              />
            ) : null
          )}
        </form>
      ))}
    </>
  );
}