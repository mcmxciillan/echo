'use client';

import React, { useEffect } from 'react';
import { Button } from 'baseui/button';
import { Heading, HeadingLevel } from 'baseui/heading';
import { useRouter } from 'next/navigation';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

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
        <Heading style={{ fontFamily: 'var(--font-lora)', fontSize: '48px', marginBottom: '16px' }}>System Crisis</Heading>
      </HeadingLevel>
      
      <h2 style={{ fontSize: '20px', marginBottom: '24px', fontWeight: 'normal' }}>
        Our server is processing some trauma.
      </h2>
      
      <p style={{ maxWidth: '500px', lineHeight: '1.6', marginBottom: '40px', color: '#555' }}>
        We are encountering an internal breakdown. We recommend a brief grounding exercise 
        while our engineers perform some cognitive restructuring on the code.
      </p>

      <div style={{ display: 'flex', gap: '16px' }}>
        <Button onClick={() => reset()} kind="secondary">
          Try Again
        </Button>
        <Button onClick={() => router.push('/hearth')}>
          Return to Hearth
        </Button>
      </div>
    </div>
  );
}
