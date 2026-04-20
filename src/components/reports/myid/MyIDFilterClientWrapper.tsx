'use client';

import dynamic from 'next/dynamic';
import type { MyIDFilters, StaffFamilyModel } from '@/types/report-types';

const MyIDFilterClient = dynamic(
  () => import('./MyIDFilterClient'),
  { ssr: false }
);

interface Props {
  initialFilters: MyIDFilters;
  functionOptions: StaffFamilyModel[];
  formAction: string;
  currentPage: number;
  perPage: number;
}

export default function MyIDFilterClientWrapper(props: Props) {
  return <MyIDFilterClient {...props} />;
}