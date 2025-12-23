'use client';

import React from 'react';
import { Button } from 'baseui/button';
import { Heading, HeadingLevel } from 'baseui/heading';
import { useRouter } from 'next/navigation';

export default function LandingPage() {
  const router = useRouter();

  return (
    <div style={{ fontFamily: 'var(--font-inter)', color: '#171717', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', borderBottom: '1px solid #eee' }}>
        <div style={{ fontFamily: 'var(--font-lora)', fontSize: '24px', fontWeight: 'bold', color: '#4B2C5E' }}>
          Echo
        </div>
        <div>
          <Button onClick={() => router.push('/login')} kind="tertiary" style={{ marginRight: '12px' }}>
            Login
          </Button>
          <Button onClick={() => router.push('/register')}>
            Join Now
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ backgroundColor: '#FBF8FD', padding: '80px 20px', textAlign: 'center', flex: 1 }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <HeadingLevel>
            <Heading style={{ fontFamily: 'var(--font-lora)', fontSize: '48px', color: '#4B2C5E', marginBottom: '24px' }}>
              The Professional Network for Licensed Clinicians
            </Heading>
          </HeadingLevel>
          <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#555', marginBottom: '40px' }}>
            Echo is a verified, secure space for therapists to collaborate, find referrals, and access clinical resources. 
            No clients. No noise. Just professional connection.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <Button size="large" onClick={() => router.push('/register')}>
              Verify my NPI
            </Button>
            <Button size="large" kind="secondary" onClick={() => window.location.href = '#features'}>
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" style={{ padding: '80px 20px', backgroundColor: '#fff' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontFamily: 'var(--font-lora)', fontSize: '32px', marginBottom: '60px', color: '#333' }}>
            Built for Clinical Excellence
          </h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {/* Feature 1 */}
            <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '24px' }}>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '20px', fontFamily: 'var(--font-lora)' }}>Trust & Identity</h3>
              <p style={{ margin: 0, color: '#666', lineHeight: '1.5' }}>
                Every member is verified against the NPI registry. Trust that you are speaking with licensed professionals (LCSW, LMFT, PsyD, etc.) in a secure environment.
              </p>
            </div>

            {/* Feature 2 */}
            <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '24px' }}>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '20px', fontFamily: 'var(--font-lora)' }}>The Consult Wing</h3>
              <p style={{ margin: 0, color: '#666', lineHeight: '1.5' }}>
                Post clinical cases safely with PHI guardrails. Get perspective from peers, find coverage for your practice, or seek ethical guidance from our AI consultant.
              </p>
            </div>

            {/* Feature 3 */}
            <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '24px' }}>
              <h3 style={{ margin: '0 0 12px 0', fontSize: '20px', fontFamily: 'var(--font-lora)' }}>Ecosystem</h3>
              <p style={{ margin: 0, color: '#666', lineHeight: '1.5' }}>
                Access a shared vault of worksheets, track your CEU hours, and build your referral network with secure direct messaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#4B2C5E', color: 'white', padding: '40px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
             <span style={{ fontWeight: 'bold', fontFamily: 'var(--font-lora)', fontSize: '20px' }}>Echo</span>
             <span style={{ fontSize: '14px', opacity: 0.8 }}>© 2024 Echo Network. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
}
