'use client';
import dynamic from 'next/dynamic';

const EthicsChat = dynamic(() => import('./ethics-chat'), { ssr: false });

export default function EthicsPage() {
  return <EthicsChat />;
}
