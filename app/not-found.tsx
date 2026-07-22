'use client';

import React from 'react';
import { Button } from 'baseui/button';
import { Heading, HeadingLevel } from 'baseui/heading';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '80vh',
      textAlign: 'center',
      padding: '20px',
      color: '#4B2C5E'
    }}>
      <HeadingLevel>
        <Heading style={{ fontFamily: 'var(--font-lora)', fontSize: '64px', marginBottom: '16px' }}>404</Heading>
      </HeadingLevel>
      
      <h2 style={{ fontSize: '24px', marginBottom: '24px', fontWeight: 'normal' }}>
        Avoidance Behavior Detected
      </h2>
      
      <p style={{ maxWidth: '500px', lineHeight: '1.6', marginBottom: '40px', color: '#555' }}>
        The page you are looking for seems to be practicing avoidance strategies. 
        It simply cannot be found right now.
      </p>

      <div style={{ display: 'flex', gap: '16px' }}>
        <Button onClick={() => router.back()} kind="secondary">
          Go Back
        </Button>
        <Button onClick={() => router.push('/hearth')}>
          Return to Hearth
        </Button>
      </div>
    </div>
  );
}
