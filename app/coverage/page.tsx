'use client';

import React, { useState } from 'react';
import { Heading, HeadingLevel } from 'baseui/heading';
import { Button } from 'baseui/button';

import { Input } from 'baseui/input';
import { Select } from 'baseui/select';
import { Modal, ModalHeader, ModalBody, ModalFooter, ModalButton } from 'baseui/modal';
import { createCoverageRequest } from '@/app/actions/coverage';

// Server Component Wrapper pattern isn't strictly needed if we don't need SSR data prop-drilled
// But let's fetch data. Ideally use useSWR or pass from server page.
// For speed: Client Fetch or just use a Server Page wrapper.
// Let's make this page.tsx client for interaction, but we need data.
// We'll standard "use client" but fetch in useEffect for simplicity in this swift implementation.

export default function CoveragePage() {
  const [requests, setRequests] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [state, setState] = useState<any[]>([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [clientCount, setClientCount] = useState('');
  const [rate, setRate] = useState('');
  const [notes, setNotes] = useState('');

  const loadRequests = async () => {
     // Dynamic import or fetch API if we made one. Or just call server action directly (Next.js allows this in useEffect) 
     const { getCoverageRequests } = await import('@/app/actions/coverage');
     const data = await getCoverageRequests(state[0]?.id); // Filter by selected state if any
     setRequests(data);
  };

  React.useEffect(() => {
      loadRequests();
  }, [state]);

  const handleSubmit = async () => {
      if (!startDate || !state[0]) return alert('Required fields missing');
      
      const { createCoverageRequest } = await import('@/app/actions/coverage');
      await createCoverageRequest({
          startDate: new Date(startDate),
          endDate: new Date(endDate),
          state: state[0].id,
          clientCount: parseInt(clientCount),
          rate,
          notes
      });
      setIsModalOpen(false);
      loadRequests();
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <HeadingLevel>
              <Heading>Coverage Finder</Heading>
          </HeadingLevel>
          <Button onClick={() => setIsModalOpen(true)}>Request Coverage</Button>
      </div>

      <div style={{ marginBottom: '20px', width: '200px' }}>
          <Select
            options={[
                { id: 'CA', label: 'California' },
                { id: 'NY', label: 'New York' },
                { id: 'TX', label: 'Texas' },
                { id: 'NC', label: 'North Carolina' }, // Add more
            ]}
            value={state}
            placeholder="Filter by State"
            onChange={params => setState(params.value as any[])}
          />
      </div>

      <div style={{ display: 'grid', gap: '20px' }}>
          {requests.map(req => (
              <div key={req._id} style={{ border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', backgroundColor: 'white' }}>
                  <div style={{ padding: '16px', borderBottom: '1px solid #eee', fontWeight: 'bold' }}>
                      Coverage Needed: {req.state} ({new Date(req.startDate).toLocaleDateString()} - {new Date(req.endDate).toLocaleDateString()})
                  </div>
                  <div style={{ padding: '16px' }}>
                      <p><strong>Clinician:</strong> {req.requester.firstName} {req.requester.lastName} {req.requester.verified ? '✅' : ''}</p>
                      <p><strong>Clients:</strong> {req.clientCount}</p>
                      <p><strong>Rate:</strong> {req.rate || 'Negotiable'}</p>
                      <p><strong>Notes:</strong> {req.notes}</p>
                  </div>
                  <div style={{ padding: '16px', paddingTop: 0 }}>
                      <Button size="compact" kind="secondary">Message</Button>
                  </div>
              </div>
          ))}
          {requests.length === 0 && <p>No open requests found.</p>}
      </div>

      {/* CREATE MODAL */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <ModalHeader>Request Vacation Coverage</ModalHeader>
          <ModalBody>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <Select
                    options={[
                        { id: 'CA', label: 'California' },
                        { id: 'NY', label: 'New York' },
                    ]}
                    value={state}
                    placeholder="State"
                    onChange={params => setState(params.value as any[])}
                />
                <Input type="date" value={startDate} onChange={e => setStartDate(e.currentTarget.value)} placeholder="Start Date" />
                <Input type="date" value={endDate} onChange={e => setEndDate(e.currentTarget.value)} placeholder="End Date" />
                <Input type="number" value={clientCount} onChange={e => setClientCount(e.currentTarget.value)} placeholder="Number of Clients needing coverage" />
                <Input value={rate} onChange={e => setRate(e.currentTarget.value)} placeholder="Proposed Rate (e.g. $150/hr)" />
                <Input value={notes} onChange={e => setNotes(e.currentTarget.value)} placeholder="Notes (Crisis only? Check-ins?)" />
              </div>
          </ModalBody>
          <ModalFooter>
              <ModalButton onClick={() => setIsModalOpen(false)} kind="tertiary">Cancel</ModalButton>
              <ModalButton onClick={handleSubmit}>Post Request</ModalButton>
          </ModalFooter>
      </Modal>
    </div>
  );
}
