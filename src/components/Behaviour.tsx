'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { initSite } from '@/lib/behaviour';

export default function Behaviour() {
  const path = usePathname();
  useEffect(() => initSite(document), [path]);
  return null;
}
