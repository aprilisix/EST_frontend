'use client';

import dynamic from 'next/dynamic';
import type { StrHistoryModel } from '@/types/report-types';

const StrReportTableClient = dynamic(
  () => import('./StrReportTableClient'),
  { ssr: false }
);

interface Props {
  data: StrHistoryModel[];
}

export default function StrReportTableClientWrapper({ data }: Props) {
  return <StrReportTableClient data={data} />;
}