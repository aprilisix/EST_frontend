'use client';

import dynamic from 'next/dynamic';
import type { SummaryTicketTypeModel } from '@/types/report-types';

const SummaryTableClient = dynamic(
  () => import('./SummaryTableClient'),
  { ssr: false }
);

interface Props {
  domesticData: SummaryTicketTypeModel[];
  internationalData: SummaryTicketTypeModel[];
  totalDomestic?: SummaryTicketTypeModel;
  totalInternational?: SummaryTicketTypeModel;
}

export default function SummaryTableClientWrapper(props: Props) {
  return <SummaryTableClient {...props} />;
}