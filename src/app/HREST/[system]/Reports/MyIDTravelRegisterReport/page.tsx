import type {
  RegisterExstaffModel,
  StaffFamilyModel,
  MyIDFilters,
  PaginationMeta,
} from '@/types/report-types';
import ReportPageTitleWrapper from '@/components/reports/shared/ReportPageTitleWrapper';
import MyIDFilterClientWrapper from '@/components/reports/myid/MyIDFilterClientWrapper';
import MyIDTableClientWrapper from '@/components/reports/myid/MyIDTableClientWrapper';
import PaginationWrapper from '@/components/reports/shared/PaginationWrapper';

// Next.js 15 → params/searchParams เป็น Promise
interface PageProps {
  params: Promise<{ system: string }>;
  searchParams: Promise<{
    registerDate?: string;
    perNo?: string;
    function?: string;
    doe?: string;
    dot?: string;
    showOnlyNotRegister?: string;
    currentPage?: string;
    perPage?: string;
  }>;
}

async function fetchMyIDReport(
  system: string,
  filters: MyIDFilters,
  page: number,
  perPage: number
): Promise<{
  data: RegisterExstaffModel[];
  functionOptions: StaffFamilyModel[];
  pagination: PaginationMeta;
  formAction: string;
}> {
  // TODO: replace with real API call
  const { mockRegisterExStaff, mockFunctionOptions } = await import('@/data/mockReports');

  let filtered = [...mockRegisterExStaff];
  if (filters.showOnlyNotRegister) {
    filtered = filtered.filter((r) => !r.registerDate);
  }
  if (filters.perNo) {
    filtered = filtered.filter((r) =>
      r.perNo.toLowerCase().includes(filters.perNo!.toLowerCase())
    );
  }
  if (filters.registerDate) {
    filtered = filtered.filter((r) => r.registerDate === filters.registerDate);
  }
  if (filters.doe) {
    filtered = filtered.filter((r) => r.doe === filters.doe);
  }
  if (filters.dot) {
    filtered = filtered.filter((r) => r.dot === filters.dot);
  }

  const totalResults = filtered.length;
  const totalPages   = Math.ceil(totalResults / perPage) || 1;
  const start        = (page - 1) * perPage;
  const paged        = filtered.slice(start, start + perPage);

  return {
    data: paged,
    functionOptions: mockFunctionOptions,
    pagination: { currentPage: page, perPage, totalPages, totalResults },
    formAction: `/HREST/${system}/Reports/MyIDTravelRegisterReport`,
  };
}

export default async function MyIDTravelRegisterPage({ params, searchParams }: PageProps) {
  // Next.js 15: ต้อง await ทั้งคู่
  const { system } = await params;
  const sp          = await searchParams;

  const currentPage = parseInt(sp.currentPage ?? '1',  10);
  const perPage     = parseInt(sp.perPage     ?? '20', 10);

  const filters: MyIDFilters = {
    registerDate:        sp.registerDate,
    perNo:               sp.perNo,
    function:            sp.function,
    doe:                 sp.doe,
    dot:                 sp.dot,
    showOnlyNotRegister: sp.showOnlyNotRegister === 'on' || sp.showOnlyNotRegister === 'true',
  };

  const { data, functionOptions, pagination, formAction } =
    await fetchMyIDReport(system, filters, currentPage, perPage);

  const exportBaseUrl = `/HREST/${system}/Reports/MyIDTravelRegisterReport`;

  return (
    <main className="report-str">
      <div id="loading-container" />

      <ReportPageTitleWrapper
        breadcrumb="Reports"
        title="myIDTravel for EX-Staff"
        exportActions={[
          {
            label: 'Export as CSV',
            action: 'export-csv',
            formId: 'exportCSVForm',
            url: exportBaseUrl,
            filters: {
              registerDate:        filters.registerDate,
              perNo:               filters.perNo,
              function:            filters.function,
              doe:                 filters.doe,
              dot:                 filters.dot,
              showOnlyNotRegister: filters.showOnlyNotRegister ? 'on' : '',
            },
          },
          {
            label: 'Export as Excel',
            action: 'export-excel',
            formId: 'exportExcelForm',
            url: exportBaseUrl,
            filters: {
              registerDate:        filters.registerDate,
              perNo:               filters.perNo,
              function:            filters.function,
              doe:                 filters.doe,
              dot:                 filters.dot,
              showOnlyNotRegister: filters.showOnlyNotRegister ? 'on' : '',
            },
          },
        ]}
      />

      <MyIDFilterClientWrapper
        initialFilters={filters}
        functionOptions={functionOptions}
        formAction={exportBaseUrl}
        currentPage={currentPage}
        perPage={perPage}
      />

      <MyIDTableClientWrapper data={data} formAction={formAction} />

      {pagination.totalPages > 1 && (
        <div className="container" style={{ marginTop: '1rem' }}>
          <PaginationWrapper pagination={pagination} formAction={exportBaseUrl} />
        </div>
      )}
    </main>
  );
}