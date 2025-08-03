"use client";

import EditUser from '@/src/components/editUser/EditUser';
import { useParams } from 'next/navigation';

export default function Page() {
debugger
    const params = useParams();
  const id = params?.id as string;

  return <EditUser userId={id} />;
}
