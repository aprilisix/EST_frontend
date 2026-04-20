'use client';

import MyIDTableClient from './MyIDTableClient';
import type { RegisterExstaffModel } from '@/types/report-types';

interface Props {
  data: RegisterExstaffModel[];
  formAction: string;
}

export default function MyIDTableClientWrapper(props: Props) {
  return <MyIDTableClient {...props} />;
}