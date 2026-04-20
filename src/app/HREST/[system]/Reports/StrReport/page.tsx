import type { StrHistoryModel, StrReportFilters, PaginationMeta } from '@/types/report-types';
import ReportPageTitleWrapper from '@/components/reports/shared/ReportPageTitleWrapper';
import StrReportFilterClientWrapper from '@/components/reports/str/StrReportFilterClientWrapper';
import StrReportTableClientWrapper from '@/components/reports/str/StrReportTableClientWrapper';
import PaginationWrapper from '@/components/reports/shared/PaginationWrapper';

interface PageProps {
  params: Promise<{ system: string }>;
  searchParams: Promise<{
    startDate?: string;
    endDate?: string;
    paymentType?: string;
    ticketType?: string;
    couponStatus?: string;
    perNo?: string;
    sector?: string;
    station?: string;
    empLevel?: string;
    activeStaff?: string;
    currentPage?: string;
    perPage?: string;
  }>;
}

async function fetchStrReport(
  system: string,
  filters: StrReportFilters,
  page: number,
  perPage: number
): Promise<{ data: StrHistoryModel[]; pagination: PaginationMeta }> {
  // TODO: replace with real API call
  // e.g. const res = await fetch(`/api/${system}/Reports/StrReport`, { ... })
  const { mockStrReportData } = await import('@/data/mockReports');
  return {
    data: mockStrReportData,
    pagination: { currentPage: page, perPage, totalPages: 1, totalResults: mockStrReportData.length },
  };
}

export default async function StrReportPage({ params, searchParams }: PageProps) {
  const { system } = await params;
  const sp = await searchParams;
  const currentPage = parseInt(sp.currentPage ?? '1', 10);
  const perPage = parseInt(sp.perPage ?? '20', 10);

  const filters: StrReportFilters = {
    startDate: sp.startDate,
    endDate: sp.endDate,
    paymentType: sp.paymentType,
    ticketType: sp.ticketType,
    couponStatus: sp.couponStatus,
    perNo: sp.perNo,
    sector: sp.sector,
    station: sp.station,
    empLevel: sp.empLevel,
    activeStaff: sp.activeStaff,
  };

  const { data, pagination } = await fetchStrReport(system, filters, currentPage, perPage);

  const exportBaseUrl = `/HREST/${system}/Reports/StrReport`;

  return (
    <main className="report-str">
      <div id="loading-container" />

      <ReportPageTitleWrapper
        breadcrumb="Reports"
        title="STR Report"
        exportActions={[
          { label: 'Export as CSV',   action: 'export-csv',   formId: 'exportCSVForm',   url: exportBaseUrl, filters },
          { label: 'Export as Excel', action: 'export-excel', formId: 'exportExcelForm', url: exportBaseUrl, filters },
        ]}
      />

      <StrReportFilterClientWrapper
        initialFilters={filters}
        formAction={exportBaseUrl}
        currentPage={currentPage}
        perPage={perPage}
      />

      {/* Pagination (top) */}
      {data.length > 0 && (
        <PaginationWrapper pagination={pagination} formAction={exportBaseUrl} />
      )}

      {/* Table */}
      <div className="report-str-table">
        <div className="container">
          <div className="card-container">
            <StrReportTableClientWrapper data={data} />
          </div>
        </div>
      </div>
    </main>
  );
}