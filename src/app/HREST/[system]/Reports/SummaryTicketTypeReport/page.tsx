import type {
  SummaryTicketTypeModel,
  SummaryReportFilters,
} from '@/types/report-types';
import ReportPageTitleWrapper from '@/components/reports/shared/ReportPageTitleWrapper';
import SummaryFilterClientWrapper from '@/components/reports/summary/SummaryFilterClientWrapper';
import SummaryTableClientWrapper from '@/components/reports/summary/SummaryTableClientWrapper';

interface PageProps {
  params: Promise<{ system: string }>;
  searchParams: Promise<{
    startDate?: string;
    endDate?: string;
    ticketType?: string;
  }>;
}

interface SummaryReportResult {
  domesticData: SummaryTicketTypeModel[];
  internationalData: SummaryTicketTypeModel[];
  totalDomestic?: SummaryTicketTypeModel;
  totalInternational?: SummaryTicketTypeModel;
  ticketTypeList: string[];
}

async function fetchSummaryReport(
  system: string,
  filters: SummaryReportFilters
): Promise<SummaryReportResult> {
  // TODO: replace with real API call
  const { mockSummaryDomestic, mockSummaryInternational } = await import('@/data/mockReports');

  // Compute totals
  const sumField = (rows: SummaryTicketTypeModel[], field: keyof SummaryTicketTypeModel) =>
    rows.reduce((acc, r) => acc + parseFloat(r[field] as string || '0'), 0).toFixed(2);

  const totalDomestic: SummaryTicketTypeModel = {
    ticketType: 'Total',
    activePerNo:   sumField(mockSummaryDomestic, 'activePerNo'),
    activeCoupon:  sumField(mockSummaryDomestic, 'activeCoupon'),
    activeAmount:  sumField(mockSummaryDomestic, 'activeAmount'),
    exStaffPerNo:  sumField(mockSummaryDomestic, 'exStaffPerNo'),
    exStaffCoupon: sumField(mockSummaryDomestic, 'exStaffCoupon'),
    exStaffAmount: sumField(mockSummaryDomestic, 'exStaffAmount'),
    totalPerNo:    sumField(mockSummaryDomestic, 'totalPerNo'),
    totalCoupon:   sumField(mockSummaryDomestic, 'totalCoupon'),
    totalAmount:   sumField(mockSummaryDomestic, 'totalAmount'),
  };

  const totalInternational: SummaryTicketTypeModel = {
    ticketType: 'Total',
    activePerNo:   sumField(mockSummaryInternational, 'activePerNo'),
    activeCoupon:  sumField(mockSummaryInternational, 'activeCoupon'),
    activeAmount:  sumField(mockSummaryInternational, 'activeAmount'),
    exStaffPerNo:  sumField(mockSummaryInternational, 'exStaffPerNo'),
    exStaffCoupon: sumField(mockSummaryInternational, 'exStaffCoupon'),
    exStaffAmount: sumField(mockSummaryInternational, 'exStaffAmount'),
    totalPerNo:    sumField(mockSummaryInternational, 'totalPerNo'),
    totalCoupon:   sumField(mockSummaryInternational, 'totalCoupon'),
    totalAmount:   sumField(mockSummaryInternational, 'totalAmount'),
  };

  const allTicketTypes = [
    ...new Set([
      ...mockSummaryDomestic.map((r) => r.ticketType),
      ...mockSummaryInternational.map((r) => r.ticketType),
    ]),
  ];

  return {
    domesticData: mockSummaryDomestic,
    internationalData: mockSummaryInternational,
    totalDomestic,
    totalInternational,
    ticketTypeList: allTicketTypes,
  };
}

export default async function SummaryTicketTypeReportPage({ params, searchParams }: PageProps) {
  const { system } = await params;
  const sp = await searchParams;

  const filters: SummaryReportFilters = {
    startDate: sp.startDate,
    endDate: sp.endDate,
    ticketType: sp.ticketType,
  };

  const result = await fetchSummaryReport(system, filters);
  const exportBaseUrl = `/HREST/${system}/Reports/SummaryTicketTypeReport`;

  return (
    <main className="report-str">
      <ReportPageTitleWrapper
        breadcrumb="Reports"
        title="Summary Ticket Type Report"
        exportActions={[
          { label: 'Export as CSV',   action: 'export-csv',   formId: 'exportCSVForm',   url: exportBaseUrl, filters },
          { label: 'Export as Excel', action: 'export-excel', formId: 'exportExcelForm', url: exportBaseUrl, filters },
        ]}
      />

      <SummaryFilterClientWrapper
        initialFilters={filters}
        ticketTypeList={result.ticketTypeList}
        formAction={exportBaseUrl}
      />

      <SummaryTableClientWrapper
        domesticData={result.domesticData}
        internationalData={result.internationalData}
        totalDomestic={result.totalDomestic}
        totalInternational={result.totalInternational}
      />
    </main>
  );
}