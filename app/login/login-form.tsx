'use client';

import React, { useState } from 'react';
import { FormControl } from 'baseui/form-control';
import { Input } from 'baseui/input';
import { Button } from 'baseui/button';
import { Heading, HeadingLevel } from 'baseui/heading';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import { sendMagicLink } from '@/app/actions/auth-magic';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [method, setMethod] = useState<'magic' | 'password'>('magic');
  
  // Magic Link State
  const [email, setEmail] = useState('');
  const [magicSent, setMagicSent] = useState(false);

  // Password State
  const [npi, setNpi] = useState('');
  const [password, setPassword] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [showMfa, setShowMfa] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-login if token is present
  React.useEffect(() => {
      const token = searchParams.get('token');
      if (token) {
          handleMagicLogin(token);
      }
  }, [searchParams]);

  const handleMagicLogin = async (token: string) => {
      setLoading(true);
      try {
          const result = await signIn('credentials', { token, redirect: false });
          if (result?.error) {
              setError('Invalid or expired link.');
          } else {
              router.push('/profile');
          }
      } catch (err) {
          setError('Login failed');
      } finally {
          setLoading(false);
      }
  };

  const handleSendMagicLink = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      setError('');
      try {
          const res = await sendMagicLink(email);
          if (res.success) {
              setMagicSent(true);
          } else {
              setError(res.error || 'Failed to send');
          }
      } catch (err) {
          setError('Error sending link');
      } finally {
          setLoading(false);
      }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        npi,
        password,
        code: mfaCode, 
        redirect: false,
      });

      if (result?.error) {
        if (result.error.includes('MFA_REQUIRED')) {
            setShowMfa(true);
            setError(''); 
        } else if (result.error.includes('MFA_INVALID')) {
            setError('Invalid Authentication Code');
        } else {
            setError('Invalid credentials.');
        }
      } else {
        router.push('/profile');
      }
    } catch (err: any) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: '20px' }}>
      <div style={{ 
        width: '100%', 
        maxWidth: '400px', 
        backgroundColor: 'white', 
        borderRadius: '8px', 
        boxShadow: '0 4px 16px rgba(0,0,0,0.1)', 
        padding: '32px' 
      }}>
        <HeadingLevel>
          <Heading style={{ marginBottom: '24px', textAlign: 'center' }}>
              {method === 'magic' ? 'Sign In' : 'Clinician Login'}
          </Heading>
        </HeadingLevel>
        
        {error && (
            <div style={{ marginBottom: '16px', color: 'red', backgroundColor: '#fff0f0', padding: '8px', borderRadius: '4px' }}>
                {error}
            </div>
        )}

        {method === 'magic' ? (
            magicSent ? (
                <div style={{ textAlign: 'center' }}>
                    <p>Check your email (<strong>{email}</strong>) for the login link.</p>
                    <Button kind="secondary" onClick={() => setMagicSent(false)} style={{ marginTop: '16px' }}>Try again</Button>
                </div>
            ) : (
                <form onSubmit={handleSendMagicLink}>
                    <FormControl label="Email Address">
                        <Input
                            value={email}
                            onChange={(e) => setEmail(e.currentTarget.value)}
                            placeholder="name@clinic.com"
                            required
                            type="email"
                        />
                    </FormControl>
                    <Button isLoading={loading} style={{ width: '100%', marginTop: '12px' }}>
                        Send Magic Link
                    </Button>
                     <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '14px' }}>
                        <span style={{ color: '#0070f3', cursor: 'pointer' }} onClick={() => setMethod('password')}>
                            Or sign in with Password (NPI)
                        </span>
                    </div>
                </form>
            )
        ) : (
             <form onSubmit={handlePasswordSubmit}>
                {!showMfa && (
                    <>
                        <FormControl label="NPI Number">
                            <Input
                            value={npi}
                            onChange={(e) => setNpi(e.currentTarget.value)}
                            placeholder="10-digit NPI"
                            required
                            />
                        </FormControl>
                        <FormControl label="Password">
                            <Input
                            value={password}
                            onChange={(e) => setPassword(e.currentTarget.value)}
                            type="password"
                            required
                            />
                        </FormControl>
                    </>
                )}

                {showMfa && (
                    <FormControl label="Authenticator Code" caption="Enter the 6-digit code from your app">
                        <Input
                        value={mfaCode}
                        onChange={(e) => setMfaCode(e.currentTarget.value)}
                        placeholder="123456"
                        required
                        autoFocus
                        />
                    </FormControl>
                )}

                <Button isLoading={loading} style={{ width: '100%', marginTop: '12px' }}>
                    {showMfa ? 'Verify Code' : 'Sign In'}
                </Button>
                
                 <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '14px' }}>
                    <span style={{ color: '#0070f3', cursor: 'pointer' }} onClick={() => setMethod('magic')}>
                        Back to Email Login
                    </span>
                </div>
            </form>
        )}
        
         <div style={{ marginTop: '24px', textAlign: 'center', borderTop: '1px solid #eee', paddingTop: '16px' }}>
            <a href="/register" style={{ textDecoration: 'none', color: '#666', fontSize: '14px' }}>
                 New to Echo? Create an account
            </a>
          </div>

      </div>
    </div>
  );
}
