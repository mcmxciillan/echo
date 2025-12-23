'use client';

import React, { useState, useEffect } from 'react';
import { Heading, HeadingLevel } from 'baseui/heading';
import { Tabs, Tab } from 'baseui/tabs';
import { Button } from 'baseui/button';
import { Tag, KIND, HIERARCHY } from 'baseui/tag';
import { getReferrals, updateReferralStatus } from '@/app/actions/referral';

export default function ReferralsPage() {
  const [activeKey, setActiveKey] = useState('0');
  const [incoming, setIncoming] = useState<any[]>([]);
  const [outgoing, setOutgoing] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReferrals();
  }, []);

  const loadReferrals = async () => {
    setLoading(true);
    const inRes = await getReferrals('incoming');
    const outRes = await getReferrals('outgoing');
    if (inRes.success) setIncoming(inRes.referrals);
    if (outRes.success) setOutgoing(outRes.referrals);
    setLoading(false);
  };

  const handleStatusUpdate = async (id: string, status: 'Accepted' | 'Declined' | 'Waitlisted') => {
    await updateReferralStatus(id, status);
    loadReferrals(); // Refresh
  };

  const renderStatusTag = (status: string) => {
    const kindMap: any = {
      'Accepted': KIND.positive,
      'Declined': KIND.negative,
      'Waitlisted': KIND.warning,
      'Pending': KIND.neutral
    };
    const kind = kindMap[status] || KIND.neutral;
    return <Tag closeable={false} kind={kind} hierarchy={HIERARCHY.primary}>{status}</Tag>;
  };

  const ReferralCard = ({ referral, isIncoming }: { referral: any, isIncoming: boolean }) => (
    <div style={{ 
      border: '1px solid #e2e2e2', 
      borderRadius: '8px', 
      padding: '16px', 
      marginBottom: '16px',
      backgroundColor: 'white'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
           <h4 style={{ margin: '0 0 8px 0' }}>Client: {referral.clientInitials}</h4>
           <p style={{ margin: '0 0 4px 0', fontSize: '14px', color: '#666' }}>
             {referral.age} yrs • {referral.gender} • {referral.insurance}
           </p>
           <p style={{ margin: '8px 0', fontStyle: 'italic' }}>"{referral.presentingProblem}"</p>
           
           <div style={{ fontSize: '12px', color: '#888', marginTop: '12px' }}>
              {isIncoming ? (
                  <span>From: Dr. {referral.referrer?.lastName}</span>
              ) : (
                  <span>To: Dr. {referral.recipient?.lastName}</span>
              )}
              <span style={{ margin: '0 8px' }}>•</span>
              <span>{new Date(referral.createdAt).toLocaleDateString()}</span>
           </div>
        </div>
        <div>
           {renderStatusTag(referral.status)}
        </div>
      </div>
      
      {isIncoming && referral.status === 'Pending' && (
          <div style={{ marginTop: '16px', display: 'flex', gap: '8px' }}>
              <Button size="compact" onClick={() => handleStatusUpdate(referral._id, 'Accepted')}>Accept</Button>
              <Button size="compact" kind="secondary" onClick={() => handleStatusUpdate(referral._id, 'Waitlisted')}>Waitlist</Button>
              <Button size="compact" kind="tertiary" onClick={() => handleStatusUpdate(referral._id, 'Declined')}>Decline</Button>
          </div>
      )}
    </div>
  );

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '24px' }}>
      <HeadingLevel>
        <Heading>Referral Dashboard</Heading>
      </HeadingLevel>
      
      <Tabs
        activeKey={activeKey}
        onChange={({ activeKey }) => setActiveKey(activeKey as string)}
      >
        <Tab title={`Incoming (${incoming.length})`}>
           <div style={{ marginTop: '24px' }}>
              {loading ? <p>Loading...</p> : incoming.length === 0 ? <p>No incoming referrals.</p> : (
                  incoming.map(r => <ReferralCard key={r._id} referral={r} isIncoming={true} />)
              )}
           </div>
        </Tab>
        <Tab title={`Outgoing (${outgoing.length})`}>
            <div style={{ marginTop: '24px' }}>
              {loading ? <p>Loading...</p> : outgoing.length === 0 ? <p>No outgoing referrals.</p> : (
                  outgoing.map(r => <ReferralCard key={r._id} referral={r} isIncoming={false} />)
              )}
           </div>
        </Tab>
      </Tabs>
    </div>
  );
}
