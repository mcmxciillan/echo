'use client';

import React, { useState } from 'react';
import { Button, KIND } from 'baseui/button';
import { Modal, ModalHeader, ModalBody, ModalFooter, ModalButton } from 'baseui/modal';
import { FormControl } from 'baseui/form-control';
import { Input } from 'baseui/input';
import { generateMFASecret, verifyAndEnableMFA } from '@/app/actions/auth';
import { Tag, KIND as TagKIND } from 'baseui/tag';

export default function MfaSetup({ isEnabled }: { isEnabled?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<'INITIAL' | 'SCAN' | 'SUCCESS'>('INITIAL');
  const [secret, setSecret] = useState('');
  const [qrCode, setQrCode] = useState('');
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [enabledState, setEnabledState] = useState(isEnabled);

  const startSetup = async () => {
      setLoading(true);
      setError('');
      try {
          const data = await generateMFASecret();
          setSecret(data.secret);
          setQrCode(data.qrCode);
          setStep('SCAN');
          setIsOpen(true);
      } catch (e) {
          alert('Failed to start MFA setup');
      } finally {
          setLoading(false);
      }
  };

  const verify = async () => {
      setLoading(true);
      setError('');
      try {
          const result = await verifyAndEnableMFA(token, secret);
          if (result.success) {
              setStep('SUCCESS');
              setEnabledState(true);
          } else {
              setError(result.error || 'Verification failed');
          }
      } catch (e) {
          setError('Error verifying code');
      } finally {
          setLoading(false);
      }
  };

  const close = () => {
      setIsOpen(false);
      setStep('INITIAL');
      setToken('');
      setSecret('');
  }

  return (
    <div style={{ marginTop: '32px', borderTop: '1px solid #eee', paddingTop: '24px' }}>
      <h3 style={{ margin: '0 0 16px' }}>Safety & Security</h3>
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', border: '1px solid #eee', borderRadius: '8px' }}>
          <div>
              <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>Two-Factor Authentication (2FA)</div>
              <div style={{ fontSize: '14px', color: '#666' }}>
                  Secure your account with an authenticator app (Google Auth, Authy, etc).
              </div>
          </div>
          <div>
              {enabledState ? (
                  <Tag closeable={false} kind={TagKIND.positive}>Enabled</Tag>
              ) : (
                  <Button size="compact" onClick={startSetup} isLoading={loading}>
                      Enable 2FA
                  </Button>
              )}
          </div>
      </div>

      <Modal isOpen={isOpen} onClose={close} closeable={false}>
          <ModalHeader>Setup Two-Factor Authentication</ModalHeader>
          <ModalBody>
              {step === 'SCAN' && (
                  <div style={{ textAlign: 'center' }}>
                      <p>1. Scan this QR Code with your Authenticator App</p>
                      {qrCode && <img src={qrCode} alt="MFA QR Code" style={{ maxWidth: '200px', margin: '16px auto' }} />}
                      
                      <p>2. Enter the 6-digit code provided by the app</p>
                      <FormControl error={error}>
                        <Input 
                            value={token}
                            onChange={e => setToken(e.currentTarget.value)}
                            placeholder="123456"
                            autoFocus
                        />
                      </FormControl>
                  </div>
              )}

              {step === 'SUCCESS' && (
                 <div style={{ textAlign: 'center', color: 'green' }}>
                     <h4>Success!</h4>
                     <p>Two-Factor Authentication is now enabled.</p>
                 </div>
              )}
          </ModalBody>
          <ModalFooter>
              {step === 'SCAN' && (
                  <>
                    <ModalButton kind={KIND.tertiary} onClick={close}>Cancel</ModalButton>
                    <ModalButton onClick={verify} isLoading={loading}>Verify & Enable</ModalButton>
                  </>
              )}
              {step === 'SUCCESS' && (
                  <ModalButton onClick={close}>Done</ModalButton>
              )}
          </ModalFooter>
      </Modal>
    </div>
  );
}
