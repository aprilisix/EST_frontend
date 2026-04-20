'use client';

import dynamic from 'next/dynamic';
import type { StrReportFilters } from '@/types/report-types';

const StrReportFilterClient = dynamic(
  () => import('./StrReportFilterClient'),
  { ssr: false }
);

interface Props {
  initialFilters: StrReportFilters;
  formAction: string;
  currentPage: number;
  perPage: number;
}

export default function StrReportFilterClientWrapper(props: Props) {
  return <StrReportFilterClient {...props} />;
}