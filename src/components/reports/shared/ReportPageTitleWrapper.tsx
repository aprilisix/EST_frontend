'use client';

import dynamic from 'next/dynamic';

const ReportPageTitle = dynamic(
  () => import('./ReportPageTitle'),
  { ssr: false }
);

interface ExportAction {
  label: string;
  action: string;
  formId: string;
  url: string;
  filters: Record<string, string | boolean | undefined>;
}

interface Props {
  breadcrumb?: string;
  title: string;
  exportActions?: ExportAction[];
}

export default function ReportPageTitleWrapper(props: Props) {
  return <ReportPageTitle {...props} />;
}