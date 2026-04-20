'use client';

import dynamic from 'next/dynamic';
import type { SummaryReportFilters } from '@/types/report-types';

const SummaryFilterClient = dynamic(
  () => import('./SummaryFilterClient'),
  { ssr: false }
);

interface Props {
  initialFilters: SummaryReportFilters;
  ticketTypeList: string[];
  formAction: string;
}

export default function SummaryFilterClientWrapper(props: Props) {
  return <SummaryFilterClient {...props} />;
}