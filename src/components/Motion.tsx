'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { initSite } from '@/lib/motion';

export default function Motion() {
  const path = usePathname();
  useEffect(() => initSite(document), [path]);
  return null;
}
