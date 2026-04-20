'use client';

import dynamic from 'next/dynamic';
import type { PaginationMeta } from '@/types/report-types';

const Pagination = dynamic(() => import('./Pagination'), { ssr: false });

interface Props {
  pagination: PaginationMeta;
  formAction: string;
  extraParams?: Record<string, string | undefined>;
}

export default function PaginationWrapper(props: Props) {
  return <Pagination {...props} />;
}