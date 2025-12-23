'use client';

import React, { useState, useEffect } from 'react';
import { Heading, HeadingLevel } from 'baseui/heading';
import { Button } from 'baseui/button';
import { Input } from 'baseui/input';
import { Select } from 'baseui/select';
import { logHours, getLogs } from '@/app/actions/supervision';
import dynamic from 'next/dynamic';
import { CertificatePDF } from '@/components/supervision/CertificatePDF';
import { useSession } from 'next-auth/react';

// Dynamically import PDFDownloadLink to avoid server-side rendering issues
const PDFDownloadLink = dynamic(
  () => import('@react-pdf/renderer').then((mod) => mod.PDFDownloadLink),
  { ssr: false, loading: () => <Button size="compact" disabled>Loading PDF...</Button> }
);

export default function SupervisionTracker() {
  const { data: session } = useSession();
  const [mode, setMode] = useState<'Supervisee' | 'Supervisor'>('Supervisee');
  
  // Supervisee State
  const [logs, setLogs] = useState<any[]>([]);
  const [hours, setHours] = useState('');
  const [type, setType] = useState([]);
  const [notes, setNotes] = useState('');

  // Supervisor State
  const [superviseeEmail, setSuperviseeEmail] = useState('');
  const [superviseeName, setSuperviseeName] = useState('');
  const [reviewLogs, setReviewLogs] = useState<any[]>([]);

  const load = async () => {
      const { getLogs } = await import('@/app/actions/supervision');
      const data = await getLogs();
      setLogs(data);
  }

  useEffect(() => { load() }, []);

  const handleLog = async () => {
      // @ts-ignore
      if (!hours || !type[0]) return;
      // @ts-ignore
      const { logHours } = await import('@/app/actions/supervision');
      // @ts-ignore
      await logHours(new Date(), parseFloat(hours), type[0].id, notes);
      setHours(''); setType([]); setNotes('');
      load();
  };
  
  const handleSearchSupervisee = async () => {
      const { getSuperviseeLogs } = await import('@/app/actions/supervision');
      const res = await getSuperviseeLogs(superviseeEmail);
      if (res.success) {
          setReviewLogs(res.logs);
          setSuperviseeName(res.superviseeName);
      } else {
          alert(res.error);
      }
  };

  const handleSign = async (logId: string) => {
      const { signLog } = await import('@/app/actions/supervision');
      await signLog(logId);
      handleSearchSupervisee(); // Refresh
  };

  const directHours = logs.filter(l => l.type === 'Direct').reduce((acc, c) => acc + c.hours, 0);
  const indirectHours = logs.filter(l => l.type === 'Indirect').reduce((acc, c) => acc + c.hours, 0);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <HeadingLevel><Heading>Supervision Tracker</Heading></HeadingLevel>
        <div style={{ display: 'flex', gap: '10px' }}>
            <Button size="compact" kind={mode === 'Supervisee' ? 'primary' : 'secondary'} onClick={() => setMode('Supervisee')}>My Logs</Button>
            <Button size="compact" kind={mode === 'Supervisor' ? 'primary' : 'secondary'} onClick={() => setMode('Supervisor')}>Supervisor Mode</Button>
        </div>
      </div>

      {mode === 'Supervisee' ? (
        <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
                {session?.user && logs.length > 0 && (
                    <PDFDownloadLink
                        document={<CertificatePDF logs={logs} name={session.user.name || 'Clinician'} />}
                        fileName={`supervision-log-${new Date().toISOString().split('T')[0]}.pdf`}
                    >
                        {/* @ts-ignore */}
                        {({ blob, url, loading, error }) => 
                            <Button size="compact" isLoading={loading}>
                                {loading ? 'Generating...' : '📄 Export PDF Report'}
                            </Button>
                        }
                    </PDFDownloadLink>
                )}
            </div>
            
            <div style={{ display: 'flex', gap: '20px', marginBottom: '40px' }}>
                <div style={{ flex: 1, textAlign: 'center', border: '1px solid #eee', borderRadius: '8px', padding: '16px', backgroundColor: 'white' }}>
                        <h1 style={{ color: '#276EF1', fontSize: '48px', margin: 0 }}>{directHours}</h1>
                        <p>Direct Hours</p>
                </div>
                <div style={{ flex: 1, textAlign: 'center', border: '1px solid #eee', borderRadius: '8px', padding: '16px', backgroundColor: 'white' }}>
                        <h1 style={{ color: '#000', fontSize: '48px', margin: 0 }}>{indirectHours}</h1>
                        <p>Indirect Hours</p>
                </div>
            </div>

            <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '24px', backgroundColor: 'white' }}>
                    <h3>Log New Hours</h3>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                        <div style={{ width: '100px' }}>
                            <Input value={hours} onChange={e => setHours(e.currentTarget.value)} type="number" placeholder="Hrs" />
                        </div>
                        <div style={{ width: '150px' }}>
                            <Select
                                options={[{ id: 'Direct', label: 'Direct' }, { id: 'Indirect', label: 'Indirect' }]}
                                value={type}
                                // @ts-ignore
                                onChange={params => setType(params.value)}
                                placeholder="Type"
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <Input value={notes} onChange={e => setNotes(e.currentTarget.value)} placeholder="Notes (Client initials, supervision topic...)" />
                        </div>
                        <Button onClick={handleLog}>Log</Button>
                    </div>
            </div>
            
            <div style={{ marginTop: '20px' }}>
                {logs.map(log => (
                    <div key={log._id} style={{ display: 'flex', borderBottom: '1px solid #eee', padding: '12px' }}>
                        <div style={{ width: '100px' }}>{new Date(log.date).toLocaleDateString()}</div>
                        <div style={{ width: '80px', fontWeight: 'bold' }}>{log.hours}h</div>
                        <div style={{ width: '100px' }}>{log.type}</div>
                        <div style={{ flex: 1 }}>{log.notes}</div>
                        <div>{log.status === 'Signed' ? '✅ Signed' : '⏳ Pending'}</div>
                    </div>
                ))}
            </div>
        </>
      ) : (
          <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '24px', backgroundColor: 'white' }}>
              <h3>Review Supervisee Logs</h3>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
                  <Input value={superviseeEmail} onChange={e => setSuperviseeEmail(e.currentTarget.value)} placeholder="Enter Supervisee Email" />
                  <Button onClick={handleSearchSupervisee}>Search</Button>
              </div>

              {superviseeName && <h4>Logs for: {superviseeName}</h4>}
              
              <div>
                {reviewLogs.map(log => (
                    <div key={log._id} style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #eee', padding: '12px' }}>
                        <div style={{ width: '100px' }}>{new Date(log.date).toLocaleDateString()}</div>
                        <div style={{ width: '80px', fontWeight: 'bold' }}>{log.hours}h</div>
                        <div style={{ width: '100px' }}>{log.type}</div>
                        <div style={{ flex: 1 }}>{log.notes}</div>
                        <div>
                            {log.status === 'Signed' ? (
                                <span style={{ color: 'green' }}>✅ Signed</span>
                            ) : (
                                <Button size="compact" onClick={() => handleSign(log._id)}>Sign Off</Button>
                            )}
                        </div>
                    </div>
                ))}
                {reviewLogs.length === 0 && superviseeName && <p>No logs found.</p>}
              </div>
          </div>
      )}
    </div>
  );
}
