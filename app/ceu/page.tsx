'use client';

import dynamic from 'next/dynamic';

const CEUTracker = dynamic(() => import('./ceu-tracker'), {
  ssr: false,
});

export default function CEUPage() {
  return <CEUTracker />;
}
