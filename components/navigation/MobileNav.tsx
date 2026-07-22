'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Home, Stethoscope, MessageSquare, Menu } from 'lucide-react';

export default function MobileNav() {
  const router = useRouter();
  const pathname = usePathname();

  // Hide on login/register/landing pages if needed, or keep for consistency?
  // Usually hide on auth pages.
  if (['/', '/login', '/register'].includes(pathname)) return null;

  const navItems = [
    { label: 'Hearth', icon: Home, path: '/hearth' },
    { label: 'Consult', icon: Stethoscope, path: '/consult' },
    { label: 'Messages', icon: MessageSquare, path: '/messages' }, // or referrals
    { label: 'Menu', icon: Menu, path: '/profile' }, // Fallback to profile or a dedicated menu
  ];

  return (
    <div className="md:hidden" style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: '#FFFFFF',
      borderTop: '1px solid #E2E2E2',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '12px 0 24px 0', // Extra padding for iOS home indicator
      zIndex: 1000,
      boxShadow: '0 -2px 10px rgba(0,0,0,0.05)'
    }}>
      {navItems.map((item) => {
        const isActive = pathname.startsWith(item.path);
        return (
          <button
            key={item.path}
            onClick={() => router.push(item.path)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              background: 'none',
              border: 'none',
              color: isActive ? '#4B2C5E' : '#717171',
              width: '100%',
            }}
          >
            <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span style={{ fontSize: '10px', marginTop: '4px', fontWeight: isActive ? 600 : 400 }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
